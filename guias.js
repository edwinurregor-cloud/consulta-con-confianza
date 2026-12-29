"use strict";

/* =====================================
   GUÍAS TECNOLÓGICAS
   CONSULTA CON CONFIANZA
===================================== */

/* CONTENIDO DE LAS LECCIONES */

const lecciones = [

    {
        titulo: "📱 Aprender a usar el móvil",
        pasos: [
            {
                titulo: "Conoce tu teléfono",
                descripcion:
                    "Observa tu teléfono e identifica en la pantalla el botón de encendido y los botones laterales para subir y bajar el volumen.",
                icono: "📱",
                imagen: "imagenes/identifica_tu_telefono.png"
            },
            {
                titulo: "Encender el teléfono",
                descripcion:
                    "Mantén presionado el botón de encendido durante unos segundos. Espera hasta que aparezca la imagen de inicio.",
                icono: "🔘",
                imagen: "imagenes/encender_telefono.png"
            },
            {
                titulo: "Desbloquear la pantalla",
                descripcion:
                    "Desliza el dedo sobre la pantalla. Si tu teléfono solicita un PIN, contraseña o huella, utiliza el método que tengas configurado.",
                icono: "🔓",
                imagen: "imagenes/desbloquear.png"
            },
            {
                titulo: "Abrir una aplicación",
                descripcion:
                    "Busca el dibujo de una aplicación en la pantalla. Tócalo una sola vez para abrirla.",
                icono: "📲",
                imagen: "imagenes/aplicaciones.png"
            },
            {
                titulo: "Realizar una llamada",
                descripcion:
                    "Abre la aplicación Teléfono. Busca un contacto o escribe un número. Después, presiona el botón de llamar.",
                icono: "📞",
                imagen: "imagenes/llamadas.png"
            }
        ]
    },

    {
        titulo: "💬 Aprender a usar WhatsApp",
        pasos: [
            {
                titulo: "Abrir WhatsApp",
                descripcion:
                    "Busca el icono verde de WhatsApp en tu teléfono y tócalo para abrir la aplicación.",
                icono: "💬",
                imagen: ""
            },
            {
                titulo: "Buscar un contacto",
                descripcion:
                    "En la sección de chats, utiliza la búsqueda o el botón de nuevo chat para encontrar a la persona con quien deseas conversar.",
                icono: "👤",
                imagen: ""
            },
            {
                titulo: "Enviar un mensaje",
                descripcion:
                    "Abre la conversación. Toca el espacio para escribir, redacta tu mensaje y presiona el botón de enviar.",
                icono: "✉️",
                imagen: ""
            },
            {
                titulo: "Enviar una nota de voz",
                descripcion:
                    "Abre una conversación. Mantén presionado el icono del micrófono mientras hablas y suéltalo para enviar el audio.",
                icono: "🎤",
                imagen: ""
            },
            {
                titulo: "Realizar una videollamada",
                descripcion:
                    "Abre la conversación de un contacto. Presiona el icono de cámara de video y espera a que la persona responda.",
                icono: "📹",
                imagen: ""
            }
        ]
    },

    {
        titulo: "📧 Aprender a crear un correo",
        pasos: [
            {
                titulo: "Abrir el servicio de correo",
                descripcion:
                    "Abre el navegador de Internet y visita la página oficial del servicio de correo que deseas utilizar, por ejemplo Gmail u Outlook.",
                icono: "🌐",
                imagen: ""
            },
            {
                titulo: "Crear una cuenta",
                descripcion:
                    "Busca la opción Crear cuenta o Registrarse. Sigue las instrucciones que aparecen en pantalla.",
                icono: "📝",
                imagen: ""
            },
            {
                titulo: "Ingresar tus datos",
                descripcion:
                    "Completa los datos solicitados. Elige una dirección de correo disponible y revisa que la información sea correcta.",
                icono: "👤",
                imagen: ""
            },
            {
                titulo: "Crear una contraseña segura",
                descripcion:
                    "Crea una contraseña larga, difícil de adivinar y diferente de las que utilizas en otras cuentas. No la compartas con nadie.",
                icono: "🔐",
                imagen: ""
            },
            {
                titulo: "Enviar tu primer correo",
                descripcion:
                    "Cuando tu cuenta esté lista, selecciona Redactar o Nuevo mensaje. Escribe el destinatario, el asunto y el mensaje. Revisa todo antes de enviarlo.",
                icono: "📨",
                imagen: ""
            }
        ]
    },

    {
        titulo: "🌐 Aprender a navegar por Internet",
        pasos: [
            {
                titulo: "Conectarse a Internet",
                descripcion:
                    "Comprueba que tu dispositivo esté conectado a una red Wi-Fi de confianza o que tenga datos móviles disponibles.",
                icono: "📶",
                imagen: ""
            },
            {
                titulo: "Abrir un navegador",
                descripcion:
                    "Busca una aplicación para navegar por Internet, como Chrome, Edge o Safari, y ábrela.",
                icono: "🌐",
                imagen: ""
            },
            {
                titulo: "Buscar información",
                descripcion:
                    "Toca la barra de búsqueda. Escribe lo que deseas consultar y presiona Buscar o la tecla Intro.",
                icono: "🔎",
                imagen: ""
            },
            {
                titulo: "Visitar una página",
                descripcion:
                    "Selecciona un resultado de búsqueda. Lee la información con calma y comprueba que la página sea confiable.",
                icono: "🖥️",
                imagen: ""
            },
            {
                titulo: "Navegar de forma segura",
                descripcion:
                    "Evita los anuncios sospechosos, las descargas desconocidas y las páginas que solicitan información personal sin una razón clara.",
                icono: "🛡️",
                imagen: ""
            }
        ]
    },

    {
        titulo: "🔐 Aprender seguridad digital",
        pasos: [
            {
                titulo: "Proteger tus contraseñas",
                descripcion:
                    "Utiliza contraseñas diferentes para cada cuenta. Evita usar fechas de nacimiento, nombres o números fáciles de adivinar.",
                icono: "🔑",
                imagen: ""
            },
            {
                titulo: "Reconocer mensajes sospechosos",
                descripcion:
                    "Desconfía de los mensajes que anuncian premios inesperados, amenazas o solicitudes urgentes de dinero.",
                icono: "⚠️",
                imagen: ""
            },
            {
                titulo: "Evitar enlaces peligrosos",
                descripcion:
                    "No abras enlaces desconocidos. Si recibes un mensaje de una entidad bancaria, consulta directamente sus canales oficiales.",
                icono: "🚫",
                imagen: ""
            },
            {
                titulo: "Proteger tus datos personales",
                descripcion:
                    "Nunca compartas tus contraseñas, códigos de verificación ni información bancaria por mensajes o llamadas inesperadas.",
                icono: "🛡️",
                imagen: ""
            },
            {
                titulo: "Mantener actualizado el dispositivo",
                descripcion:
                    "Instala las actualizaciones oficiales de tu teléfono y de sus aplicaciones. Estas ayudan a corregir problemas de seguridad.",
                icono: "✅",
                imagen: ""
            }
        ]
    }

];

/* VARIABLES */

let leccionActual = 0;
let pasoActual = 0;
let lecturaActual = null;
let identificadorLectura = 0;

const listadoGuias = document.getElementById("listadoGuias");
const panelLeccion = document.getElementById("leccion");

const tituloLeccion = document.getElementById("tituloLeccion");
const tituloPaso = document.getElementById("tituloPaso");
const descripcionPaso = document.getElementById("descripcionPaso");

const progreso = document.getElementById("progreso");
const avanceProgreso = document.getElementById("avanceProgreso");

const imagenPaso = document.getElementById("imagenPaso");
const iconoPaso = document.getElementById("iconoPaso");

const estadoVoz = document.getElementById("estadoVoz");

const botonAnterior = document.getElementById("anterior");
const botonSiguiente = document.getElementById("siguiente");
const botonVolver = document.getElementById("volverGuias");

const botonEscuchar = document.getElementById("escuchar");
const botonPausar = document.getElementById("pausar");
const botonContinuar = document.getElementById("continuar");
const botonDetener = document.getElementById("detener");

/* ABRIR LECCIÓN */

function abrirLeccion(indice) {

    if (!lecciones[indice]) {
        return;
    }

    detenerVoz();

    leccionActual = indice;
    pasoActual = 0;

    listadoGuias.hidden = true;
    panelLeccion.hidden = false;

    mostrarPaso();

    panelLeccion.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

/* MOSTRAR PASO */

function mostrarPaso() {

    detenerVoz();

    const leccion = lecciones[leccionActual];
    const paso = leccion.pasos[pasoActual];

    tituloLeccion.textContent = leccion.titulo;
    tituloPaso.textContent = paso.titulo;
    descripcionPaso.textContent = paso.descripcion;

    progreso.textContent =
        `Paso ${pasoActual + 1} de ${leccion.pasos.length}`;

    const porcentaje =
        ((pasoActual + 1) / leccion.pasos.length) * 100;

    avanceProgreso.style.width = `${porcentaje}%`;

    /* IMAGEN O ICONO */

    if (paso.imagen) {

        imagenPaso.src = paso.imagen;
        imagenPaso.alt = paso.titulo;

        imagenPaso.hidden = false;
        iconoPaso.hidden = true;

    } else {

        imagenPaso.hidden = true;
        imagenPaso.removeAttribute("src");

        iconoPaso.hidden = false;
        iconoPaso.textContent = paso.icono;
    }

    /* BOTONES */

    botonAnterior.disabled = pasoActual === 0;

    const esUltimoPaso =
        pasoActual === leccion.pasos.length - 1;

    botonSiguiente.textContent = esUltimoPaso ? "✅" : "➡️";
    botonSiguiente.setAttribute(
        "aria-label",
        esUltimoPaso ? "Finalizar guía" : "Paso siguiente"
    );
    botonSiguiente.title =
        esUltimoPaso ? "Finalizar guía" : "Paso siguiente";

    estadoVoz.textContent = "";
}

/* SIGUIENTE PASO */

function siguientePaso() {

    const leccion = lecciones[leccionActual];

    if (pasoActual < leccion.pasos.length - 1) {

        pasoActual++;
        mostrarPaso();

    } else {

        detenerVoz();

        alert(
            "¡Felicitaciones! Has completado esta guía tecnológica."
        );

        volverGuias();
    }
}

/* PASO ANTERIOR */

function anteriorPaso() {

    if (pasoActual > 0) {

        pasoActual--;
        mostrarPaso();
    }
}

/* VOLVER AL LISTADO */

function volverGuias() {

    detenerVoz();

    panelLeccion.hidden = true;
    listadoGuias.hidden = false;

    listadoGuias.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

/* =====================================
   LECTURA POR VOZ
===================================== */

const vozDisponible =
    "speechSynthesis" in window &&
    "SpeechSynthesisUtterance" in window;

/* DETENER VOZ */

function detenerVoz() {

    identificadorLectura++;

    if (vozDisponible) {
        window.speechSynthesis.cancel();
    }

    lecturaActual = null;
    estadoVoz.textContent = "Lectura detenida.";
}

/* ESCUCHAR */

function escucharInstrucciones() {

    if (!vozDisponible) {

        estadoVoz.textContent =
            "Tu navegador no permite reproducir instrucciones por voz.";

        return;
    }

    detenerVoz();

    const paso = lecciones[leccionActual].pasos[pasoActual];

    const texto =
        `${paso.titulo}. ${paso.descripcion}`;

    const lectura = new SpeechSynthesisUtterance(texto);

    lectura.lang = "es-ES";
    lectura.rate = 0.85;
    lectura.pitch = 1;
    lectura.volume = 1;

    const voces = window.speechSynthesis.getVoices();

    const vozEspanol = voces.find(voz =>
        voz.lang.toLowerCase().startsWith("es")
    );

    if (vozEspanol) {
        lectura.voice = vozEspanol;
        lectura.lang = vozEspanol.lang;
    }

    const id = ++identificadorLectura;

    lecturaActual = lectura;

    lectura.onstart = function () {

        if (id === identificadorLectura) {
            estadoVoz.textContent = "🔊 Leyendo instrucciones...";
        }
    };

    lectura.onend = function () {

        if (id === identificadorLectura) {
            estadoVoz.textContent = "✅ Lectura finalizada.";
            lecturaActual = null;
        }
    };

    lectura.onerror = function (evento) {

        if (id !== identificadorLectura) {
            return;
        }

        if (evento.error !== "canceled" &&
            evento.error !== "interrupted") {

            estadoVoz.textContent =
                "No fue posible reproducir la lectura.";
        }

        lecturaActual = null;
    };

    window.speechSynthesis.speak(lectura);
}

/* PAUSAR */

function pausarVoz() {

    if (!vozDisponible) {
        return;
    }

    if (window.speechSynthesis.speaking &&
        !window.speechSynthesis.paused) {

        window.speechSynthesis.pause();

        estadoVoz.textContent = "⏸️ Lectura pausada.";
    }
}

/* CONTINUAR */

function continuarVoz() {

    if (!vozDisponible) {
        return;
    }

    if (window.speechSynthesis.paused) {

        window.speechSynthesis.resume();

        estadoVoz.textContent = "▶️ Continuando lectura.";
    }
}

/* EVENTOS */

botonAnterior.addEventListener("click", anteriorPaso);

botonSiguiente.addEventListener("click", siguientePaso);

botonVolver.addEventListener("click", volverGuias);

botonEscuchar.addEventListener(
    "click",
    escucharInstrucciones
);

botonPausar.addEventListener("click", pausarVoz);

botonContinuar.addEventListener("click", continuarVoz);

botonDetener.addEventListener("click", detenerVoz);

/* DETENER LECTURA AL SALIR */

window.addEventListener("pagehide", function () {

    if (vozDisponible) {
        window.speechSynthesis.cancel();
    }
});

/* DESACTIVAR VOZ SI NO ESTÁ DISPONIBLE */

if (!vozDisponible) {

    botonEscuchar.disabled = true;
    botonPausar.disabled = true;
    botonContinuar.disabled = true;
    botonDetener.disabled = true;

    estadoVoz.textContent =
        "La lectura por voz no está disponible en este navegador.";
}