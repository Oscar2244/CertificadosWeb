// Selección de elementos del DOM
const inputNombre = document.getElementById("inputNombre");
const inputCurso = document.getElementById("inputCurso");
const inputFecha = document.getElementById("inputFecha");

const displayNombre = document.getElementById("displayNombre");
const displayCurso = document.getElementById("displayCurso");
const displayFecha = document.getElementById("displayFecha");

// Listener para actualización en tiempo real del Nombre
inputNombre.addEventListener("input", () => {
    const valor = inputNombre.value;
    displayNombre.innerText = valor.trim() !== "" ? valor : "Nombre del Alumno";
});

// Listener para el Curso
inputCurso.addEventListener("input", () => {
    const valor = inputCurso.value;
    displayCurso.innerText = valor.trim() !== "" ? valor : "Nombre del Curso";
});

// Listener para formatear la Fecha de manera elegante
inputFecha.addEventListener("change", () => {
    if (inputFecha.value) {
        const fechaObj = new Date(inputFecha.value);
        
        // Ajuste de zona horaria manual para evitar desfase de días
        fechaObj.setMinutes(fechaObj.getMinutes() + fechaObj.getTimezoneOffset());

        const opciones = { day: 'numeric', month: 'long', year: 'numeric' };
        const fechaFormateada = fechaObj.toLocaleDateString('es-ES', opciones);
        
        displayFecha.innerText = fechaFormateada;
    } else {
        displayFecha.innerText = "__ de ________ de 202X";
    }
});