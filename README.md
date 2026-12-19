[github_repository_readme.md](https://github.com/user-attachments/files/36591845/github_repository_readme.md)
# ReadMe

Codeforces Midnight Aurora (v6.4)
A sleek, customizable dark-mode Userscript for Codeforces featuring translucent glass panels, crisp MathJax formula rendering, clear submission verdict states (AC/WA), and a dark code editor.
Features
Modern dark UI with customizable background image & header logo
Translucent glassmorphism panels and smooth hover effects# Codeforces Midnight Aurora (v6.4)

A sleek, customizable dark-mode Userscript for **Codeforces** featuring translucent glass panels, crisp MathJax formula rendering, clear submission verdict states (AC/WA), and a dark code editor.

## Features

- Modern dark UI with customizable background image & header logo
- Translucent glassmorphism panels and smooth hover effects
- Readable MathJax formulas (SVG, CHTML, and image-based math)
- Distinct colors for **Accepted (AC)** and **Wrong Answer / Rejected (WA)** problems
- Styled Ace / CodeMirror submission editor and sample test blocks
- Easy single-block configuration (`CFG`)—no need to dig through CSS

---

## Quick Installation

### Option A: One-Click Install (Recommended)
1. Install **Tampermonkey** for your browser (Chrome, Edge, Firefox, etc.).
2. Enable **Allow User Scripts** (or **Developer mode**) in your extension settings *(Chrome/Edge)*.
3. Click the raw script link:
   **[Install Codeforces Midnight Aurora](https://raw.githubusercontent.com/<username>/<repo>/main/codeforces-midnight-aurora.user.js)**
4. Click **Install** in Tampermonkey, then open and reload Codeforces.

### Option B: Manual Install (Create a New Script)
1. Install **Tampermonkey** and enable **Allow User Scripts** (or **Developer mode**) in extension settings *(Chrome/Edge)*.
2. Click the **Tampermonkey** icon → **Create a new script...**
3. Delete the default template (`Ctrl + A` → `Backspace`) and paste the contents of `codeforces-midnight-aurora.user.js`.
4. Customize your image and colors inside `const CFG = { ... }` if you like.
5. Save with **File → Save** (or `Ctrl + S` / `Cmd + S`).
6. Open **Codeforces**, click the **Tampermonkey** icon, and make sure **Codeforces Midnight Aurora v6.4** is **toggled ON**.
7. **Reload** the Codeforces page (`F5` / `Ctrl + R`).

> For detailed step-by-step instructions with troubleshooting, see **[TUTORIAL.md](./TUTORIAL.md)**.

---

## Customization

Open the script in Tampermonkey (**Dashboard → Codeforces Midnight Aurora v6.4**) and edit the `CFG` object at the top:

| Option | Description | Example |
| :--- | :--- | :--- |
| `bgImage` | Direct URL to your background image | `'https://.../wallpaper.jpg'` |
| `logoImage` | Direct URL to your custom header logo | `'https://.../logo.png'` |
| `overlay` | Dark tint over the background (`0.0`–`1.0` opacity) | `'rgba(5, 9, 19, 0.75)'` |
| `panel` / `surface` | Background color of main boxes and tables | `'rgba(12, 18, 32, 0.95)'` |
| `accent` / `accentBright` | Link and highlight colors | `'#91caff'` |
| `borderHover` | Border color on hover or active tabs | `'rgba(125, 190, 255, 0.55)'` |
| `green*` / `red*` | Accepted (AC) and Rejected (WA) problem colors | `'#36c99b'` / `'#fa718f'` |
| `font` / `mono` | UI and code editor font stacks | `'"Inter", sans-serif'` |

Save (`Ctrl + S`) and reload Codeforces after any change.

---

## License

MIT License — feel free to fork, customize, and share your own themes!
Readable MathJax formulas (SVG, CHTML, and image-based math)
Distinct colors for Accepted (AC) and Wrong Answer / Rejected (WA) problems
Styled Ace / CodeMirror submission editor and sample test blocks
Easy single-block configuration (CFG)—no need to dig through CSS

Quick Installation
Option A: One-Click Install (Recommended)
Install Tampermonkey for your browser (Chrome, Edge, Firefox, etc.).
Enable Allow User Scripts (or Developer mode) in your extension settings (Chrome/Edge).
Click the raw script link: Install Codeforces Midnight Aurora
Click Install in Tampermonkey, then open and reload Codeforces.
Option B: Manual Install (Create a New Script)
Install Tampermonkey and enable Allow User Scripts (or Developer mode) in extension settings (Chrome/Edge).
Click the Tampermonkey icon → Create a new script...
Delete the default template (Ctrl + A → Backspace) and paste the contents of codeforces-midnight-aurora.user.js.
Customize your image and colors inside const CFG = { ... } if you like.
Save with File → Save (or Ctrl + S / Cmd + S).
Open Codeforces, click the Tampermonkey icon, and make sure Codeforces Midnight Aurora v6.4 is toggled ON.
Reload the Codeforces page (F5 / Ctrl + R).
For detailed step-by-step instructions with troubleshooting, see TUTORIAL.md.

Customization
Open the script in Tampermonkey (Dashboard → Codeforces Midnight Aurora v6.4) and edit the CFG object at the top:
Option
Description
Example
bgImage
Direct URL to your background image
'https://.../wallpaper.jpg'
logoImage
Direct URL to your custom header logo
'https://.../logo.png'
overlay
Dark tint over the background (0.0–1.0 opacity)
'rgba(5, 9, 19, 0.75)'
panel / surface
Background color of main boxes and tables
'rgba(12, 18, 32, 0.95)'
accent / accentBright
Link and highlight colors
'#91caff'
borderHover
Border color on hover or active tabs
'rgba(125, 190, 255, 0.55)'
green* / red*
Accepted (AC) and Rejected (WA) problem colors
'#36c99b' / '#fa718f'
font / mono
UI and code editor font stacks
'"Inter", sans-serif'

Save (Ctrl + S) and reload Codeforces after any change.

License
MIT License — feel free to fork, customize, and share your own themes!
