interface Window {
  api: import("./preload.js").Api;
}

const version = document.querySelector("#version")!;

window.api.getVersion().then((value) => (version.textContent = value));
