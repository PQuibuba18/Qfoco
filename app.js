// ====== FRASES MOTIVACIONAIS ======
const quotes = [
  "Disciplina vence motivação.",
  "Execute mesmo sem vontade.",
  "Foco hoje, liberdade amanhã.",
  "Quem age constrói o futuro.",
  "Consistência cria resultados."
];

document.getElementById("dailyQuote").innerText =
  quotes[new Date().getDate() % quotes.length];

// ====== STORAGE ======
const getData = key => JSON.parse(localStorage.getItem(key)) || [];
const setData = (key, data) => localStorage.setItem(key, JSON.stringify(data));

// ====== PROJETOS ======
function loadProjects() {
  const projects = getData("projects");
  const list = document.getElementById("projectList");
  const select = document.getElementById("taskProject");
  list.innerHTML = "";
  select.innerHTML = `<option value="">Sem projeto</option>`;

  projects.forEach((p, i) => {
    list.innerHTML += `
      <li>
        <span>${p}</span>
        <button onclick="removeProject(${i})">✖</button>
      </li>`;
    select.innerHTML += `<option value="${p}">${p}</option>`;
  });
}

function addProject() {
  const input = document.getElementById("projectInput");
  if (!input.value) return;
  const projects = getData("projects");
  projects.push(input.value);
  setData("projects", projects);
  input.value = "";
  loadProjects();
}

function removeProject(i) {
  const projects = getData("projects");
  projects.splice(i, 1);
  setData("projects", projects);
  loadProjects();
}

// ====== TAREFAS ======
function loadTasks() {
  const tasks = getData("tasks");
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((t, i) => {
    list.innerHTML += `
      <li>
        <span>${t.text} ${t.time ? "⏰"+t.time : ""}</span>
        <button onclick="removeTask(${i})">✔</button>
      </li>`;
  });
}

function addTask() {
  const text = document.getElementById("taskInput").value;
  const time = document.getElementById("taskTime").value;
  const project = document.getElementById("taskProject").value;
  if (!text) return;

  const tasks = getData("tasks");
  tasks.push({ text, time, project });
  setData("tasks", tasks);

  if (time) scheduleNotification(text, time);

  document.getElementById("taskInput").value = "";
  loadTasks();
}

function removeTask(i) {
  const tasks = getData("tasks");
  tasks.splice(i, 1);
  setData("tasks", tasks);
  loadTasks();
}

// ====== NOTIFICAÇÕES ======
if ("Notification" in window) {
  Notification.requestPermission();
}

function scheduleNotification(text, time) {
  const [h, m] = time.split(":");
  const now = new Date();
  const target = new Date();
  target.setHours(h, m, 0);

  const delay = target - now;
  if (delay > 0) {
    setTimeout(() => {
      new Notification("QFoco", { body: `Hora da tarefa: ${text}` });
    }, delay);
  }
}

// ====== POMODORO ======
let pomoTime = 25 * 60;
let pomoInterval;

function updatePomo() {
  const min = String(Math.floor(pomoTime / 60)).padStart(2, "0");
  const sec = String(pomoTime % 60).padStart(2, "0");
  document.getElementById("pomodoroDisplay").innerText = `${min}:${sec}`;
}

function startPomodoro() {
  if (pomoInterval) return;
  pomoInterval = setInterval(() => {
    pomoTime--;
    updatePomo();
    if (pomoTime <= 0) {
      clearInterval(pomoInterval);
      pomoInterval = null;
      new Notification("QFoco", { body: "Pomodoro finalizado!" });
    }
  }, 1000);
}

function pausePomodoro() {
  clearInterval(pomoInterval);
  pomoInterval = null;
}

function resetPomodoro() {
  pausePomodoro();
  pomoTime = 25 * 60;
  updatePomo();
}

// ====== CRONÔMETRO ======
let swTime = 0;
let swInterval;

function updateStopwatch() {
  const h = String(Math.floor(swTime / 3600)).padStart(2, "0");
  const m = String(Math.floor(swTime % 3600 / 60)).padStart(2, "0");
  const s = String(swTime % 60).padStart(2, "0");
  document.getElementById("stopwatchDisplay").innerText = `${h}:${m}:${s}`;
}

function startStopwatch() {
  if (swInterval) return;
  swInterval = setInterval(() => {
    swTime++;
    updateStopwatch();
    if (swTime === 3600) {
      new Notification("QFoco", { body: "1 hora focada concluída!" });
    }
  }, 1000);
}

function pauseStopwatch() {
  clearInterval(swInterval);
  swInterval = null;
}

function resetStopwatch() {
  pauseStopwatch();
  swTime = 0;
  updateStopwatch();
}

// ====== INIT ======
loadProjects();
loadTasks();
updatePomo();
updateStopwatch();
