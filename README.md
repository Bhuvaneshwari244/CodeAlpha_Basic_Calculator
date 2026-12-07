# 🧮 Digital Calculator – CodeAlpha Internship

![HTML5](https://img.shields.io/badge/HTML5-Structure-orange?logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-Styling-blue?logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-Functionality-yellow?logo=javascript)
![Project](https://img.shields.io/badge/Project-Basic%20Calculator-success)
![Status](https://img.shields.io/badge/Status-Completed-brightgreen)

**Key Skills:** HTML5 | CSS3 | JavaScript | DOM Manipulation | Event Handling | Arithmetic Operations | Keyboard Events | Error Handling | Frontend Development | Responsive UI Design

---

## 📌 Project Overview

The **Digital Calculator** is a frontend web application developed as part of **Task 2 of the CodeAlpha Internship**.

The application performs fundamental mathematical calculations through an interactive calculator interface. It provides a clean, dark-themed user interface with clickable buttons and physical keyboard support.

The project demonstrates the practical use of HTML, CSS, and JavaScript to develop an interactive web application.

## 🎯 Project Objectives

- Develop an interactive calculator using frontend technologies.
- Understand HTML structure and webpage components.
- Apply CSS for styling and layout design.
- Implement calculator functionality using JavaScript.
- Handle user interactions through event listeners.
- Support both mouse and keyboard input.
- Implement basic input validation and error handling.
- Understand DOM manipulation and event-driven programming.

## ✨ Features

### 1. Basic Arithmetic Operations

Supports four fundamental mathematical operations:

| Operation | Symbol | Example |
|---|---|---|
| Addition | + | 10 + 5 = 15 |
| Subtraction | − | 10 − 5 = 5 |
| Multiplication | × | 10 × 5 = 50 |
| Division | ÷ | 10 ÷ 5 = 2 |

### 2. Clear Function (AC)

The AC button clears the calculator display and resets the current calculation.

### 3. Delete Function (DEL)

The DEL button removes the last entered character from the display.

### 4. Keyboard Support

Users can enter numbers and mathematical operators using a physical keyboard or numeric keypad.

### 5. Error Handling

The application handles invalid mathematical expressions and displays an appropriate error instead of leaving the calculation in an unusable state.

### 6. Dark-Themed User Interface

The calculator uses a dark-themed interface designed to provide a clean and readable user experience.

---

## 🛠️ Technologies Used

### HTML5 – Structure

HTML (HyperText Markup Language) defines the structure and content of a webpage.

In this project, HTML is used to create:
- Calculator container.
- Display screen.
- Number buttons.
- Arithmetic operator buttons.
- Clear and delete buttons.

Example:

```html
<div class="calculator">
    <input type="text" id="display" readonly>

    <button>AC</button>
    <button>DEL</button>
    <button>+</button>
    <button>7</button>
    <button>8</button>
    <button>9</button>
</div>
```

### CSS3 – Styling

CSS (Cascading Style Sheets) controls the visual appearance and layout of webpages.

In this project, CSS is used for:
- Dark-themed calculator design.
- Button styling.
- Spacing and alignment.
- Display appearance.
- Hover and interaction effects.
- Calculator layout.

Example:

```css
.calculator {
    padding: 20px;
    border-radius: 12px;
    background-color: #222;
}

button {
    padding: 15px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
}
```

### JavaScript – Functionality

JavaScript is a programming language used to make webpages interactive and dynamic.

In this project, JavaScript handles:
- Number input.
- Arithmetic operators.
- Button click events.
- Keyboard events.
- Display updates.
- Clear and delete operations.
- Calculation and error handling.

Example:

```javascript
const display = document.getElementById("display");

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}
```

---

## 🧠 Concepts Learned

### 1. DOM Manipulation

DOM stands for Document Object Model.

It represents an HTML document as a tree of objects that JavaScript can access and modify.

Example:

```javascript
document.getElementById("display");
```

This selects an HTML element using its ID.

**Application:** Updating the calculator display whenever the user enters a number or operator.

### 2. Event Handling

An event is an action performed by the user or browser, such as clicking a button or pressing a keyboard key.

JavaScript event listeners allow the application to respond to these actions.

Example:

```javascript
button.addEventListener("click", function () {
    console.log("Button clicked");
});
```

**Application:** Detecting calculator button clicks and triggering the corresponding operation.

### 3. Keyboard Events

JavaScript can detect keyboard input through keyboard events.

Example:

```javascript
document.addEventListener("keydown", function(event) {
    console.log(event.key);
});
```

**Application:** Allowing users to enter numbers and operators directly through their keyboards.

### 4. JavaScript Functions

Functions are reusable blocks of code that perform specific tasks.

Examples in a calculator include:
- Clearing the display.
- Deleting the last character.
- Adding numbers.
- Performing calculations.

### 5. String Manipulation

JavaScript provides built-in methods for working with strings.

Example:

```javascript
let value = "1234";

let updatedValue = value.slice(0, -1);

console.log(updatedValue);
```

Output:

```text
123
```

**Application:** Removing the last entered character using the DEL functionality.

### 6. Error Handling

Error handling helps an application respond to unexpected inputs or invalid operations.

JavaScript provides `try...catch` for handling runtime errors.

Example:

```javascript
try {
    // Calculation logic
} catch (error) {
    console.log("Invalid expression");
}
```

**Application:** Handling invalid mathematical expressions.

---

## 📁 Project Structure

```text
CodeAlpha_Basic_Calculator/
│
├── index.html       # Calculator webpage structure
├── style.css        # Calculator styling and layout
├── script.js        # Calculator functionality
│
└── README.md        # Project documentation
```

## ⚙️ How to Run the Project

### Prerequisites

- A modern web browser (Chrome, Edge, Firefox, etc.).
- A code editor such as Visual Studio Code.
- Git (optional, for cloning the repository).

### Step 1: Clone the Repository

```bash
git clone https://github.com/Bhuvaneshwari244/CodeAlpha_Basic_Calculator.git
```

### Step 2: Navigate to the Project Folder

```bash
cd CodeAlpha_Basic_Calculator
```

### Step 3: Open the Project

Open the project folder in Visual Studio Code.

### Step 4: Run the Application

Open `index.html` directly in your web browser.

No backend server or database configuration is required.

## 🧪 How to Use

1. Open the calculator in your browser.
2. Enter numbers using the calculator buttons or keyboard.
3. Select an arithmetic operator.
4. Enter the next number.
5. Perform the calculation using the equals button.
6. Use AC to clear the display.
7. Use DEL to remove the last entered character.

## 🌟 Key Learning Outcomes

Through this project, I gained practical experience in:

- Building a webpage using HTML5.
- Styling an application using CSS3.
- Writing interactive JavaScript code.
- Understanding DOM manipulation.
- Handling mouse and keyboard events.
- Implementing arithmetic operations.
- Managing user input.
- Implementing basic error handling.
- Organizing frontend project files.

## 🚀 Future Enhancements

Potential improvements for the calculator include:

- Scientific calculator functionality.
- Percentage calculations.
- Decimal and negative number support.
- Calculation history.
- Improved mobile responsiveness.
- Theme customization.
- Enhanced input validation.
- Additional keyboard shortcuts.

## 🙏 Acknowledgement

I sincerely thank **CodeAlpha** for providing the opportunity to work on practical frontend development tasks and strengthen my web development skills.

This project helped me understand how HTML, CSS, and JavaScript work together to create an interactive web application.

---

**Author:** Bhuvaneshwari Rebba  
**Internship Organization:** CodeAlpha  
**Project:** Task 2 – Basic Calculator  
**Domain:** Frontend Development

**GitHub Repository:** [CodeAlpha_Basic_Calculator](https://github.com/Bhuvaneshwari244/CodeAlpha_Basic_Calculator)

⭐ If you find this project useful, feel free to explore the repository!
