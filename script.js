/* =====================================================================
   DATOS EDITABLES: cambia aquí los precios y el contenido del kit.
   Escribe los precios con punto decimal y sin «S/». Son de ejemplo.
   ===================================================================== */
const DATOS = {
  whatsapp: "51951367563", // código de país (51) + celular, sin espacios

  nombreKit: "Kit Verano Protegido",
  precioKit: 79.90,
  precioPorSeparado: 86.30,
  contenido: [
    "Bloqueador FPS 50 x 200 ml",
    "Suero de rehidratación oral x 500 ml",
    "Repelente spray x 120 ml",
    "Gel de aloe vera x 200 g",
  ],

  maximoKits: 10,

  // «gratisDesde» es opcional: envío gratis si el subtotal llega a ese monto.
  distritos: [
    { nombre: "Santiago de Surco", envio: 5, gratisDesde: 120 },
    { nombre: "Barranco", envio: 8 },
    { nombre: "Chorrillos", envio: 8 },
    { nombre: "San Borja", envio: 8 },
  ],
};
/* ================= Fin de los datos editables ======================= */

const $ = (id) => document.getElementById(id);

// Se calcula en céntimos para que los decimales salgan exactos.
const centimos = (soles) => Math.round(soles * 100);
const monto = (cent) => (cent / 100).toFixed(2);
const soles = (cent) => "S/\u00A0" + monto(cent);

let resumenVisible = false;

function mostrarKit() {
  const precio = document.createElement("span");
  precio.className = "precio";
  precio.textContent = soles(centimos(DATOS.precioKit));
  $("kit-titulo").append(DATOS.nombreKit + " – ", precio);

  for (const producto of DATOS.contenido) {
    const li = document.createElement("li");
    li.textContent = producto;
    $("kit-contenido").append(li);
  }

  const separado = centimos(DATOS.precioPorSeparado);
  const ahorro = separado - centimos(DATOS.precioKit);
  $("kit-ahorro").textContent = `Por separado: ${soles(separado)}. Ahorras ${soles(ahorro)}.`;
  $("kit-ahorro").hidden = ahorro <= 0;

  $("ayuda-cantidad").textContent = `Puedes pedir de 1 a ${DATOS.maximoKits}.`;

  for (const { nombre } of DATOS.distritos) $("distrito").add(new Option(nombre, nombre));
}

// Devuelve la cantidad, o null si no es un número entero permitido.
function leerCantidad() {
  const texto = $("cantidad").value.trim();
  const n = Number(texto);
  return /^\d+$/.test(texto) && n >= 1 && n <= DATOS.maximoKits ? n : null;
}

const leerEntrega = () => document.querySelector('input[name="entrega"]:checked')?.value;
const leerDistrito = () => DATOS.distritos.find((d) => d.nombre === $("distrito").value);

function calcular(cantidad, distrito) {
  const subtotal = cantidad * centimos(DATOS.precioKit);
  let envio = 0;
  if (distrito) {
    const gratis = distrito.gratisDesde !== undefined && subtotal >= centimos(distrito.gratisDesde);
    envio = gratis ? 0 : centimos(distrito.envio);
  }
  return { subtotal, envio, total: subtotal + envio };
}

function ponerError(id, texto) {
  $("error-" + id).textContent = texto;
  if (id !== "entrega") $(id).setAttribute("aria-invalid", String(texto !== ""));
}

// Muestra los errores y devuelve el primer campo por corregir, o null.
function validar() {
  const entrega = leerEntrega();
  const faltaCantidad = leerCantidad() === null;
  const faltaEntrega = !entrega;
  const faltaDistrito = entrega === "delivery" && !leerDistrito();

  ponerError("cantidad", faltaCantidad ? `Escribe un número del 1 al ${DATOS.maximoKits}.` : "");
  ponerError("entrega", faltaEntrega ? "Elige recojo en tienda o delivery." : "");
  ponerError("distrito", faltaDistrito ? "Elige tu distrito." : "");

  if (faltaCantidad) return $("cantidad");
  if (faltaEntrega) return document.querySelector('input[name="entrega"]');
  if (faltaDistrito) return $("distrito");
  return null;
}

function mostrarResumen() {
  const cantidad = leerCantidad();
  const distrito = leerEntrega() === "delivery" ? leerDistrito() : undefined;
  const { subtotal, envio, total } = calcular(cantidad, distrito);
  const entrega = distrito ? `Delivery a ${distrito.nombre}` : "Recojo en tienda";

  $("r-cantidad").textContent = cantidad === 1 ? "1 kit" : `${cantidad} kits`;
  $("r-subtotal").textContent = soles(subtotal);
  $("r-entrega").textContent = entrega;
  $("r-envio").textContent = distrito && envio === 0 ? "Gratis" : soles(envio);
  $("r-total").textContent = soles(total);

  const mensaje =
    `Hola Rosa, quiero pedir ${cantidad} ${DATOS.nombreKit}. ` +
    `Entrega: ${entrega}. Total referencial: S/ ${monto(total)}.`;
  $("whatsapp").href = `https://wa.me/${DATOS.whatsapp}?text=${encodeURIComponent(mensaje)}`;
  $("resumen").hidden = false;
}

// Se ejecuta con cada cambio, para que el resumen nunca quede desactualizado.
function actualizar() {
  const cantidad = leerCantidad();
  $("menos").disabled = cantidad === 1;
  $("mas").disabled = cantidad === DATOS.maximoKits;

  $("campo-distrito").hidden = leerEntrega() !== "delivery";
  const d = leerDistrito();
  $("ayuda-distrito").textContent = !d ? "" :
    `Envío: ${soles(centimos(d.envio))}` +
    (d.gratisDesde !== undefined ? `. Gratis si tu subtotal es ${soles(centimos(d.gratisDesde))} o más.` : ".");

  if (!resumenVisible) return;
  if (validar()) $("resumen").hidden = true;
  else mostrarResumen();
}

function cambiarCantidad(paso) {
  const actual = leerCantidad();
  const nueva = actual === null ? 1 : actual + paso;
  $("cantidad").value = Math.min(DATOS.maximoKits, Math.max(1, nueva));
  ponerError("cantidad", "");
  actualizar();
}

$("menos").addEventListener("click", () => cambiarCantidad(-1));
$("mas").addEventListener("click", () => cambiarCantidad(1));

$("formulario").addEventListener("input", (e) => {
  const campo = e.target.name === "entrega" ? "entrega" : e.target.id;
  ponerError(campo, "");
  actualizar();
});

$("formulario").addEventListener("submit", (e) => {
  e.preventDefault();
  const porCorregir = validar();
  if (porCorregir) {
    $("resumen").hidden = true;
    porCorregir.focus();
    return;
  }
  resumenVisible = true;
  mostrarResumen();
  $("resumen").focus({ preventScroll: true });
  $("resumen").scrollIntoView({ block: "start" });
});

mostrarKit();
actualizar();
