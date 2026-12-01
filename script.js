
// ========================================
// NITRO ENERGY ⚡
// JAVASCRIPT COMPLETO
// ========================================


// ELEMENTOS DE LA PÁGINA

const tienda = document.getElementById("tienda");
const compra = document.getElementById("pantalla-compra");
const formulario = document.getElementById("formulario");
const confirmacion = document.getElementById("confirmacion");


// 1. MOSTRAR FORMULARIO CON TRANSICIÓN

function mostrarCompra() {

    compra.hidden = false;

    tienda.classList.remove("volviendo");
    compra.classList.remove("saliendo");

    void compra.offsetWidth;

    tienda.classList.add("saliendo");
    compra.classList.add("entrando");

    window.scrollTo(0, 0);
}


// 2. REGRESAR A LA TIENDA

function volverTienda() {

    compra.classList.remove("entrando");
    compra.classList.add("saliendo");

    tienda.classList.remove("saliendo");
    tienda.classList.add("volviendo");

    setTimeout(() => {

        compra.hidden = true;

        compra.classList.remove("saliendo");
        tienda.classList.remove("volviendo");

        // Reiniciar formulario
        formulario.reset();

        // Mostrar nuevamente el formulario
        formulario.hidden = false;

        // Ocultar confirmación
        confirmacion.hidden = true;

        window.scrollTo(0, 0);

    }, 800);
}


// 3. CONFIRMAR PEDIDO

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Obtener datos
    const nombre = document.getElementById("nombre").value.trim();
    const cantidad = Number(document.getElementById("cantidad").value);

    // Validar cantidad
    if (!nombre || !Number.isInteger(cantidad) || cantidad < 1) {
        alert("Por favor, revisa tus datos.");
        return;
    }

    // Calcular precio
    const precio = 50;
    const total = cantidad * precio;

    // Crear mensaje
    document.getElementById("mensaje").innerHTML = `
        Gracias, <strong>${nombre}</strong>.<br><br>

        Tu pedido ha sido registrado correctamente.<br><br>

        Producto: <strong>Nitro Energy Original</strong><br>

        Cantidad: <strong>${cantidad} lata(s)</strong><br>

        Precio unitario: <strong>$50.00 MXN</strong><br>

        Total: <strong>$${total.toFixed(2)} MXN</strong><br><br>

        ¡Gracias por elegir Nitro Energy! ⚡
    `;

    // Ocultar formulario
    formulario.hidden = true;

    // Reiniciar animación de confirmación
    confirmacion.hidden = true;
    void confirmacion.offsetWidth;

    // Mostrar confirmación
    confirmacion.hidden = false;

});


// ========================================
// FIN DEL CÓDIGO
// NITRO ENERGY ⚡
// ========================================
