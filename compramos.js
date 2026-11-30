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