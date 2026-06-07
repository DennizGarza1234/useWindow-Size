# Window Size Tracker Custom Hook

## Overview

This project demonstrates the creation and use of a React custom hook called `useWindowSize`. The hook provides a reusable way to track the browser window's width and height and automatically updates when the browser is resized.

The application uses the hook to switch between a Mobile Layout and a Desktop Layout based on the current screen width.

---

## Learning Objectives

This project demonstrates:

* Creating a custom React hook.
* Using `useState` to manage component state.
* Using `useEffect` to synchronize state with browser events.
* Adding and removing event listeners.
* Reusing logic across multiple components.
* Implementing responsive layouts based on screen size.

---

## Project Structure

```text
src/
├── App.js
├── App.css
└── hooks/
    └── useWindowSize.js
```

---

## How the Custom Hook Works

The `useWindowSize` hook:

1. Stores the current browser width and height using React state.
2. Listens for browser resize events.
3. Updates the state whenever the window size changes.
4. Removes the event listener when the component unmounts to prevent memory leaks.
5. Returns the current width and height values.

---

## Installation

Clone the repository or download the project files.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Open your browser and navigate to:

```text
http://localhost:3000
```

---

## Functionality

The application displays:

* Current browser width
* Current browser height
* Mobile Layout when width is less than 768 pixels
* Desktop Layout when width is 768 pixels or greater

The displayed information updates automatically whenever the browser window is resized.

---

## Test Cases

### Normal Test Cases

#### Test Case 1: Desktop Screen

Input:

* Width: 1440px
* Height: 900px

Expected Result:

* Desktop Layout displayed

Result:

* Pass

---

#### Test Case 2: Tablet Screen

Input:

* Width: 800px
* Height: 1024px

Expected Result:

* Desktop Layout displayed

Result:

* Pass

---

#### Test Case 3: Mobile Screen

Input:

* Width: 375px
* Height: 812px

Expected Result:

* Mobile Layout displayed

Result:

* Pass

---

### Edge Test Cases

#### Test Case 4: Breakpoint Width

Input:

* Width: 768px

Expected Result:

* Desktop Layout displayed

Result:

* Pass

---

#### Test Case 5: Extremely Small Window

Input:

* Width: 100px
* Height: 200px

Expected Result:

* Mobile Layout displayed

Result:

* Pass

---

#### Test Case 6: Dynamic Resize

Input:

* Resize browser from 1400px to 500px

Expected Result:

* Width updates automatically
* Layout changes from Desktop to Mobile

Result:

* Pass

---

## Technologies Used

* React
* JavaScript (ES6+)
* HTML
* CSS

---

## Key Concepts Demonstrated

### Custom Hooks

A custom hook is a reusable JavaScript function that starts with the word `use` and allows logic to be shared between React components.

### useState

Used to store the current window dimensions.

### useEffect

Used to register and clean up the browser resize event listener.

### Event Listeners

The application listens for the browser's resize event and updates the displayed dimensions whenever the event occurs.

### Cleanup Function

The event listener is removed when the component unmounts to prevent memory leaks and improve performance.

---

## Youtube
https://www.youtube.com/watch?v=VfMXHu0rQos

---

## Conclusion

This project successfully demonstrates how to build and use a custom React hook to track browser window dimensions. The hook provides reusable functionality that can be imported into any React component. Testing confirms that the application correctly handles desktop, tablet, mobile, and edge-case screen sizes while updating dynamically as the browser window changes.
