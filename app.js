const modes = {
  focus: { label: "專注時間", minutes: 25 },
  short: { label: "短休息", minutes: 5 },
  long: { label: "長休息", minutes: 15 },
};

let currentMode = "focus";
let secondsLeft = modes.focus.minutes * 60;
let totalSeconds = secondsLeft;
let timerId = null;
let completedSessions = 0;
let tasks = [
  { id: crypto.randomUUID(), title: "整理今天最重要的一件事", completed: false },
];

const todayLabel = document.querySelector("#todayLabel");
const timeLeft = document.querySelector("#timeLeft");
const modeName = document.querySelector("#modeName");
const toggleButton = document.querySelector("#toggleButton");
const resetButton = document.querySelector("#resetButton");
const modeTabs = document.querySelectorAll(".mode-tab");
const progressCircle = document.querySelector("#progressCircle");
const doneCount = document.querySelector("#doneCount");
const sessionDots = document.querySelector("#sessionDots");
const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const taskCount = document.querySelector("#taskCount");
const radius = 96;
const circumference = 2 * Math.PI * radius;

progressCircle.style.strokeDasharray = `${circumference}`;
progressCircle.style.strokeDashoffset = "0";

todayLabel.textContent = new Intl.DateTimeFormat("zh-TW", {
  month: "long",
  day: "numeric",
  weekday: "long",
}).format(new Date());

function formatTime(total) {
  const minutes = Math.floor(total / 60).toString().padStart(2, "0");
  const seconds = (total % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function renderTimer() {
  timeLeft.textContent = formatTime(secondsLeft);
  modeName.textContent = modes[currentMode].label;
  const elapsedRatio = 1 - secondsLeft / totalSeconds;
  progressCircle.style.strokeDashoffset = `${circumference * elapsedRatio}`;
  toggleButton.lastChild.textContent = timerId ? "暫停" : "開始";
}

function renderSessions() {
  doneCount.textContent = completedSessions;
  sessionDots.innerHTML = "";
  for (let i = 0; i < 7; i += 1) {
    const dot = document.createElement("span");
    dot.className = i < completedSessions % 7 ? "done" : "";
    sessionDots.append(dot);
  }
}

function setMode(mode) {
  currentMode = mode;
  secondsLeft = modes[mode].minutes * 60;
  totalSeconds = secondsLeft;
  stopTimer();
  modeTabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.mode === mode));
  renderTimer();
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function finishTimer() {
  stopTimer();
  if (currentMode === "focus") {
    completedSessions += 1;
    renderSessions();
    setMode(completedSessions % 4 === 0 ? "long" : "short");
    return;
  }
  setMode("focus");
}

function tick() {
  secondsLeft -= 1;
  if (secondsLeft <= 0) {
    secondsLeft = 0;
    renderTimer();
    finishTimer();
    return;
  }
  renderTimer();
}

function toggleTimer() {
  if (timerId) {
    stopTimer();
  } else {
    timerId = setInterval(tick, 1000);
  }
  renderTimer();
}

function renderTasks() {
  taskList.innerHTML = "";
  taskCount.textContent = tasks.filter((task) => !task.completed).length;

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-row${task.completed ? " completed" : ""}`;
    item.innerHTML = `
      <button class="task-check" type="button" aria-label="切換完成狀態"></button>
      <span class="task-title"></span>
      <button class="task-delete" type="button" aria-label="刪除任務">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18 6 6 18"></path>
          <path d="m6 6 12 12"></path>
        </svg>
      </button>
    `;
    item.querySelector(".task-title").textContent = task.title;
    item.querySelector(".task-check").addEventListener("click", () => {
      task.completed = !task.completed;
      renderTasks();
    });
    item.querySelector(".task-delete").addEventListener("click", () => {
      tasks = tasks.filter((current) => current.id !== task.id);
      renderTasks();
    });
    taskList.append(item);
  });
}

toggleButton.addEventListener("click", toggleTimer);
resetButton.addEventListener("click", () => setMode(currentMode));
modeTabs.forEach((tab) => tab.addEventListener("click", () => setMode(tab.dataset.mode)));
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;
  tasks.unshift({ id: crypto.randomUUID(), title, completed: false });
  taskInput.value = "";
  renderTasks();
});

renderTimer();
renderSessions();
renderTasks();
