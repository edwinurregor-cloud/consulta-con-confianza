// ==========================================
// CONSULTA CON CONFIANZA
// FORMULARIO DE INICIO DE SESIÓN
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // Obtener elementos del formulario
    const formulario = document.getElementById("formLogin");
    const correo = document.getElementById("correo");
    const contrasena = document.getElementById("contrasena");
    const mensaje = document.getElementById("mensaje");

    // Comprobar que existan los elementos
    if (!formulario || !correo || !contrasena || !mensaje) {
        return;
    }

    // Detectar envío del formulario
    formulario.addEventListener("submit", function (event) {

        const correoIngresado = correo.value.trim();
        const claveIngresada = contrasena.value;

        // Validar campos vacíos
        if (correoIngresado === "" || claveIngresada === "") {

            

            mensaje.textContent = "Debes completar todos los campos.";
            mensaje.style.color = "red";

            return;
        }

        // Validar formato del correo
        if (!correo.checkValidity()) {

            event.preventDefault();

            mensaje.textContent = "Introduce un correo electrónico válido.";
            mensaje.style.color = "red";

            return;
        }

        // Permitir que el formulario se envíe a PHP
        mensaje.textContent = "Validando datos...";
        mensaje.style.color = "green";

    });

});