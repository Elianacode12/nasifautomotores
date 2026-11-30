// =========================================
// CONTACTO - NASIF AUTOMOTORES
// =========================================

// WHATSAPP DE LA CONCESIONARIA
const WHATSAPP_CONTACTO = "5493827407679";


// =========================================
// MENU PARA CELULARES
// =========================================

const menuToggle = document.getElementById("menuToggle");
const navegacion = document.getElementById("navegacion");

if (menuToggle && navegacion) {

  menuToggle.addEventListener("click", function() {

    navegacion.classList.toggle("mostrar");

    const icono = menuToggle.querySelector("i");

    if (navegacion.classList.contains("mostrar")) {
      icono.classList.remove("fa-bars");
      icono.classList.add("fa-times");
    } else {
      icono.classList.remove("fa-times");
      icono.classList.add("fa-bars");
    }

  });

}


// =========================================
// FORMULARIO DE CONTACTO
// =========================================

const formularioContacto = document.getElementById("formContacto");

if (formularioContacto) {

  formularioContacto.addEventListener("submit", function(e) {

    e.preventDefault();

    const nombre = document.getElementById("nombreContacto").value.trim();
    const email = document.getElementById("emailContacto").value.trim();
    const telefono = document.getElementById("telefonoContacto").value.trim();
    const mensaje = document.getElementById("mensajeContacto").value.trim();

    if (!nombre || !email || !telefono || !mensaje) {
      alert("Por favor, completá todos los campos.");
      return;
    }

    const texto = `
Hola Nasif Automotores.

Quiero realizar una consulta desde su página web.

Nombre: ${nombre}

Email: ${email}

Teléfono: ${telefono}

Mensaje:
${mensaje}
`;

    const url = "https://wa.me/" + WHATSAPP_CONTACTO +
      "?text=" + encodeURIComponent(texto);

    window.open(url, "_blank");

  });

}