# 🧠 Workshop 5: Smart Forms

This project is part of the Workshop 5 exercise for building **smart, accessible, and user-friendly web forms** using HTML5, CSS, and JavaScript.

---

## 🚀 Project Overview

**Smart Forms** demonstrates how to:
- Create semantic, accessible HTML forms
- Implement client-side validation using HTML5 and JavaScript
- Style valid and invalid input states with CSS
- Autosave form data in `localStorage`
- Provide real-time error feedback
- Submit data safely to a demo API endpoint

---

## 🧩 Features

✅ Semantic and accessible form structure  
✅ Live validation with custom error messages  
✅ Autosave and restore (localStorage)  
✅ Optional company registration section  
✅ Fake submission to `https://jsonplaceholder.typicode.com/posts`  
✅ Visual feedback for valid/invalid inputs  
✅ Responsive and clean UI  

---

ws5-smart-forms/
│
├── index.html # Form markup and structure
├── styles.css # Styling for layout, inputs, and validation
├── app.js # JavaScript for validation, autosave, and submission
└── README.md # Project documentation

---

## ⚙️ Technologies Used

- **HTML5** — for semantic structure and native validation  
- **CSS3** — for form styling and visual feedback  
- **JavaScript (ES6)** — for logic, validation, and localStorage  
- **VS Code** — as the development environment  
- **Git & GitHub** — for version control and submission  

---

## 💻 How to Run the Project

### ▶️ Option 1: Live Server (VS Code)
1. Install the **Live Server** extension in VS Code.
2. Open `index.html`.
3. Right-click → **"Open with Live Server"**.
4. The page will open in your browser.

### ▶️ Option 2: Local Python Server (Mac/Linux)
```bash
python3 -m http.server 5500

--

Then open your browser and go to:
```
http://localhost:5500/

--

## How to Test

Leave all fields empty → Click Create account → You should see validation messages.

Enter valid details → You’ll see a confirmation alert:

Submitted. Demo id: 101


Refresh the page → Your form data is automatically restored.

Click "Clear" → All inputs reset, and local storage is cleared.

## Author

Name: Mariam Ajaks
Course: Workshop 5 — Smart Forms
Tools: VS Code, HTML, CSS, JavaScript, GitHub
GitHub Repo: https://github.com/Mariamajaks/WS5-Smart-Forms

