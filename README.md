# ChatGPT/Gemini to PDF/Markdown Exporter (Firefox Extension)

A Firefox browser extension (Manifest V3) that allows you to export an entire active conversation from [ChatGPT](https://chatgpt.com) or [Google Gemini](https://gemini.google.com) into a clean PDF document or a formatted Markdown file.

## Features

- **Dual Platform Support:** Works automatically on both ChatGPT and Google Gemini interfaces.
- **PDF Export:** Generates a paginated, styled PDF of the conversation using `html2pdf.js`.
- **Markdown Export:** Converts the chat HTML into clean Markdown format using `turndown.js`, perfect for archiving in notes apps like Obsidian or Notion.
- **Privacy Focused:** All processing happens locally within your browser's DOM. No conversation data is sent to any third-party server.
- **Clean Output:** Automatically removes UI elements like "Copy" buttons, input boxes, and disclaimers from the exported final file.

## Project Structure

Before installing, ensure your project folder looks like this. You must manually download the two files in the `lib/` folder if they are missing.

```
/chat-gpt-pdf-markdown-exporter
│
├── manifest.json        # Extension configuration
├── popup.html           # The interface when clicking the extension icon
├── popup.js             # Logic for the popup buttons
├── content.js           # The script that runs on the web page to extract chat
├── icon.png             # Extension icon
├── README.md            # This file
│
└── lib/                 # External libraries folder
    ├── html2pdf.bundle.min.js  # (Download needed)
    └── turndown.js             # (Download needed)

```

### Required Libraries

Because Manifest V3 restricts remote code execution, you must download these libraries and place them in the `lib` subfolder:

1. **html2pdf.bundle.min.js (v0.10.1):** [Download Link](https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js)
2. **turndown.js:** [Download Link](https://www.google.com/search?q=https://unpkg.com/turndown/dist/turndown.js)

## Installation (Developer Mode)

Since this extension is not signed by Mozilla, you need to load it temporarily in developer mode.

1. Open Firefox and navigate to `about:debugging`.
2. Click on **"This Firefox"** in the left sidebar.
3. Click the **"Load Temporary Add-on..."** button located near the top right.
4. Navigate to your project folder and select the `manifest.json` file.

The extension icon should now appear in your Firefox toolbar.

_Note: Temporary add-ons are usually removed when you close Firefox completely and will need to be re-loaded the next time you launch the browser._

## Usage Guide

1. Navigate to a conversation on `chatgpt.com` or `gemini.google.com`.
2. **IMPORTANT:** Scroll up to the very top of the conversation. Both platforms lazy-load older messages. You must ensure all history is visible on the page before exporting.
3. Click the extension icon in your toolbar.
4. Click either **"Export to PDF"** or **"Export to Markdown"**.
5. The generated file will automatically download to your default browser downloads folder with a timestamped filename (e.g., `chat-export-2023-10-27.md`).

## Troubleshooting & Limitations

- **Empty or Incomplete PDF/MD:** This usually happens if you didn't scroll to the top of the chat history to load previous messages before clicking export.
- **UI Breakage:** ChatGPT and Gemini frequently update their websites' HTML structure. If they change the class names or tags they use for messages, this extension may stop working until `content.js` is updated to match the new selectors.

## Libraries Used

- [html2pdf.js](https://www.google.com/search?q=https://github.com/eKoopmans/html2pdf.js) - Client-side HTML-to-PDF rendering using pure JS.
- [Turndown](https://github.com/mixmark-io/turndown) - An HTML to Markdown converter written in JavaScript.
