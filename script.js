const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

let tasks = [];
let filter = "all"

document.querySelectorAll(".filters button").forEach(btn =>{
    btn.addEventListener("click", () => { 
        filter = btn.dataset.filter;
        render()
    })
})

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = input.value.trim();

  if (!text) return;

  tasks.push({
    id: Date.now(),
    text,
    done: false,
  });

  input.value = "";
  tallenna()
  render();
});

function render() {
  list.innerHTML = "";

  let visibleTasks = tasks;

  if(filter === "active") {
    visibleTasks = tasks.filter(t => !t.done)
  }

  if(filter === "done") {
    visibleTasks = tasks.filter(t => t.done)
  }

  visibleTasks.forEach(task => {
    const charles = document.createElement("li")

    if (task.done) {
      charles.classList.add("done");
    }

    charles.innerHTML = `<p>${task.text}</p> <button data-id="${task.id}">✅</button>`
    list.appendChild(charles);
  });
}

list.addEventListener("click", function (e) {
  if (e.target.tagName !== "BUTTON") return;

  const id = Number(e.target.dataset.id);

  tasks = tasks.map(task =>
    task.id === id
      ? { ...task, done: !task.done }
      : task
  );
  tallenna();
  render();
});

function tallenna(){
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

function lataus(){
    const data = localStorage.getItem("tasks")
    if(data) tasks = JSON.parse(data)
}





lataus()
render()
