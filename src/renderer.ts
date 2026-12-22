interface Window {
  api: import("./preload.js").Api;
}

const version = document.querySelector("#version")!;
const button = document.querySelector("button")!;
const output = document.querySelector("#status")!;

const show = (message: string) => {
  output.textContent = message;
};

window.api.getVersion().then((value) => (version.textContent = value));
window.api.onStatus(show);

button.addEventListener("click", async () => {
  button.disabled = true;
  show("Checking for updates…");
  show(await window.api.checkForUpdates());
  button.disabled = false;
});
