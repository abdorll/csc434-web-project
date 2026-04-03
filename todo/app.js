/*
    JAVASCRIPT FILE - app.js
    JavaScript adds interactivity and logic to the page.
    Think of it like the Dart code in your Flutter widgets.
    
    Key concepts:
    - Variables store data (like Dart variables)
    - Functions perform actions (like Dart methods)
    - DOM = Document Object Model (the HTML structure as JS objects)
    - Events = User actions like clicks (like onTap, onPressed in Flutter)
*/


/* ========================================
   DOM ELEMENTS
   Getting references to HTML elements
   ======================================== */

/*
    document.getElementById() finds an HTML element by its id attribute.
    Similar to using a GlobalKey in Flutter to access a widget.
    
    We store these in 'const' variables (constant = value won't change).
*/

// Get the text input field where users type their todo
const todoInput = document.getElementById('todo-input');

// Get the Add button
const addBtn = document.getElementById('add-btn');


// Get the <ul> element where we'll display todos
const todoList = document.getElementById('todo-list');

// Get the "No todos currently" message
const emptyMessage = document.getElementById('empty-message');


/* ========================================
   DATA STORAGE
   Loading and managing todos
   ======================================== */

/*
    localStorage is built-in browser storage (like SharedPreferences in Flutter).
    It stores string key-value pairs that persist even after closing browser.
    
    JSON.parse() converts a JSON string back to a JavaScript object/array.
    Think of it like jsonDecode() in Dart.
    
    The || [] means: if localStorage has no 'todos', use empty array as default.
*/
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// 'let' means this variable can be reassigned later (unlike 'const')


/* ========================================
   INITIAL RENDER
   Display todos when page loads
   ======================================== */

/*
    Call renderTodos() immediately to show any existing todos.
    Similar to calling setState() in initState() in Flutter.
*/
renderTodos();


/* ========================================
   EVENT LISTENERS
   Responding to user actions
   ======================================== */

/*
    addEventListener() attaches a function to run when an event occurs.
    Similar to onPressed or onTap callbacks in Flutter.
    
    'click' event fires when user clicks the button.
    addTodo is the function to run (we define it below).
*/
addBtn.addEventListener('click', addTodo);

/*
    'keypress' event fires when user presses a key while input is focused.
    We check if the pressed key is 'Enter' and call addTodo().
    
    The function here is an "arrow function" (similar to Dart's => syntax).
*/
todoInput.addEventListener('keypress', function (e) {
    // e is the event object containing info about the keypress
    // e.key tells us which key was pressed
    if (e.key === 'Enter') {
        addTodo();
    }
});


/* ========================================
   ADD TODO FUNCTION
   Creates a new todo and saves it
   ======================================== */

/*
    function keyword defines a function (like void functionName() in Dart).
*/
function addTodo() {
    /*
        .value gets the text typed in the input field.
        .trim() removes whitespace from beginning and end.
        Similar to textController.text.trim() in Flutter.
    */
    const todoText = todoInput.value.trim();

    /*
        If the text is empty, do nothing and exit the function.
        === is strict equality in JavaScript (like == in Dart).
        return exits the function early.
    */
    if (todoText === '') return;

    /*
        Create a new todo object with:
        - id: unique identifier using current timestamp (Date.now() gives milliseconds)
        - text: the todo text the user typed
        - completed: whether the todo is done (starts as false)
        
        Similar to creating a class instance in Dart.
    */
    const newTodo = {
        id: Date.now(),
        text: todoText,
        completed: false
    };

    /*
        .push() adds an item to the end of an array.
        Similar to list.add() in Dart.
    */
    todos.push(newTodo);

    // Save the updated todos to localStorage
    saveTodos();

    // Re-render the todo list to show the new item
    renderTodos();

    // Clear the input field for the next todo
    todoInput.value = '';

    // Put cursor back in input field for convenience
    todoInput.focus();
}


/* ========================================
   TOGGLE TODO FUNCTION
   Marks a todo as complete/incomplete
   ======================================== */

/*
    This function receives the todo's id as a parameter.
*/
function toggleTodo(id) {
    /*
        .map() creates a new array by transforming each item.
        Similar to list.map() in Dart.
        
        For each todo, we check if its id matches the clicked one.
        If yes, we flip its completed status.
        If no, we leave it unchanged.
    */
    todos = todos.map(function (todo) {
        if (todo.id === id) {
            /*
                { ...todo } creates a copy of the todo object (spread operator).
                completed: !todo.completed flips true to false or false to true.
                Similar to copyWith() pattern in Dart.
            */
            return { ...todo, completed: !todo.completed };
        }
        // Return unchanged if not the clicked todo
        return todo;
    });

    // Save and re-render
    saveTodos();
    renderTodos();
}


/* ========================================
   RENDER TODOS FUNCTION
   Updates the HTML to display current todos
   ======================================== */

/*
    This function rebuilds the todo list UI based on current data.
    Similar to how build() method in Flutter recreates widgets.
*/
function renderTodos() {
    /*
        .innerHTML = '' clears all content inside the todoList element.
        We do this to rebuild the list from scratch.
    */
    todoList.innerHTML = '';

    /*
        Check if there are no todos.
        .length gives the number of items in an array.
    */
    if (todos.length === 0) {
        /*
            .classList.remove() removes a CSS class from an element.
            Removing 'hidden' makes the empty message visible.
        */
        emptyMessage.classList.remove('hidden');
    } else {
        /*
            .classList.add() adds a CSS class to an element.
            Adding 'hidden' hides the empty message.
        */
        emptyMessage.classList.add('hidden');

        /*
            .forEach() runs a function for each item in the array.
            Similar to for (var todo in todos) in Dart.
        */
        todos.forEach(function (todo) {
            /*
                document.createElement() creates a new HTML element.
                'li' creates a <li> (list item) element.
            */
            const li = document.createElement('li');

            /*
                .className sets the CSS classes for the element.
                We add 'completed' class if todo is completed, for styling.
                
                Ternary operator: condition ? valueIfTrue : valueIfFalse
                Same as Dart's ternary operator.
            */
            li.className = 'todo-item' + (todo.completed ? ' completed' : '');

            /*
                .innerHTML sets the HTML content inside the element.
                We use template literals (`backticks`) for string interpolation.
                ${variable} inserts the variable's value (like $variable in Dart).
                
                The checkbox:
                - type="checkbox" makes it a checkbox input
                - ${todo.completed ? 'checked' : ''} adds 'checked' attribute if completed
                - onchange="toggleTodo(${todo.id})" calls toggleTodo when checkbox changes
            */
            li.innerHTML = `
                <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTodo(${todo.id})">
                <span class="todo-text">${escapeHtml(todo.text)}</span>
            `;

            /*
                .appendChild() adds the li element as a child of todoList.
                Similar to adding a widget to a Column's children in Flutter.
            */
            todoList.appendChild(li);
        });
    }
}


/* ========================================
   SAVE TODOS FUNCTION
   Persists todos to localStorage
   ======================================== */

function saveTodos() {
    /*
        localStorage.setItem() saves a value with a key.
        First parameter is the key name ('todos').
        Second parameter is the value to store.
        
        JSON.stringify() converts JS object/array to a string.
        localStorage can only store strings, so we convert.
        Similar to jsonEncode() in Dart.
    */
    localStorage.setItem('todos', JSON.stringify(todos));
}


/* ========================================
   ESCAPE HTML FUNCTION
   Security: prevents XSS attacks
   ======================================== */

/*
    This function prevents users from injecting malicious HTML/JavaScript.
    If someone types "<script>alert('hacked')</script>" as a todo,
    this converts it to safe text instead of executing it.
    
    Always escape user input before displaying it!
*/
function escapeHtml(text) {
    // Create a temporary div element
    const div = document.createElement('div');

    // .textContent treats the text as plain text, not HTML
    div.textContent = text;

    // .innerHTML returns the escaped version
    return div.innerHTML;
}
