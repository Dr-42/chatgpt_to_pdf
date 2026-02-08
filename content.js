// Listen for the message from popup.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "export") {
    handleExport(request.mode);
  }
});

function getChatContainer() {
  const url = window.location.href;
  let element = null;

  if (url.includes("chatgpt.com")) {
    // Strategy: Find all 'article' tags (messages) and wrap them
    const articles = document.querySelectorAll("article");
    if (articles.length > 0) {
      // Create a temporary container to hold clones of all messages
      const container = document.createElement("div");
      container.style.padding = "20px";
      articles.forEach((article) => {
        const clone = article.cloneNode(true);
        // Clean up "Copy" buttons and footers
        const icons = clone.querySelectorAll("button, svg, .text-xs");
        icons.forEach((icon) => icon.remove());
        container.appendChild(clone);
      });
      return container;
    }
  } else if (url.includes("gemini.google.com")) {
    // Strategy: Look for the main scrollable message area
    // Gemini selectors change often, so we look for the main role
    const mainArea = document.querySelector('[role="main"]');
    if (mainArea) {
      const clone = mainArea.cloneNode(true);
      // Clean up inputs and floating buttons
      const interactives = clone.querySelectorAll(
        "input-area, .input-area, button",
      );
      interactives.forEach((el) => el.remove());
      return clone;
    }
  }

  alert(
    "Could not automatically find the chat content. Make sure the chat is loaded.",
  );
  return null;
}

function handleExport(mode) {
  const content = getChatContainer();
  if (!content) return;

  const timestamp = new Date().toISOString();
  const filename = `chat-export-${timestamp}`;

  if (mode === "pdf") {
    // html2pdf is injected globally by popup.js
    const opt = {
      margin: 10,
      filename: `${filename}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };
    html2pdf().set(opt).from(content).save();
  } else if (mode === "markdown") {
    // Turndown is injected globally
    const turndownService = new TurndownService();
    // Add rule to handle code blocks nicely
    turndownService.addRule("code", {
      filter: ["pre"],
      replacement: function (content) {
        return "\n```\n" + content + "\n```\n";
      },
    });

    const markdown = turndownService.turndown(content.innerHTML);
    downloadTextFile(`${filename}.md`, markdown);
  }
}

function downloadTextFile(filename, text) {
  const blob = new Blob([text], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
