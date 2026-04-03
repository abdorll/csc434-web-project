/*
    JAVASCRIPT FILE - app.js
    Handles loading and displaying web page content
*/

// ========================================
// DOM ELEMENT REFERENCES
// ========================================

const urlInput = document.getElementById('url-input');
const loadBtn = document.getElementById('load-btn');
const statusMessage = document.getElementById('status-message');
const contentArea = document.getElementById('content-area');
const webFrame = document.getElementById('web-frame');
const pageTitle = document.getElementById('page-title');
const closeBtn = document.getElementById('close-btn');
const textContent = document.getElementById('text-content');
const textDisplay = document.getElementById('text-display');
const closeTextBtn = document.getElementById('close-text-btn');
const emptyMessage = document.getElementById('empty-message');


// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Shows a status message with the specified type
 * @param {string} message - The message to display
 * @param {string} type - 'loading', 'error', or 'success'
 */
function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
    statusMessage.classList.remove('hidden');
}

/**
 * Hides the status message
 */
function hideStatus() {
    statusMessage.classList.add('hidden');
}

/**
 * Validates if a string is a valid URL
 * @param {string} string - The string to validate
 * @returns {boolean} - True if valid URL, false otherwise
 */
function isValidUrl(string) {
    try {
        const url = new URL(string);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
        return false;
    }
}

/**
 * Formats a URL to ensure it has a protocol
 * @param {string} url - The URL to format
 * @returns {string} - The formatted URL with protocol
 */
function formatUrl(url) {
    url = url.trim();
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        return 'https://' + url;
    }
    return url;
}


// ========================================
// CONTENT LOADING FUNCTIONS
// ========================================

/**
 * Attempts to load content using an iframe
 * @param {string} url - The URL to load
 */
function loadWithIframe(url) {
    showStatus('Loading page...', 'loading');
    emptyMessage.classList.add('hidden');
    textContent.classList.add('hidden');

    webFrame.src = url;

    // Set up load handler
    webFrame.onload = () => {
        showStatus('Page loaded successfully!', 'success');
        pageTitle.textContent = url;
        contentArea.classList.remove('hidden');

        // Hide success message after 2 seconds
        setTimeout(hideStatus, 2000);
    };

    // Set up error handler (note: this may not catch all errors due to security)
    webFrame.onerror = () => {
        showStatus('Unable to load page in frame. The website may block embedding.', 'error');
        contentArea.classList.add('hidden');
    };
}

/**
 * Fetches and displays text content using CORS proxy
 * This is a fallback when iframe fails
 * @param {string} url - The URL to fetch
 */
async function loadTextContent(url) {
    showStatus('Loading page content...', 'loading');
    emptyMessage.classList.add('hidden');
    contentArea.classList.add('hidden');

    try {
        // Using a public CORS proxy - note: for production, you'd use your own backend
        const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`;

        const response = await fetch(proxyUrl);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const html = await response.text();

        // Parse HTML and extract text content
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        // Remove script and style elements
        doc.querySelectorAll('script, style, noscript').forEach(el => el.remove());

        // Get the title
        const title = doc.querySelector('title')?.textContent || url;

        // Get the body text content
        const bodyText = doc.body?.innerText || 'No content found';

        // Display the content
        textDisplay.textContent = bodyText;
        textContent.querySelector('h2').textContent = title;
        textContent.classList.remove('hidden');

        showStatus('Content loaded successfully!', 'success');
        setTimeout(hideStatus, 2000);

    } catch (error) {
        console.error('Error fetching content:', error);
        showStatus(`Error: Unable to fetch content. ${error.message}`, 'error');
    }
}


// ========================================
// EVENT HANDLERS
// ========================================

/**
 * Handles the load button click
 */
function handleLoad() {
    const url = formatUrl(urlInput.value);

    if (!isValidUrl(url)) {
        showStatus('Please enter a valid URL (e.g., https://example.com)', 'error');
        return;
    }

    // Update the input with formatted URL
    urlInput.value = url;

    // Try loading with iframe first
    loadWithIframe(url);
}

/**
 * Handles the close button click for iframe content
 */
function handleCloseContent() {
    contentArea.classList.add('hidden');
    webFrame.src = '';
    emptyMessage.classList.remove('hidden');
    hideStatus();
}

/**
 * Handles the close button click for text content
 */
function handleCloseTextContent() {
    textContent.classList.add('hidden');
    textDisplay.textContent = '';
    emptyMessage.classList.remove('hidden');
    hideStatus();
}


// ========================================
// EVENT LISTENERS
// ========================================

// Load button click
loadBtn.addEventListener('click', handleLoad);

// Enter key press in input
urlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleLoad();
    }
});

// Close buttons
closeBtn.addEventListener('click', handleCloseContent);
closeTextBtn.addEventListener('click', handleCloseTextContent);

// Focus input on page load
urlInput.focus();
