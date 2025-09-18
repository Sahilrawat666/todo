const key = "simple_todos_v1";
let todos = [];
let filter = "all";

const input = document.getElementById("new-todo");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todos");
const clearBtn = document.getElementById("clear-completed");
const countEl = document.getElementById("count");
const filters = document.querySelectorAll(".filter");

function save() {
  localStorage.setItem(key, JSON.stringify(todos));
}
function load() {
  const raw = localStorage.getItem(key);
  todos = raw ? JSON.parse(raw) : [];
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function addTodo(text) {
  text = text.trim();
  if (!text) return;
  todos.unshift({ id: uid(), text, done: false });
  save();
  render();
}

function toggleDone(id) {
  const t = todos.find((x) => x.id === id);
  if (!t) return;
  t.done = !t.done;
  save();
  render();
}

function removeTodo(id) {
  todos = todos.filter((x) => x.id !== id);
  save();
  render();
}

function clearCompleted() {
  todos = todos.filter((x) => !x.done);
  save();
  render();
}

function render() {
  let shown = todos;
  if (filter === "active") shown = todos.filter((t) => !t.done);
  if (filter === "completed") shown = todos.filter((t) => t.done);

  list.innerHTML = "";
  shown.forEach((t) => {
    const li = document.createElement("li");
    li.className = "todo" + (t.done ? " completed" : "");
    li.innerHTML = `
      <div class="label">
        <input type="checkbox" ${t.done ? "checked" : ""} />
        <span class="text">${t.text}</span>
      </div>
      <div class="actions">
        <button class="btn btn-ghost">Delete</button>
      </div>
    `;

    li.querySelector("input").addEventListener("change", () =>
      toggleDone(t.id)
    );
    li.querySelector("button").addEventListener("click", () =>
      removeTodo(t.id)
    );
    list.appendChild(li);
  });

  const remaining = todos.filter((t) => !t.done).length;
  countEl.textContent = `${remaining} item${remaining !== 1 ? "s" : ""}`;
}

addBtn.addEventListener("click", () => {
  addTodo(input.value);
  input.value = "";
});
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTodo(input.value);
    input.value = "";
  }
  if (e.key === "Escape") input.value = "";
});
clearBtn.addEventListener("click", () => clearCompleted());

filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    filter = btn.dataset.filter;
    render();
  })
);

load();
render();
