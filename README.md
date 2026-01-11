# Online Quiz Application

A responsive, vanilla JavaScript-based online quiz application with secure login, timed questions, and result evaluation.

## 📌 Project Overview
This application is designed to test users' knowledge of HTML, CSS, and JavaScript. It features a secure login system (frontend simulation), a dynamic quiz engine that loads questions from a JSON file, and a comprehensive result analysis system.

## 🚀 Features
- **Landing Page**: System check for dependencies.
- **Login System**: Secure validation (Regex for Email & Password strength).
- **Quiz Engine**: 
  - Dynamic loading of 10 questions.
  - 15-second timer per question with auto-skip.
  - Prevention of skipping without selection (on manual click).
- **Review System**: Check selected answers before submitting.
- **Result System**: Score calculation with detailed correct/incorrect breakdown.
- **Responsive Design**: Works on mobile and desktop using external CSS.

## 📂 Folder Structure
```
/New_Quiz_app/
├── index.html          # Landing Page
├── login.html          # Login Page
├── quiz.html           # Quiz Page
├── review.html         # Review Page
├── result.html         # Result Page
├── assets/
│   ├── css/
│   │   └── style.css   # Main Stylesheet
│   ├── js/
│   │   ├── auth.js     # Login Validation
│   │   └── quiz.js     # Quiz Logic (Timer, Navigation)
│   └── data/
│       └── questions.json # Quiz Data
└── README.md
```

## 🛠️ How to Run
1. **Clone/Download** the repository.
2. Open `index.html` in any modern web browser.
   - *Note*: If loading JSON fails due to CORS (common in Chrome for local files), try using a local server (e.g., VS Code "Live Server") or Firefox which is more lenient with local file fetching.
3. Click **Start Quiz**.

## ⚙️ Technical Details
- **Fetching Questions**: Uses the `fetch` API to retrieve `questions.json`.
- **State Management**: Uses `sessionStorage` for login session and `localStorage` for saving quiz answers.
- **Validation**: 
  - **Password**: Min 8 chars, 1 Upper, 1 Lower, 1 Number, 1 Special Char.
  - **Timer**: `setInterval` used for countdown.

## 🧪 Error Handling
- Checks if JSON file is available on Landing Page.
- Prevents login with weak passwords.
- Redirects unauthenticated users to Login page if they try to access Quiz directly.
