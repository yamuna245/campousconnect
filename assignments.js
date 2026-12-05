const form = document.getElementById("taskForm");
const input = document.getElementById("task");
const list = document.getElementById("tasks");
let tasks = JSON.parse(localStorage.getItem("campusTasks") || "[]");
function render() {
  list.replaceChildren();
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = task;
    const done = document.createElement("button");
    done.textContent = "Complete";
    done.onclick = () => {
      tasks.splice(index, 1);
      localStorage.setItem("campusTasks", JSON.stringify(tasks));
      render();
    };
    li.append(label, done);
    list.appendChild(li);
  });
}
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!input.value.trim()) return;
  tasks.push(input.value.trim());
  localStorage.setItem("campusTasks", JSON.stringify(tasks));
  form.reset();
  render();
});
render();
