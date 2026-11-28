"use strict";
const q = new URLSearchParams(location.search);
const category = q.get("category") || "";
const model = q.get("model") || "";
const valid = (s) => /^[a-z0-9](?:[a-z0-9.-]{0,79})$/.test(s) && !s.includes("..");
const categories = new Set([
  "pelican-bicycle", "jellyfish-float", "penguin-ski-jump", "whale-over-city",
  "elephant-tightrope", "octopus-drummer", "rhino-orbit", "lion-fire-hoop",
  "roadster", "sht-tmd", "forest-cabin",
]);
const frame = document.getElementById("frame");
const back = document.getElementById("back");
if (!categories.has(category) || !valid(model)) {
  frame.remove();
  const message = document.createElement("p");
  message.className = "viewer-error";
  message.textContent = "无效的作品地址。";
  document.body.appendChild(message);
} else {
  back.href = "../" + category + "/";
  back.hidden = false;
  document.title = category + " / " + model + " · Agent Test";
  frame.src = "../" + category + "/" + model + ".html?embed=1";
}
