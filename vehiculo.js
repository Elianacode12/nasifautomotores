// ==========================================
// VEHÍCULOS DE NASIF AUTOMOTORES
// ==========================================

const vehiculos = [

  {
    id: 1,
    tipo: "auto",
    marca: "FORD",
    modelo: "Fiesta S5 Puertas",

    imagen: "imagenes-vehiculos/img1.jpeg",

    imagenes: [
      "imagenes-vehiculos/img1.jpeg"
    ],

    anio: 2016,
    kilometros: "57.000",
    caja: "Manual",
    combustible: "Nafta",
    precio: "$28.500.000",

    descripcion: "Excelente estado. Listo para transferir."
  },

  {
    id: 2,
    tipo: "auto",
    marca: "FORD",
    modelo: "Focus Se Plus",

    imagen: "imagenes-vehiculos/img2.jpeg",

    imagenes: [
      "imagenes-vehiculos/img2.jpeg"
    ],

    anio: 2015,
    kilometros: "85.000",
    caja: "Manual",
    combustible: "Nafta",
    precio: "$15.000.000",

    descripcion: "Muy buen estado general."
  },

  {
    id: 3,
    tipo: "auto",
    marca: "FORD",
    modelo: "Fiesta Se Plus",

    imagen: "imagenes-vehiculos/img3.jpeg",

    imagenes: [
      "imagenes-vehiculos/img3.jpeg"
    ],

    anio: 2017,
    kilometros: "5.000",
    caja: "Semiautomática",
    combustible: "Nafta",
    precio: "$3.500.000",

    descripcion: "Auto en excelente estado."
  },

  {
    id: 4,
    tipo: "auto",
    marca: "FORD",
    modelo: "Ka Fly Viral 1.0",

    imagen: "imagenes-vehiculos/img4.jpeg",

    imagenes: [
      "imagenes-vehiculos/img4.jpeg"
    ],

    anio: 2013,
    kilometros: "5.000",
    caja: "Semiautomática",
    combustible: "Nafta",
    precio: "$3.500.000",

    descripcion: "Auto en excelente estado."
  }

];


// ==========================================
// CONFIGURACIÓN DE WHATSAPP
// ==========================================

const WHATSAPP = "5493827407679";


// ==========================================
// MOSTRAR VEHÍCULOS
// ==========================================

const catalogo = document.getElementById("catalogo");

function pintarVehiculos(filtro = "todos") {

  if (!catalogo) return;

  const lista = filtro === "todos"
    ? vehiculos
    : vehiculos.filter(v => v.tipo === filtro);

  catalogo.innerHTML = "";

  if (lista.length === 0) {
    catalogo.innerHTML = "<p>No hay vehículos disponibles.</p>";
    return;
  }

  lista.forEach(v => {

    const mensaje = encodeURIComponent(
      `Hola, estoy interesado en el ${v.marca} ${v.modelo}. ¿Me pueden brindar más información?`
    );

    const whatsapp = `https://wa.me/${WHATSAPP}?text=${mensaje}`;

    catalogo.innerHTML += `

      <article class="tarjeta">

        <div class="tarjeta-imagen">

          <img
            src="${v.imagen}"
            alt="${v.marca} ${v.modelo}"
            loading="lazy"
            onerror="this.src='imagenes-vehiculos/sin-imagen.jpg'"
          >

          <span class="etiqueta-vehiculo">DISPONIBLE</span>

        </div>

        <div class="tarjeta-contenido">

          <h3>${v.marca}</h3>

          <p class="modelo">${v.modelo}</p>

          <div class="datos-vehiculo">

            <span>
              <i class="fas fa-calendar"></i>
              ${v.anio}
            </span>

            <span>
              <i class="fas fa-gauge"></i>
              ${v.kilometros} km
            </span>

            <span>
              <i class="fas fa-gears"></i>
              ${v.caja}
            </span>

            <span>
              <i class="fas fa-gas-pump"></i>
              ${v.combustible}
            </span>

          </div>

          <strong class="precio">${v.precio}</strong>

          <div class="tarjeta-botones">

            <a
              class="boton-detalle"
              href="detalle.html?id=${v.id}">
              Ver detalle <i class="fas fa-arrow-right"></i>
            </a>

            <a
              href="${whatsapp}"
              class="boton-whatsapp"
              target="_blank"
              rel="noopener"
              aria-label="Consultar por WhatsApp">

              <i class="fab fa-whatsapp"></i>

            </a>

          </div>

        </div>

      </article>

    `;

  });

}


// ==========================================
// MOSTRAR TODOS AL INICIAR
// ==========================================

pintarVehiculos("todos");