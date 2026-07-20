const btnAgregar = document.getElementById("btnAgregar");
const btnLimpiar = document.getElementById("btnLimpiar");
const btnVerJSON = document.getElementById("btnVerJSON");
const btnBuscar = document.getElementById("btnBuscar");
const btnLimpiarBusqueda = document.getElementById("btnLimpiarBusqueda");
const btnFiltrar = document.getElementById("btnFiltrar");
const cuerpoTabla = document.getElementById("cuerpoTabla");

btnAgregar.addEventListener("click", agregarEstudiante);
btnLimpiar.addEventListener("click", limpiarTabla);
btnVerJSON.addEventListener("click", verJSONGeneral);
btnBuscar.addEventListener("click", buscarEstudiantes);
btnLimpiarBusqueda.addEventListener("click", limpiarBusqueda);
btnFiltrar.addEventListener("click", filtrarPorCarrera);

cuerpoTabla.addEventListener("click", manejarClickTabla);

// Actividad 1 - Arreglo global de estudiantes
let estudiantesRegistrados = [];
let contador = 0;

let idEstudiante = null;

function agregarEstudiante() {
  const estudiante = obtenerDatosFormulario();

  if (!validarEstudiante(estudiante)) {
    mostrarToast("Debe completar todos los campos.", "warning");
    return;
  }

  if (idEstudiante === null) {
    contador++;
    estudiante.id = contador;
    estudiantesRegistrados.push(estudiante);
    mostrarToast("Estudiante agregado correctamente.", "success");
  } else {
    actualizarEstudiante(idEstudiante, estudiante);
    mostrarToast("Estudiante editado correctamente.", "info");
    salirModoEdicion();
  }

  mostrarTabla(estudiantesRegistrados);
  actualizarTotal(); 
  actualizarFiltroCarrera();
  limpiarFormulario();
}

function obtenerDatosFormulario() {
  const nombre = document.getElementById("nombre").value.trim();
  const carrera = document.getElementById("carrera").value;
  const semestre = document.getElementById("semestre").value;

  return { nombre, carrera, semestre };
}

function validarEstudiante(estudiante) {
  if (estudiante.nombre !== "" && estudiante.carrera !== "" && estudiante.semestre !== "") {
    return true;
  }
  return false;
}

function buscarEstudiantePorId(id) {
  for (const estudiante of estudiantesRegistrados) {
    if (estudiante.id === id) {
      return estudiante;
    }
  }
  return null;
}

// Actividad 12 - Actualizar estudiante existente
function actualizarEstudiante(id, datosNuevos) {
  const estudiante = buscarEstudiantePorId(id);
  if (estudiante === null) {
    return;
  }

  estudiante.nombre = datosNuevos.nombre;
  estudiante.carrera = datosNuevos.carrera;
  estudiante.semestre = datosNuevos.semestre;
}

// Actividades 10 - Cargar datos para editar
function editarEstudiante(id) {
  const estudiante = buscarEstudiantePorId(id);
  if (estudiante === null) {
    return;
  }

  document.getElementById("nombre").value = estudiante.nombre;
  document.getElementById("carrera").value = estudiante.carrera;
  document.getElementById("semestre").value = estudiante.semestre;

  idEstudiante = id;
  btnAgregar.textContent = "Guardar cambios";
  mostrarToast("Editando estudiante. Modifique los datos y guarde los cambios.", "info");
}

// Actividad 11 - Salir del modo edición
function salirModoEdicion() {
  idEstudiante = null;
  btnAgregar.textContent = "Agregar estudiante";
}

// Actividades 13 - Eliminar estudiante con confirmación
function eliminarEstudiante(id) {
  const estudiante = buscarEstudiantePorId(id);
  if (estudiante === null) {
    return;
  }

  // Actividad 14 - Confirmación antes de eliminar
  const confirmar = window.confirm("¿Está seguro de eliminar a " + estudiante.nombre + "?");
  if (!confirmar) {
    mostrarToast("Eliminación cancelada.", "info");
    return;
  }

  // Actividad 13 - Filtrar para eliminar usando for...of
  const nuevaLista = [];
  for (const est of estudiantesRegistrados) {
    if (est.id !== id) {
      nuevaLista.push(est);
    }
  }
  estudiantesRegistrados = nuevaLista;

  if (idEstudiante === id) {
    salirModoEdicion();
    limpiarFormulario();
  }

  mostrarTabla(estudiantesRegistrados);
  actualizarTotal();
  actualizarFiltroCarrera();
  mostrarToast("Estudiante " + estudiante.nombre + " eliminado correctamente.", "success");
}

// Actividad 3 - Mostrar tabla con lista de estudiantes
function mostrarTabla(lista) {
  cuerpoTabla.innerHTML = "";
  let numero = 1;
  for (const estudiante of lista) {
    agregarFilaTabla(estudiante, numero);
    numero++;
  }
}

// Actividad 4 - Crear fila con botones JSON, Editar, Eliminar
function agregarFilaTabla(estudiante, numero) {
  const fila = document.createElement("tr");
  const columnaNumero = document.createElement("td");
  columnaNumero.textContent = numero;
  const columnaNombre = document.createElement("td");
  columnaNombre.textContent = estudiante.nombre;
  const columnaCarrera = document.createElement("td");
  columnaCarrera.textContent = estudiante.carrera;
  const columnaSemestre = document.createElement("td");
  columnaSemestre.textContent = estudiante.semestre;
  const columnaAcciones = document.createElement("td");
  columnaAcciones.innerHTML =
    '<button type="button" class="btn btn-sm btn-dark me-1 btn-ver" data-id="' + estudiante.id + '">JSON</button>' +
    '<button type="button" class="btn btn-sm btn-warning me-1 btn-editar" data-id="' + estudiante.id + '">Editar</button>' +
    '<button type="button" class="btn btn-sm btn-danger btn-eliminar" data-id="' + estudiante.id + '">Eliminar</button>';

  fila.appendChild(columnaNumero);
  fila.appendChild(columnaNombre);
  fila.appendChild(columnaCarrera);
  fila.appendChild(columnaSemestre);
  fila.appendChild(columnaAcciones);

  cuerpoTabla.appendChild(fila);
}

// Actividad 4 - Manejar clicks en botones de la tabla
function manejarClickTabla(evento) {
  const boton = evento.target;
  const id = Number(boton.dataset.id);

  if (boton.classList.contains("btn-ver")) {
    verJSONEstudiante(id);
  } else if (boton.classList.contains("btn-editar")) {
    editarEstudiante(id);
  } else if (boton.classList.contains("btn-eliminar")) {
    eliminarEstudiante(id); 
  }
}

// Actividad 15 - Actualizar contador de estudiantes
function actualizarTotal() {
  document.getElementById("totalEstudiantes").textContent = estudiantesRegistrados.length;
}

// Actividad 5 - Ver JSON de un estudiante
function verJSONEstudiante(id) {
  const estudiante = buscarEstudiantePorId(id);
  if (estudiante === null) {
    return;
  }
  mostrarModalJSON(JSON.stringify(estudiante, null, 2));
}

// Actividades 8, 9 - Ver JSON de todos los estudiantes
function verJSONGeneral() {
  if (estudiantesRegistrados.length === 0) {
    mostrarModalJSON("No existen estudiantes registrados.");
  } else {
    mostrarModalJSON(JSON.stringify(estudiantesRegistrados, null, 2));
  }
}

// Actividades 6, 7 - Mostrar modal con JSON
function mostrarModalJSON(texto) {
  const contenidoJSON = document.getElementById("contenidoJSON");
  contenidoJSON.textContent = texto;

  const modal = new bootstrap.Modal(document.getElementById("modalJSON"));
  modal.show();
}

// Actividad 18 - Buscar estudiantes por texto
function buscarEstudiantes() {
  const texto = document.getElementById("buscador").value.trim().toLowerCase();

  if (texto === "") {
    mostrarTabla(estudiantesRegistrados);
    return;
  }

  const resultados = [];
  for (const estudiante of estudiantesRegistrados) {
    const coincide = (
      estudiante.nombre.toLowerCase().includes(texto) ||
      estudiante.carrera.toLowerCase().includes(texto) ||
      String(estudiante.semestre).includes(texto)
    );

    if (coincide) {
      resultados.push(estudiante);
    }
  }

  mostrarTabla(resultados);
  if (resultados.length === 0) {
    mostrarToast("No se encontraron estudiantes que coincidan con la búsqueda.", "warning");
  }
}

// Actividad 18 - Limpiar búsqueda
function limpiarBusqueda() {
  document.getElementById("buscador").value = "";
  mostrarTabla(estudiantesRegistrados);
}

// Actividad 19 - Actualizar filtro de carreras
function actualizarFiltroCarrera() {
  const filtroCarrera = document.getElementById("filtroCarrera");
  const carreraSeleccionada = filtroCarrera.value;
  const carreras = [];

  for (const estudiante of estudiantesRegistrados) {
    const carrera = estudiante.carrera;
    if (!carreras.includes(carrera)) {
      carreras.push(carrera);
    }
  }

  filtroCarrera.innerHTML = '<option value="Todas">Todas</option>';
  for (const carrera of carreras) {
    const opcion = document.createElement("option");
    opcion.value = carrera;
    opcion.textContent = carrera;
    filtroCarrera.appendChild(opcion);
  }

  if (carreras.includes(carreraSeleccionada)) {
    filtroCarrera.value = carreraSeleccionada;
  }
}

// Actividad 19 - Filtrar estudiantes por carrera
function filtrarPorCarrera() {
  const carreraSeleccionada = document.getElementById("filtroCarrera").value;

  if (carreraSeleccionada === "Todas") {
    mostrarTabla(estudiantesRegistrados);
    return;
  }

  const resultados = [];
  for (const estudiante of estudiantesRegistrados) {
    if (estudiante.carrera === carreraSeleccionada) {
      resultados.push(estudiante);
    }
  }

  mostrarTabla(resultados);
}

function limpiarFormulario() {
  document.getElementById("nombre").value = "";
  document.getElementById("carrera").value = "";
  document.getElementById("semestre").value = "";
}

// Actividad 16 - Limpiar toda la tabla
function limpiarTabla() {
  estudiantesRegistrados = [];
  contador = 0;
  salirModoEdicion();
  limpiarFormulario();
  document.getElementById("buscador").value = "";

  mostrarTabla(estudiantesRegistrados);
  actualizarTotal();
  actualizarFiltroCarrera();
  mostrarToast("Tabla limpiada correctamente.", "secondary");
}

// Actividad 17 - Mostrar mensajes al usuario con Toastify
function mostrarToast(texto, tipo) {
  const colores = {
    success: "#198754",    
    warning: "#ffc107",    
    info: "#0dcaf0",      
    secondary: "#6c757d",  
    danger: "#dc3545"      
  };

  Toastify({
    text: texto,
    duration: 3000,
    close: true,
    gravity: "top",
    position: "right",
    stopOnFocus: true,
    style: {
      background: colores[tipo] || colores.info
    }
  }).showToast();
}