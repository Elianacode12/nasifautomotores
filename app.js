
// ==========================================
// FILTROS DE VEHÍCULOS
// ==========================================

document.querySelectorAll(".filtro").forEach(boton => {

  boton.addEventListener("click", () => {

    // Quitar selección anterior
    document.querySelectorAll(".filtro").forEach(b => {
      b.classList.remove("activo");
    });

    // Activar botón seleccionado
    boton.classList.add("activo");

    // Mostrar vehículos según categoría
    const filtro = boton.dataset.filtro;

    pintarVehiculos(filtro);

  });

});
// ==========================================
// FORMULARIO COMPRAMOS TU AUTO
// ==========================================

const formularioCotizacion = document.getElementById("formCotizacion");

if (formularioCotizacion) {
  formularioCotizacion.addEventListener("submit", function(e) {
    e.preventDefault();

    const obtener = id =>
      document.getElementById(id).value.trim();

    const mensaje =
      `Hola, quiero cotizar mi vehículo.\n\n` +
      `Nombre: ${obtener("nombreTasacion")}\n` +
      `WhatsApp: ${obtener("whatsappTasacion")}\n` +
      `Email: ${obtener("emailTasacion") || "No informado"}\n` +
      `Localidad: ${obtener("localidadTasacion") || "No informada"}\n` +
      `Marca: ${obtener("marcaTasacion")}\n` +
      `Modelo: ${obtener("modeloTasacion")}\n` +
      `Año: ${obtener("anioTasacion")}\n` +
      `Kilometraje: ${obtener("kmTasacion") || "No informado"}\n` +
      `Mensaje: ${obtener("mensajeTasacion") || "Sin comentarios"}`;

    const url = `https://wa.me/5493827407679?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");
  });
}
// ==========================================
// MENÚ PARA CELULARES
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navegacion = document.getElementById("navegacion");

if (menuToggle && navegacion) {

  menuToggle.addEventListener("click", function () {

    navegacion.classList.toggle("mostrar");

  });

  navegacion.querySelectorAll("a").forEach(enlace => {

    enlace.addEventListener("click", function () {
      navegacion.classList.remove("mostrar");
    });

  });

}