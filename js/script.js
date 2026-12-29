
/* RELOJ Y FECHA AUTOMATICA */

function actualizarReloj() {

    const ahora = new Date();

    const opciones = {
        timeZone: "America/Santo_Domingo",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    const fecha = ahora.toLocaleDateString("es-DO", opciones);

    const hora = ahora.toLocaleTimeString("es-DO", {
        timeZone: "America/Santo_Domingo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    document.getElementById("fecha").textContent = fecha;

    document.getElementById("hora").textContent = hora;
}

actualizarReloj();

setInterval(actualizarReloj, 1000);


/* MODO OSCURO Y CLARO */

const temaBtn = document.getElementById("temaBtn");

temaBtn.addEventListener("click", function() {

    document.body.classList.toggle("oscuro");

    if (document.body.classList.contains("oscuro")) {

        temaBtn.textContent = "Modo claro";

    } else {

        temaBtn.textContent = "Modo oscuro";

    }

});


/* SALUDO DE BIENVENIDA */

function saludar() {

    alert("¡Hola! Gracias por visitar mi portafolio. Soy Davis Rojas.");

}


/* FORMULARIO DE CONTACTO */

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;

    document.getElementById("respuesta").textContent =
        "¡Gracias por tu mensaje, " + nombre + "!";

    formulario.reset();

});
