const url = document.getElementById("url");
const check = document.getElementById("check");
const score = document.getElementById("score");
const bar = document.getElementById("bar");
const time = document.getElementById("time");
const status = document.getElementById("status");
const response = document.getElementById("response");
const log = document.getElementById("log");
const connection = document.getElementById("connection");
const network = document.getElementById("network");
const dot = document.getElementById("connenctiondot");
async function checkPulse() {
    let site = url.value.trim();
    if (!site) {
        status.textContent = "Please enter a website first"
        return;
  }
  if (!site.startsWith("http")) {
    site = "https://" + site;
  }
  let target;
  try {
    target = new URL(site);
  } catch {
    status.textContent = "That isn't a valid website.";
    return;
  }
  check.textContent = "Checking...";
  const start = performance.now();
  try {
    await fetch(target.href, {
      mode: "no-cors",
      cache: "no-store"
    });
    const ms = Math.round(
      performance.now() - start
    );
    let health = 100 - Math.floor(ms / 40);
    health = Math.max(10, Math.min(100, health));
    score.textContent = health;
    time.textContent = ms;
    bar.style.width = health + "%";
    status.textContent =
      health >= 80
        ? "Healthy pulse."
        : health >= 50
        ? "A little slow."
        : "Needs attention.";
    response.textContent =
      `${target.hostname} responded in about ${ms} ms.`;
    addLog(
      `${target.hostname} — ${ms} ms`
    );
  } catch {
    score.textContent = 0;
    time.textContent = "--";
    bar.style.width = "0%";
    status.textContent =
      "The website could not be reached.";
    response.textContent =
      "The browser could not complete the request.";
    addLog(
      `${target.hostname} — unreachable`
    );
  }
  check.textContent = "Check pulse →";
}
function addLog(message) {
  const item = document.createElement("p");
  item.textContent =
    new Date().toLocaleTimeString() +
    " · " +
    message;
  log.prepend(item);
}
function updateNetwork() {
  const online = navigator.onLine;
  connection.textContent =
    online ? "Online" : "Offline";
  network.textContent =
    online
      ? "Your browser is connected."
      : "Your browser is offline.";
  dot.style.background =
   online ? "var(--accent)" : "#ff6b6b";
}
check.addEventListener(
  "click",
  checkPulse
);
url.addEventListener(
  "keydown",
  e => {
    if (e.key === "Enter") {
      checkPulse();
    }
  }
);
window.addEventListener(
  "online",
  updateNetwork
);
window.addEventListener(  "offline",
  updateNetwork
);

document.getElementById("theme")
  .addEventListener("click", () => {
    document.body.classList.toggle("light");
  });
function clock() {
  document.getElementById("clock")
    .textContent =
    new Date().toLocaleTimeString();
}
setInterval(clock, 1000);
clock();
updateNetwork();