// navigator.clipboard needs a focused document, which an offscreen document never is.
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type !== "copy-text") return;
  const buffer = document.getElementById("buffer");
  buffer.value = message.text;
  buffer.select();
  sendResponse(document.execCommand("copy"));
});
