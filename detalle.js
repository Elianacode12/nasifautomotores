// =====================================
// DETALLE DEL VEHÍCULO
// =====================================

// OBTENER ID DE LA URL

const parametros = new URLSearchParams(window.location.search);
const idVehiculo = Number(parametros.get("id"));

// BUSCAR VEHÍCULO

const vehiculo = vehiculos.find(v => v.id === idVehiculo);

if (!vehiculo) {

  document.querySelector(".detalle-container").innerHTML =
    "<h2>Vehículo no encontrado</h2><a href='index.html#vehiculos'>Volver al catálogo</a>";

} else {

  // FOTOGRAFÍAS

  const fotos = vehiculo.imagenes?.length
    ? vehiculo.imagenes
    : [vehiculo.imagen];

  let fotoActual = 0;

  const imagenPrincipal = document.getElementById("imagenPrincipal");
  const miniaturas = document.getElementById("miniaturas");
  const contador = document.getElementById("contadorImagenes");

  // MOSTRAR FOTOGRAFÍA

  function mostrarImagen(indice) {

    fotoActual = (indice + fotos.length) % fotos.length;

    imagenPrincipal.src = fotos[fotoActual];

    contador.textContent =
      `${fotoActual + 1} / ${fotos.length}`;

    miniaturas.querySelectorAll("img").forEach((img, i) => {
      img.classList.toggle("activa", i === fotoActual);
    });

  }

  // CREAR MINIATURAS

  fotos.forEach((foto, indice) => {

    const img = document.createElement("img");

    img.src = foto;
    img.alt = vehiculo.marca + " " + vehiculo.modelo;

    img.addEventListener("click", () => {
      mostrarImagen(indice);
    });

    miniaturas.appendChild(img);

  });

  // FLECHAS

  document.getElementById("anterior").addEventListener("click", () => {
    mostrarImagen(fotoActual - 1);
  });

  document.getElementById("siguiente").addEventListener("click", () => {
    mostrarImagen(fotoActual + 1);
  });

  // DESCRIPCIÓN

  document.getElementById("descripcionVehiculo").textContent =
    vehiculo.descripcion || "Consultar información del vehículo.";

  // TÍTULO DE PÁGINA

  document.title = `${vehiculo.marca} ${vehiculo.modelo} | Nasif Automotores`;

  // =====================================
// CONSULTAR FINANCIACIÓN
// =====================================

const WHATSAPP = "5493827407679";

const botonFinanciacion = document.getElementById("botonFinanciacion");
const modalFinanciacion = document.getElementById("modalFinanciacion");
const cerrarFinanciacion = document.getElementById("cerrarFinanciacion");
const resumenFinanciacion = document.getElementById("resumenFinanciacion");
const nombreConsulta = document.getElementById("nombreConsulta");
const enviarFinanciacion = document.getElementById("enviarFinanciacion");

let entregaUsado = "";

// Mostrar datos del vehículo
resumenFinanciacion.textContent =
  ` ${vehiculo.marca} ${vehiculo.modelo} ${vehiculo.anio} · ${vehiculo.precio}. Te respondemos por WhatsApp.`;

// Abrir ventana
botonFinanciacion.addEventListener("click", () => {
  modalFinanciacion.classList.add("activa");
});

// Cerrar ventana
cerrarFinanciacion.addEventListener("click", () => {
  modalFinanciacion.classList.remove("activa");
});

// Cerrar tocando el fondo
modalFinanciacion.addEventListener("click", (e) => {
  if (e.target === modalFinanciacion) {
    modalFinanciacion.classList.remove("activa");
  }
});

// Seleccionar sí o no
document.querySelectorAll(".opcion-usado").forEach(boton => {

  boton.addEventListener("click", () => {

    document.querySelectorAll(".opcion-usado").forEach(opcion => {
      opcion.classList.remove("seleccionado");
    });

    boton.classList.add("seleccionado");

    entregaUsado = boton.dataset.valor;

  });

});

// Enviar consulta por WhatsApp
enviarFinanciacion.addEventListener("click", () => {

  const nombre = nombreConsulta.value.trim();

  if (!nombre) {
    alert("Por favor, escribí tu nombre.");
    nombreConsulta.focus();
    return;
  }

  if (!entregaUsado) {
    alert("Por favor, indicá si entregás un usado.");
    return;
  }

  const mensaje = encodeURIComponent(
    `Hola, soy ${nombre}.\n\n` +
    `Quisiera consultar financiación por:\n` +
    `${vehiculo.marca} ${vehiculo.modelo}\n` +
    `Año: ${vehiculo.anio}\n` +
    `Precio: ${vehiculo.precio}\n\n` +
    `¿Entrego un usado?: ${entregaUsado}\n\n` +
    `Quisiera recibir más información sobre la financiación.`
  );

  window.open(
    `https://wa.me/${WHATSAPP}?text=${mensaje}`,
    "_blank"
  );

});

  // PRIMERA IMAGEN

  mostrarImagen(0);

}