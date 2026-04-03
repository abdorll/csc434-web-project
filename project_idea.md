# CampusHub Mobile App UI Design Specification

## Comprehensive Prompt for AI UI Builder

---

## Introduction and Project Context

CampusHub is a mobile application designed to serve as a campus-centric marketplace and community platform. The app is targeted at Nigerian university campuses and aims to provide a simple, trustworthy, and localized experience for buying and selling products, discovering opportunities, and staying connected with campus life.

This specification is intended for an AI UI builder to generate a complete, production-ready mobile app interface. The design should prioritize simplicity, speed, and trust. This is a Minimum Viable Product build, so the interface must remain minimal and intuitive without unnecessary complexity or enterprise-level features.

The app serves five distinct user types: Students, Staff, Vendors who are non-students operating on campus, Organizations or Companies, and Guest Users who can access limited features without creating an account. Each user type has different permissions for viewing and posting content across various sections of the app, and the interface must adapt dynamically based on the logged-in user's role.

---

## Design Philosophy and Aesthetic Direction

The overall visual direction should be clean, modern, and campus-friendly. Think of a design that feels young, approachable, and trustworthy while maintaining professionalism. The color palette should be minimal, using a primary blue shade around hex code 2563EB to convey trust and reliability, paired with a secondary green around 10B981 for success states, availability indicators, and positive actions. An accent orange around F97316 should be used sparingly for alerts, important highlights, and call-to-action elements. A soft purple around 8B5CF6 should be reserved specifically for Organization badges to distinguish them from other user types.

The background colors should be light and airy in light mode, using off-white shades around F8FAFC, with white cards and subtle shadows for depth. In dark mode, the background should shift to a deep slate around 0F172A with slightly lighter card backgrounds around 1E293B. Text should maintain high contrast in both modes, using dark gray around 1E293B for light mode and off-white around F1F5F9 for dark mode.

Typography should use a clean, modern sans-serif font such as Inter or SF Pro. Headings should be bold and clear, body text should be regular weight at around 14 pixels, and captions should be smaller at around 12 pixels. The overall feel should be readable and scannable, allowing users to quickly find what they need.

Spacing should be generous but not wasteful. Use consistent padding of around 16 pixels on screen edges and within cards. Cards should have rounded corners of approximately 12 pixels to feel friendly and modern. Buttons should have slightly smaller corner radii around 8 pixels.

Icons should follow a consistent style, using outline variants for inactive states and filled variants for active or selected states. The icon size for navigation should be around 24 pixels, while inline icons within content should be slightly smaller at around 20 pixels.

The app must fully support both light and dark mode, with all screens designed for both themes. The transition between modes should feel seamless, and all color semantics like role badges should maintain their meaning across both themes.

---

## User Types and Their Permissions

Understanding the five user types and their capabilities is critical for designing the correct interface states.

Students are the primary users of the app. They can view all sections including Marketplace, Community, Jobs and Internships, Scholarships, Events, Lost and Found, Messages, School News, and their Profile Dashboard. They can post products in the Marketplace, but they must have an active subscription costing one thousand Naira per month to do so. They can post in the Community section, create Job and Internship listings, and post Lost and Found items. They can buy products by chatting with sellers and can initiate chat from any listing type.

Staff members have similar permissions to Students. They can view and post in all the same sections. However, Staff members do not need to pay a subscription fee to list products. They can freely post products, community updates, job listings, and lost and found items.

Vendors are non-students who operate businesses on campus. They can view the Marketplace, Jobs and Internships, Scholarships, Events, Lost and Found, Messages, School News, and their Profile Dashboard. However, they cannot view or post in the Community section at all. They can post products in the Marketplace, but they must pay a higher subscription fee of five thousand Naira per month. They cannot buy products, only sell them. They can post Lost and Found items and can chat with potential buyers.

Organizations or Companies are entities like student clubs, corporate sponsors, or institutional bodies. They can view all sections of the app. They are the only user type that can post Scholarships and Events. They can also post in the Community section and create Job and Internship listings. They cannot post products in the Marketplace and do not need any subscription.

Guest Users are visitors who choose to browse the app without creating an account. Their access is intentionally limited. They can view the Marketplace and browse all products. They can view the Community section but cannot post anything. They cannot view Jobs and Internships, Scholarships, or Events at all. These sections should either be hidden from the navigation or show a prompt encouraging them to create an account. They can view School News. They can post Lost and Found items, but they can only view their own posts, not the posts of others. They can chat with sellers in the Marketplace and with users who respond to their Lost and Found posts, but they cannot initiate chat for Job listings.

The navigation and interface must dynamically show or hide sections and features based on the current user's role. For Guest Users especially, the interface should gracefully degrade, showing only what they can access while gently encouraging account creation for fuller access.

---

## Navigation Structure

The main navigation should use a bottom tab bar as is standard for mobile apps. The exact tabs shown should vary based on user role.

For Students and Staff, the bottom navigation should include Home which contains the Marketplace and other browsable sections, Community as a dedicated tab for the social feed, a central Create button for posting new content, Messages for the chat inbox, and Profile for the user dashboard.

For Vendors, the bottom navigation should include Home, the Create button, Messages, and Profile. The Community tab should be absent since Vendors cannot participate in the Community section.

For Organizations, the navigation should include Home, Community, Create, Messages, and Profile, similar to Students.

For Guest Users, the navigation should be simplified to only include Home which shows only Marketplace and School News, Lost and Found as a separate accessible section, Messages if they have any active conversations, and a limited Profile section. Alternatively, the navigation could prompt Guest Users to sign up to access hidden sections.

Within the Home tab, there should be horizontal scrollable tabs or chips at the top of the screen that allow users to switch between sub-sections. These sub-sections include Marketplace, Jobs and Internships, Scholarships, Events, Lost and Found, and School News. The visibility of these tabs should respect the user's role permissions. For Guest Users, only Marketplace, Lost and Found, and School News should be visible.

---

## Splash Screen and Onboarding

When the app first launches, it should display a splash screen with the CampusHub logo centered on the screen. The logo should consist of an icon representing community or marketplace, paired with the CampusHub wordmark. A subtle tagline such as "Your Campus. Your Community." can appear below the logo. The background should use the primary brand color or a clean gradient. A minimal loading indicator can appear, and the splash should last approximately two seconds before navigating to either the onboarding flow for new users or the home screen for returning users.

The onboarding flow should consist of three brief slides that introduce the app's key value propositions. The first slide should focus on the Marketplace, with an illustration showing shopping or exchange, a headline like "Buy and Sell on Campus," and a supporting subtext explaining that users can find great deals from fellow students and trusted campus vendors. The second slide should focus on Community and Connectivity, with an illustration showing chat or community, a headline like "Stay Connected," and subtext about sharing updates, finding jobs, and never missing campus events. The third slide should emphasize Trust and Safety, with an illustration showing security or verification, a headline like "Safe and Local," and subtext about chatting directly with verified campus members without strangers.

Navigation through onboarding should include a Skip button in the top right corner, pagination dots at the bottom, and a Next button that changes to "Get Started" on the final slide. Tapping Get Started should lead to the authentication screens.

---

## Authentication Screens

The Login screen should present a clean, focused form. At the top, a smaller version of the CampusHub logo should appear. Below that, a welcoming heading such as "Welcome Back" sets the tone. The form should include an input field for email or phone number, a password input field with a toggle to show or hide the password, and a "Forgot Password?" link positioned below the password field. A full-width primary button labeled "Login" should submit the form. Below the button, a divider with text like "or continue with" should separate the primary login from social authentication options. A Google Sign-in button should be provided as an alternative. At the very bottom, a footer should prompt users who don't have an account to tap "Sign Up" and navigate to the registration screen.

Additionally, a subtle link should appear allowing users to "Continue as Guest" which enables limited browsing without account creation.

The Registration screen should collect the necessary information to create an account. The heading should read "Create Account" and the form should include fields for full name, email address, phone number with a Nigerian country code prefix, password, and confirm password. Critically, the form must include a User Type selector. This can be implemented as radio buttons, a segmented control, or a series of selectable cards. The options are Student, Staff, Vendor, and Organization. Each option should have a brief description so users understand the implications of their choice. A checkbox for agreeing to Terms and Conditions should be required before submission. A full-width primary button labeled "Create Account" submits the form. A footer should allow existing users to navigate to the Login screen.

The Forgot Password flow should allow users to enter their email or phone and receive a password reset link or OTP. This can be a simple single-field screen with a submit button and appropriate success or error messaging.

---

## Marketplace Section

The Marketplace is the core of the MVP and should receive the most attention in design.

The Marketplace home screen should feature a prominent search bar at the top, allowing users to search for products by keyword. Below the search bar, a row of horizontal scrollable category chips should allow quick filtering. Categories include All, Electronics, Fashion, Books and Handouts, Gadgets and Accessories, Food and Snacks, Services, and Others. Tapping a chip should filter the product grid to only show relevant items.

The product listing should be displayed as a grid with two columns. Each product card should show a square product image with rounded corners, the product title truncated to one or two lines, the price displayed prominently in the primary green color with the Naira symbol, the category displayed as a small caption, and a seller type badge indicating whether the seller is a Student, Staff, or Vendor. The badge should use the appropriate color for each role. A timestamp or relative time like "2 hours ago" can also appear.

Tapping a product card should navigate to the Product Detail screen. This screen should display a large image carousel at the top, allowing users to swipe through multiple product photos. Pagination dots should indicate the current image. Overlay buttons in the corners should provide back navigation, a share action, and a save or favorite action.

Below the image, a card or section should display the price in large, bold text, followed by the product title, and then chips showing the category and seller type. A line indicating when the product was posted and optionally the location should appear.

A Description section should present the full product description text. This should be clearly readable with appropriate line spacing.

A Seller Info section should display the seller's avatar, name, username, user type badge, and optionally a rating if reviews are implemented in future versions. The seller's faculty or department can also be shown. A link to view the seller's full profile should be available.

At the bottom of the screen, a sticky footer should contain the primary call-to-action button: "Chat Seller." This button should be full-width, use the primary blue color, and have prominent placement since chat is the core mechanism for transactions in this MVP. There is no cart or payment flow.

If the user is viewing their own product, the footer should instead display "Edit" and "Delete" buttons.

When a user without an active subscription attempts to post a product, either on the create screen or when accessing their listings, a notice should appear informing them that a subscription is required. The notice should clearly state the pricing: one thousand Naira per month for Students and five thousand Naira per month for Vendors. A button should allow them to navigate to the subscription management screen.

---

## Create and Post Flow

When users tap the central Create button in the navigation, a bottom sheet should slide up presenting the posting options available to their user type.

For Students, the options should include "Sell a Product" with a shopping bag icon, "Post a Job or Internship" with a briefcase icon, "Community Post" with a pencil or message icon, and "Report Lost or Found Item" with a search or alert icon.

For Staff, the options should be identical to Students.

For Vendors, the options should only include "Sell a Product" and "Report Lost or Found Item" since they cannot post in Community or Jobs sections.

For Organizations, the options should include "Post a Job or Internship," "Post a Scholarship" with a graduation cap icon, "Post an Event" with a calendar icon, and "Community Post."

For Guest Users, the only option should be "Report Lost or Found Item."

Tapping an option should navigate to the appropriate creation form.

The Create Product Listing screen should include an image upload section allowing up to four images, with the first image being the primary display image. The section should show placeholders that users can tap to add photos from their camera or gallery. Below that, a text input for the product title should allow up to 100 characters. A price input with the Naira symbol prefix should accept numerical input. A category picker should allow selection from the standard categories. A condition selector should offer options like New, Used Like New, Used Good, and Used Fair. A multi-line description text area should allow detailed product information up to 500 characters. An optional location field can allow sellers to specify a meeting point.

At the bottom, buttons for Preview and Post Listing should allow users to review before publishing. If the user lacks an active subscription, the Post button should be disabled with a notice explaining the subscription requirement.

---

## Community Section

The Community section is a lightweight social feed for campus updates and discussions.

The screen should have a header with the title "Community" and optionally a filter dropdown to view posts by user type such as All, Students, Staff, or Organizations.

At the top of the feed, a sticky card should invite users to create a post. This card should show the user's avatar, a placeholder text like "What's happening on campus?", an icon for attaching a photo, and a Post button. Tapping this area should expand into a full post creation form.

The Community Post Card should display the author's avatar, name, and username. A role badge should indicate whether they are a Student, Staff, or Organization. A timestamp should show when the post was made. The post content should be displayed as text, and if an image is attached, it should appear below the text in a full-width format. At the bottom of the card, interaction buttons should allow users to like the post, comment on it, and share it. Like and comment counts should be displayed.

Guest Users can view all community posts but cannot interact with them beyond reading. The like, comment, and share buttons should either be hidden or, when tapped, should prompt the user to create an account.

Vendors should not see the Community tab in their navigation at all since they cannot view or post in this section.

---

## Jobs and Internships Section

This section allows students, staff, and organizations to post opportunities and allows eligible users to discover them.

The screen should have a header with the title "Jobs and Internships" and a filter icon. Tapping the filter should open a bottom sheet or modal with filtering options including Type with options for All, Jobs, and Internships, Category using the same category system as products, Level with checkboxes for 100 Level through 500 Level, Faculty as a dropdown, and Department as a dropdown.

Each Job or Internship Card should display a company or poster logo or avatar, the job title in bold, the company or organization name, chips indicating the type and category, icons or text showing location and deadline, and a button or link to view details.

The Job Detail screen should show the company logo prominently, the job title, and the organization name. Chips should indicate whether it's a job or internship and the category. A full description section should provide all details about the opportunity. A requirements section should list eligible departments, faculties, and levels. An application section should display the deadline and a button to "Apply Externally" which opens the external application link in a browser or webview. A secondary button to "Chat Poster" should allow users to ask questions about the opportunity.

Guest Users cannot see this section at all. If they somehow navigate to it, they should see a full-screen prompt explaining that they need to create an account to access job opportunities, with a button to sign up.

---

## Scholarships Section

This section is exclusively for Organizations to post scholarship opportunities.

The screen layout should be similar to Jobs, with a header, optional filters, and a list of scholarship cards.

Each Scholarship Card should display a graduation cap icon or the organization's logo, the scholarship title, the organization name, eligibility information showing which levels and faculties are eligible, the deadline, and a button to view details.

The Scholarship Detail screen should show the organization's full details, the scholarship title and description, eligibility criteria including departments, faculties, and levels, the deadline, and a button to "Apply Externally" opening the external link.

Guest Users cannot access this section and should see a prompt to create an account if they attempt to access it.

---

## Events Section

This section is exclusively for Organizations to post campus events.

Each Event Card should display an event poster image if available as a prominent visual, the event title, the organizing body's name, the date, time, and location, and buttons to view details or save the event.

The Event Detail screen should show the full poster image, event title, organizer name with badge, complete date, time, and location information, a full description, and buttons to save or bookmark the event and share it.

Guest Users cannot access this section and should see a prompt to create an account.

---

## Lost and Found Section

This section helps the campus community report and recover lost items.

The screen should have tabs at the top to switch between Lost Items, Found Items, and My Posts. The My Posts tab shows the user's own submissions.

Two prominent buttons should allow users to "Report Lost Item" and "Report Found Item."

Each Lost Item Card should have a prominent red badge or indicator saying "LOST." It should display the item image if available, the item title or description, the location where it was last seen, the poster's name and user type, the time posted, and a button to chat and contact the poster.

Each Found Item Card should have a green badge saying "FOUND" and follow the same structure as lost items but with "Found at" instead of "Last seen."

At the top of the screen, a highlighted alert banner should appear for recently posted lost items, urging other users to help. This banner should show the item name, location, and a link to view details.

Guest Users have special access rules in this section. They can post both lost and found items without an account. However, they can only view posts that they themselves created. The general feed of lost and found items from other users should not be visible to Guest Users. When they access the Lost and Found section, they should see their own posts in the My Posts tab, and the Lost Items and Found Items tabs should either be hidden or show a message encouraging them to create an account to see all campus lost and found posts.

The Create Lost Item and Create Found Item forms should include fields for item title, description, optional image upload, and location. For lost items, this is where the item was last seen. For found items, this is where it was found. There should be no restrictions on Guest Users posting, but they should be encouraged to create an account for better visibility of their post.

---

## Messages Section

The Messages section is the chat inbox displaying all conversations.

The screen should show a list of conversation previews. Each preview should display the other user's avatar, their name, a truncated preview of the last message, the timestamp of the last message, an unread indicator if there are new messages, and a context badge showing where the conversation originated such as from a Product, Lost Item, or Job listing.

Tapping a conversation should open the Chat Conversation screen. The header should show the other user's avatar, name, and role badge. If applicable, a small link to "View Product" or "View Listing" should allow returning to the original context.

If the conversation originated from a product listing, a pinned context card should appear at the top of the chat showing a thumbnail of the product, the title, and the price. This helps both parties remember what they're discussing.

Messages should be displayed in bubbles. Outgoing messages should be right-aligned with the primary blue background and white text. Incoming messages should be left-aligned with a light gray background and dark text. Timestamps should appear between message groups. Delivery indicators like sent, delivered, or read can be shown for outgoing messages.

The message input area at the bottom should include a text field with placeholder text like "Type a message," an optional attachment button for photos, and a send button.

Guest Users can only access chats related to Marketplace products they've inquired about or Lost and Found posts they've created. They cannot initiate chat for Job listings.

---

## School News Section

This section loads the official university news portal in a WebView.

The screen should have a simple header with the title "School News," a refresh button, and optionally a button to open the link in an external browser.

The body of the screen should be a full WebView loading the configured university news URL, such as the official university website's news section.

A pull-to-refresh gesture should reload the page. A loading indicator should appear while content is loading. An error state should appear if the page fails to load, with a retry button.

All user types including Guest Users can access this section.

---

## Profile and Dashboard Section

The Profile section is the user's personal dashboard showing their content and account settings.

The profile header should display a large avatar, the user's full name, username, role badge, and relevant details like faculty and level for students. An "Edit Profile" button should allow modifications.

Below the header, sections should organize the user's content. A "My Content" section should show links to My Product Listings with a count of listings, My Community Posts with a count, My Lost and Found Posts with a count, and My Job or Internship Posts if applicable with a count. Tapping each should navigate to a filtered list of that user's content.

An "Activity" section should show Orders or Purchases representing products the user has inquired about or discussed buying, Sales History for products they have sold, and Saved Items that they have bookmarked or favorited.

For Students and Vendors, a Subscription Status card should be prominently displayed. If the subscription is active, it should show the status as active with a checkmark, the plan type of either Student or Vendor, the price, and the expiration date, along with a button to manage the subscription. If inactive, it should show the status as inactive, explain that a subscription is required to post products, display the pricing, and provide a button to subscribe.

A Settings section should include links to Notification settings, a Dark Mode toggle, Privacy and Security settings, Help and Support, Terms of Service, and a Logout button.

Guest Users should see a minimal profile screen without content sections. Instead, they should see a prompt encouraging them to create an account to unlock all features, with clear benefits listed and a prominent "Create Account" button.

---

## Edit Profile Screen

This screen allows users to modify their profile information.

It should include the ability to change the profile photo with a camera or gallery picker, editable fields for full name, username, email, and phone number, dropdown pickers for faculty and department, a level selector for students ranging from 100 Level to 500 Level, and an optional bio text area limited to around 150 characters.

A save button should submit the changes.

---

## Notification and Alert Considerations

Notifications should be accessible from a bell icon in the header of the Home screen. A badge should indicate unread notification count.

The Notifications screen should display various notification types including messages about product inquiries, new listings matching interests, lost item alerts for items reported near the user's location, subscription reminders about upcoming expiration, and general announcements.

Each notification should show an icon or avatar, message text, timestamp, and tapping should navigate to the relevant screen.

---

## Empty States and Error Handling

Every section should have a well-designed empty state for when there is no content to display.

For an empty Marketplace, show a friendly illustration with text like "No products yet" and a call-to-action button saying "Be the first to list!"

For an empty Community, show an illustration with text like "No posts yet. Be the first to share!" and a button to create a post.

Similar patterns should apply to Jobs, Scholarships, Events, Lost and Found, and Messages.

Error states should be clear and actionable. Connection errors should show a retry button. Permission errors should explain what's needed. Not found errors should allow navigation back or to home.

For Guest Users attempting to access restricted sections, the empty state should be replaced with a prompt explaining the restriction and a button to create an account.

---

## Accessibility and Usability

All interactive elements should have touch targets of at least 44 by 44 pixels to ensure easy tapping.

Color contrast should meet accessibility standards, with text remaining readable against backgrounds in both light and dark modes.

Text should support dynamic sizing so users who prefer larger text can read comfortably.

All interactive elements should have appropriate labels for screen readers.

Form inputs should have clear labels, placeholder text, and error messages that explain what went wrong.

---

## Animation and Interaction Feedback

Animations should be subtle and fast, feeling responsive without being distracting.

Screen transitions should use simple slides taking around 200 to 300 milliseconds.

Buttons should provide tap feedback with a subtle scale animation, briefly shrinking to around 98 percent of their size.

Bottom sheets should animate smoothly from the bottom of the screen.

Loading states should use skeleton screens or shimmer effects rather than blocking spinners where possible.

---

## Summary of Guest User Experience

To reiterate the Guest User experience clearly:

Guest Users can browse the Marketplace and view all products. They can tap products and chat with sellers to inquire about purchases.

Guest Users can view the Community feed but cannot like, comment, or post.

Guest Users cannot see Jobs and Internships, Scholarships, or Events at all. These sections should be hidden or show upgrade prompts.

Guest Users can access Lost and Found to post their own lost or found items, but they can only see their own posts, not other users' posts.

Guest Users can access School News as a read-only WebView.

Guest Users have a minimal Profile screen that primarily encourages account creation.

Throughout the app, Guest Users should encounter gentle prompts and upgrade nudges encouraging them to create an account for full access, without being aggressive or blocking content they are permitted to see.

---

## Final Notes for the AI UI Builder

Generate all screens as high-fidelity mobile mockups suitable for both iOS and Android. Ensure designs are provided in both light and dark mode variants. Use the color palette, typography, and spacing guidelines consistently throughout.

Focus on the Marketplace, Chat, and Lost and Found sections as the MVP core. These should be polished and complete. Other sections like Jobs, Scholarships, and Events can be simpler since they share similar patterns.

The design should feel cohesive, trustworthy, and localized to a campus community. Avoid corporate or enterprise aesthetics. The target audience is young adults in a Nigerian university setting.

Prioritize usability and clarity. Users should be able to understand how to use the app within seconds of opening it. Navigation should be intuitive, and key actions like chatting with a seller should be immediately obvious.

---

End of UI Design Specification for CampusHub.
