# iPhone Calculator

A responsive, iPhone-inspired calculator built with **vanilla HTML, CSS, and JavaScript**. It recreates the familiar dark calculator interface and runs directly in any modern browser—no frameworks, package installation, or build step required.

## ✨ Features

- Addition, subtraction, multiplication, and division
- Decimal numbers, sign toggle, and percentage
- Clear / all-clear behavior
- Keyboard support
- Responsive layout for desktop and mobile
- Division-by-zero error handling
- No external dependencies

## 🚀 Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/mohammadhossein-za/iphone-calculator.git
   ```

2. Open the project folder:

   ```bash
   cd iphone-calculator
   ```

3. Open `index.html` in your browser.

   Alternatively, start a local static server:

   ```bash
   python -m http.server 8000
   ```

   Then visit [http://localhost:8000](http://localhost:8000).

## ⌨️ Keyboard shortcuts

| Key | Action |
| --- | --- |
| `0–9` | Enter a digit |
| `+`, `-`, `*`, `/` | Choose an operation |
| `Enter` or `=` | Calculate |
| `.` or `,` | Decimal point |
| `%` | Percentage |
| `Backspace` | Delete the last digit |
| `Escape` or `Delete` | Clear |

## 🌐 Deploy with GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/(root)` folder, then click **Save**.
5. After GitHub Pages finishes deploying, the site will be available at:

   `https://mohammadhossein-za.github.io/iphone-calculator/`

## 📁 Project structure

```text
iphone-calculator/
├── index.html   # App structure and calculator keys
├── style.css    # iPhone-inspired responsive styling
├── script.js    # Calculator logic and keyboard handling
├── README.md    # Project documentation
└── .gitignore   # Git ignore rules
```

## 🛠️ Built with

- HTML5
- CSS3
- JavaScript (ES6+)

---

Made with care.