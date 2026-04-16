// Obtener elementos del DOM (MODERNO)
const input = document.querySelector("#taskInput");
const button = document.querySelector("#addBtn");
const list = document.querySelector("#taskList");
const counter = document.querySelector("#counter");

// Contador de tareas pendientes
let pendingTasks = 0;

// Evento para agregar tarea
button.addEventListener("click", addTask);

// También agregar con ENTER
input.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const taskText = input.value.trim();

  // Validación: evitar vacío o espacios
  if (taskText === "") {
    alert("No puedes agregar una tarea vacía");
    return;
  }

  // Crear elementos
  const li = document.createElement("li");
  const span = document.createElement("span");

  // Botón completar (✔ verde)
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.classList.add("complete-btn");

  // Botón eliminar (rojo)
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Eliminar tarea";
  deleteBtn.classList.add("delete-btn");

  // Texto de la tarea
  span.textContent = taskText;

  // Insertar elementos (API moderna)
  li.append(span);
  li.append(completeBtn);
  li.append(deleteBtn);
  list.append(li);

  // Aumentar contador
  pendingTasks++;
  updateCounter();

  // Limpiar input
  input.value = "";

  // Marcar como completada
  completeBtn.addEventListener("click", function() {
    span.classList.toggle("completed");

    if (span.classList.contains("completed")) {
      pendingTasks--;
    } else {
      pendingTasks++;
    }

    updateCounter();
  });

  // Eliminar tarea (API moderna)
  deleteBtn.addEventListener("click", function() {
    if (!span.classList.contains("completed")) {
      pendingTasks--;
    }

    li.remove();
    updateCounter();
  });
}

// Actualizar contador
function updateCounter() {
  counter.textContent = pendingTasks;
}