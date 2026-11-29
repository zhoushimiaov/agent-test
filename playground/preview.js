"use strict";
const frame = document.getElementById("preview");
window.addEventListener("message", (event) => {
  if (event.origin !== location.origin || event.source !== window.opener) return;
  if (event.data?.type !== "agent-test-preview" || typeof event.data.html !== "string") return;
  if (event.data.html.length > 2000000) return;
  frame.srcdoc = event.data.html;
});
if (window.opener) window.opener.postMessage({ type: "agent-test-preview-ready" }, location.origin);
