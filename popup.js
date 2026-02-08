document.getElementById('exportPdf').addEventListener('click', () => {
  injectAndRun('pdf');
});

document.getElementById('exportMd').addEventListener('click', () => {
  injectAndRun('markdown');
});

function injectAndRun(mode) {
  chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
    const tabId = tabs[0].id;
    
    // Inject libraries first, then our main logic
    chrome.scripting.executeScript({
      target: {tabId: tabId},
      files: ['lib/html2pdf.bundle.min.js', 'lib/turndown.js']
    }, () => {
      chrome.scripting.executeScript({
        target: {tabId: tabId},
        files: ['content.js']
      }, () => {
        // After injection, send a message to start the process
        chrome.tabs.sendMessage(tabId, { action: "export", mode: mode });
      });
    });
  });
}
