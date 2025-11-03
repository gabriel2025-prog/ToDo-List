let tareas = [
  { id: 1, descripcion: "Estudiar JavaScript", completado: false },
  { id: 2, descripcion: "Hacer ejercicio", completado: true },
  { id: 3, descripcion: "Lavar la loza", completado: false }
];

const listaTareas = document.getElementById("listaTareas");
const totalTareas = document.getElementById("totalTareas");
const tareasCompletadas = document.getElementById("tareasCompletadas");
const inputTarea = document.getElementById("nuevaTarea");
const agregarBtn = document.getElementById("agregarBtn");

function renderTareas() {
  listaTareas.innerHTML = "";
  tareas.forEach((tarea) => {
    const li = document.createElement("li");
    li.classList.add("tarea");
    if (tarea.completado) li.classList.add("completada");

    li.innerHTML = `
      <span class="descripcion">${tarea.descripcion}</span>
      <div>
        <input type="checkbox" ${tarea.completado ? "checked" : ""} onchange="toggleTarea(${tarea.id})">
        <button class="eliminar" onclick="eliminarTarea(${tarea.id})">🗑️</button>
      </div>
    `;
    listaTareas.appendChild(li);
  });
  actualizarResumen();
}

function agregarTarea() {
  const texto = inputTarea.value.trim();
  if (texto === "") return alert("Por favor escribe una tarea.");

  const nuevaTarea = {
    id: Date.now(),
    descripcion: texto,
    completado: false,
  };

  tareas.push(nuevaTarea);
  inputTarea.value = "";
  renderTareas();
}

function eliminarTarea(id) {
  tareas = tareas.filter((tarea) => tarea.id !== id);
  renderTareas();
}

function toggleTarea(id) {
  const tarea = tareas.find((t) => t.id === id);
  if (tarea) tarea.completado = !tarea.completado;
  renderTareas();
}

function actualizarResumen() {
  totalTareas.textContent = tareas.length;
  tareasCompletadas.textContent = tareas.filter((t) => t.completado).length;
}

agregarBtn.addEventListener("click", agregarTarea);
inputTarea.addEventListener("keypress", (e) => {
  if (e.key === "Enter") agregarTarea();
});

renderTareas();
