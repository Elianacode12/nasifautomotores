/* ============================================
   FORMULARIO VENDE TU AUTO
   NASIF AUTOMOTORES
============================================ */

const formularioConsignacion = document.getElementById("formConsignacion");

if (formularioConsignacion) {

  formularioConsignacion.addEventListener("submit", function(e) {

    e.preventDefault();

    // OBTENER DATOS DEL FORMULARIO
    const obtener = (id) => {
      const elemento = document.getElementById(id);
      return elemento ? elemento.value.trim() : "";
    };

    // DATOS DEL CLIENTE
    const nombre = obtener("nombreVender");
    const whatsapp = obtener("whatsappVender");
    const email = obtener("emailVender");
    const localidad = obtener("localidadVender");

    // DATOS DEL VEHÍCULO
    const marca = obtener("marcaVender");
    const modelo = obtener("modeloVender");
    const anio = obtener("anioVender");
    const kilometraje = obtener("kmVender");
    const mensajeAdicional = obtener("mensajeVender");

    // CREAR MENSAJE
    const mensaje =
      `Hola, quiero vender mi vehículo mediante consignación en Nasif Automotores.\n\n` +

      `DATOS DEL CLIENTE\n` +
      `Nombre: ${nombre}\n` +
      `WhatsApp: ${whatsapp}\n` +
      `Email: ${email || "No informado"}\n` +
      `Localidad: ${localidad || "No informada"}\n\n` +

      `DATOS DEL VEHÍCULO\n` +
      `Marca: ${marca}\n` +
      `Modelo: ${modelo}\n` +
      `Año: ${anio}\n` +
      `Kilometraje: ${kilometraje || "No informado"}\n\n` +
      `Mensaje: ${mensajeAdicional || "Sin comentarios"}`;

    // WHATSAPP DE NASIF AUTOMOTORES
    const numeroWhatsApp = "5493827407679";

    // GENERAR ENLACE
    const url =
      `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

    // ABRIR WHATSAPP
    window.open(url, "_blank");

  });

}