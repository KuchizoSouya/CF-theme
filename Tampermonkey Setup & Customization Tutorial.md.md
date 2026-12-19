Step-by-Step Tutorial: Installing & Customizing Codeforces Midnight Aurora
This guide walks you through installing Tampermonkey, adding the script, customizing your own background image and colors, and enabling it properly on Codeforces.
________________


Step 1: Install Tampermonkey# Step-by-Step Tutorial: Installing & Customizing Codeforces Midnight Aurora

This guide walks you through installing **Tampermonkey**, adding the script, customizing your own background image and colors, and enabling it properly on Codeforces.

---# Step-by-Step Tutorial: Installing & Customizing Codeforces Midnight Aurora

This guide walks you through installing **Tampermonkey**, adding the script, customizing your own background image and colors, and enabling it properly on Codeforces.

---

## Step 1: Install Tampermonkey

Install the **Tampermonkey** browser extension for your browser:

- **Google Chrome / Brave / Opera / Arc:** Open the Chrome Web Store, search for **Tampermonkey**, and click **Add to Chrome**.
- **Microsoft Edge:** Open Edge Add-ons, search for **Tampermonkey**, and click **Get**.
- **Mozilla Firefox:** Open Firefox Add-ons, search for **Tampermonkey**, and click **Add to Firefox**.

> **Tip:** Pin the Tampermonkey icon (black rounded square with two white dots) to your browser toolbar so you can access it easily.

---

## Step 2: Enable User Script Permissions (Chrome / Edge / Chromium Browsers)

On modern Chromium browsers (Chrome 138+ / Tampermonkey v5.3+), you must allow Tampermonkey to run userscripts:

1. Right-click the **Tampermonkey** icon on your toolbar and select **Manage extension**.
2. Toggle **Allow User Scripts** **ON**.
   - *If you don't see "Allow User Scripts":* Go to `chrome://extensions` (or `edge://extensions`) and turn **Developer mode** **ON** at the top-right corner.

---

## Step 3: Create a New Script & Paste the Code

1. Click the **Tampermonkey** icon on your browser toolbar.
2. Select **Create a new script...** (this opens the script editor).
3. Select **everything** inside the editor (`Ctrl + A` on Windows/Linux, `Cmd + A` on macOS) and **delete** it.
4. Copy the entire contents of `codeforces-midnight-aurora.user.js` from this repository.
5. Paste it into the empty Tampermonkey editor (`Ctrl + V` / `Cmd + V`).

---

## Step 4: Customize Your Image & Colors (Optional)

Before saving, find the `const CFG = { ... }` section near the top of the script. You only need to edit values inside this block:

- **Background image (`bgImage`):** Replace the URL with a direct image link (`.jpg`, `.png`, `.webp`).
- **Header logo (`logoImage`):** Replace the URL with your favorite logo or avatar link.
- **Background darkness (`overlay`):** Change the last number in `rgba(5, 9, 19, 0.75)` (lower = brighter image, higher = darker tint for easier reading).
- **Theme colors:** Change `accent` (links & highlights), `borderHover` (hover/active border), `panel` / `surface` (card backgrounds).
- **Verdict colors (AC / WA):** Edit the `green*` and `red*` values.

---

## Step 5: Save the Script

1. In the Tampermonkey editor, click **File → Save** in the top menu bar, **or** press `Ctrl + S` (`Cmd + S` on macOS).
2. Confirm that **Codeforces Midnight Aurora v6.4** now appears in your Tampermonkey **Dashboard** under **Installed userscripts**.

---

## Step 6: Make Sure It Is Enabled on Codeforces

1. Open [https://codeforces.com](https://codeforces.com) in your browser.
2. Click the **Tampermonkey** icon on your toolbar.
3. Make sure the main **Tampermonkey** switch is **ON**.
4. Under **Codeforces Midnight Aurora v6.4**, verify that its toggle switch is **ON** (green/blue).

---

## Step 7: Reload Codeforces

1. Press `F5` or `Ctrl + R` (`Cmd + R` on macOS) to reload the Codeforces page.
2. Enjoy your custom Midnight Aurora theme!

---

## Quick Troubleshooting

- **Nothing changed after reloading?**
  - Double-check Step 2 (**Allow User Scripts** or **Developer mode** must be ON in Chrome/Edge).
  - Double-check Step 6 (the script toggle must be ON while you are on `codeforces.com`).
  - Make sure you did not accidentally delete the `// ==UserScript== ... // ==/UserScript==` header at the top of the file.
- **Background image isn't showing?**
  - Make sure your `bgImage` URL is a **direct image link** (opening it directly shows only the image, not a webpage).

## Step 1: Install Tampermonkey

Install the **Tampermonkey** browser extension for your browser:

- **Google Chrome / Brave / Opera / Arc:** Open the Chrome Web Store, search for **Tampermonkey**, and click **Add to Chrome**.
- **Microsoft Edge:** Open Edge Add-ons, search for **Tampermonkey**, and click **Get**.
- **Mozilla Firefox:** Open Firefox Add-ons, search for **Tampermonkey**, and click **Add to Firefox**.

> **Tip:** Pin the Tampermonkey icon (black rounded square with two white dots) to your browser toolbar so you can access it easily.

---

## Step 2: Enable User Script Permissions (Chrome / Edge / Chromium Browsers)

On modern Chromium browsers (Chrome 138+ / Tampermonkey v5.3+), you must allow Tampermonkey to run userscripts:

1. Right-click the **Tampermonkey** icon on your toolbar and select **Manage extension**.
2. Toggle **Allow User Scripts** **ON**.
   - *If you don't see "Allow User Scripts":* Go to `chrome://extensions` (or `edge://extensions`) and turn **Developer mode** **ON** at the top-right corner.

---

## Step 3: Create a New Script & Paste the Code

1. Click the **Tampermonkey** icon on your browser toolbar.
2. Select **Create a new script...** (this opens the script editor).
3. Select **everything** inside the editor (`Ctrl + A` on Windows/Linux, `Cmd + A` on macOS) and **delete** it.
4. Copy the entire contents of `codeforces-midnight-aurora.user.js` from this repository.
5. Paste it into the empty Tampermonkey editor (`Ctrl + V` / `Cmd + V`).

---

## Step 4: Customize Your Image & Colors (Optional)

Before saving, find the `const CFG = { ... }` section near the top of the script. You only need to edit values inside this block:

- **Background image (`bgImage`):** Replace the URL with a direct image link (`.jpg`, `.png`, `.webp`).
- **Header logo (`logoImage`):** Replace the URL with your favorite logo or avatar link.
- **Background darkness (`overlay`):** Change the last number in `rgba(5, 9, 19, 0.75)` (lower = brighter image, higher = darker tint for easier reading).
- **Theme colors:** Change `accent` (links & highlights), `borderHover` (hover/active border), `panel` / `surface` (card backgrounds).
- **Verdict colors (AC / WA):** Edit the `green*` and `red*` values.

---

## Step 5: Save the Script

1. In the Tampermonkey editor, click **File → Save** in the top menu bar, **or** press `Ctrl + S` (`Cmd + S` on macOS).
2. Confirm that **Codeforces Midnight Aurora v6.4** now appears in your Tampermonkey **Dashboard** under **Installed userscripts**.

---

## Step 6: Make Sure It Is Enabled on Codeforces

1. Open [https://codeforces.com](https://codeforces.com) in your browser.
2. Click the **Tampermonkey** icon on your toolbar.
3. Make sure the main **Tampermonkey** switch is **ON**.
4. Under **Codeforces Midnight Aurora v6.4**, verify that its toggle switch is **ON** (green/blue).

---

## Step 7: Reload Codeforces

1. Press `F5` or `Ctrl + R` (`Cmd + R` on macOS) to reload the Codeforces page.
2. Enjoy your custom Midnight Aurora theme!

---

## Quick Troubleshooting

- **Nothing changed after reloading?**
  - Double-check Step 2 (**Allow User Scripts** or **Developer mode** must be ON in Chrome/Edge).
  - Double-check Step 6 (the script toggle must be ON while you are on `codeforces.com`).
  - Make sure you did not accidentally delete the `// ==UserScript== ... // ==/UserScript==` header at the top of the file.
- **Background image isn't showing?**
  - Make sure your `bgImage` URL is a **direct image link** (opening it directly shows only the image, not a webpage).
Install the Tampermonkey browser extension for your browser:
* Google Chrome / Brave / Opera / Arc: Open the Chrome Web Store, search for Tampermonkey, and click Add to Chrome.
* Microsoft Edge: Open Edge Add-ons, search for Tampermonkey, and click Get.
* Mozilla Firefox: Open Firefox Add-ons, search for Tampermonkey, and click Add to Firefox.
Tip: Pin the Tampermonkey icon (black rounded square with two white dots) to your browser toolbar so you can access it easily.
________________


Step 2: Enable User Script Permissions (Chrome / Edge / Chromium Browsers)
On modern Chromium browsers (Chrome 138+ / Tampermonkey v5.3+), you must allow Tampermonkey to run userscripts:
1. Right-click the Tampermonkey icon on your toolbar and select Manage extension.
2. Toggle Allow User Scripts ON.
   * If you don't see "Allow User Scripts": Go to chrome://extensions (or edge://extensions) and turn Developer mode ON at the top-right corner.
________________


Step 3: Create a New Script & Paste the Code
1. Click the Tampermonkey icon on your browser toolbar.
2. Select Create a new script... (this opens the script editor).
3. Select everything inside the editor (Ctrl + A on Windows/Linux, Cmd + A on macOS) and delete it.
4. Copy the entire contents of codeforces-midnight-aurora.user.js from this repository.
5. Paste it into the empty Tampermonkey editor (Ctrl + V / Cmd + V).
________________


Step 4: Customize Your Image & Colors (Optional)
Before saving, find the const CFG = { ... } section near the top of the script. You only need to edit values inside this block:
* Background image (bgImage): Replace the URL with a direct image link (.jpg, .png, .webp).
* Header logo (logoImage): Replace the URL with your favorite logo or avatar link.
* Background darkness (overlay): Change the last number in rgba(5, 9, 19, 0.75) (lower = brighter image, higher = darker tint for easier reading).
* Theme colors: Change accent (links & highlights), borderHover (hover/active border), panel / surface (card backgrounds).
* Verdict colors (AC / WA): Edit the green* and red* values.
________________


Step 5: Save the Script
1. In the Tampermonkey editor, click File → Save in the top menu bar, or press Ctrl + S (Cmd + S on macOS).
2. Confirm that Codeforces Midnight Aurora v6.4 now appears in your Tampermonkey Dashboard under Installed userscripts.
________________


Step 6: Make Sure It Is Enabled on Codeforces
1. Open https://codeforces.com in your browser.
2. Click the Tampermonkey icon on your toolbar.
3. Make sure the main Tampermonkey switch is ON.
4. Under Codeforces Midnight Aurora v6.4, verify that its toggle switch is ON (green/blue).
________________


Step 7: Reload Codeforces
1. Press F5 or Ctrl + R (Cmd + R on macOS) to reload the Codeforces page.
2. Enjoy your custom Midnight Aurora theme!
________________


Quick Troubleshooting
* Nothing changed after reloading?
   * Double-check Step 2 (Allow User Scripts or Developer mode must be ON in Chrome/Edge).
   * Double-check Step 6 (the script toggle must be ON while you are on codeforces.com).
   * Make sure you did not accidentally delete the // ==UserScript== ... // ==/UserScript== header at the top of the file.
* Background image isn't showing?
   * Make sure your bgImage URL is a direct image link (opening it directly shows only the image, not a webpage).
