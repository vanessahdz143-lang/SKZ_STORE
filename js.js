// ===============================
// CARRITO SIMPLE
// ===============================

let carrito = 0;

function agregarCarrito() {
    carrito++;
    alert("Producto agregado al carrito 🛒");

    console.log("Total en carrito: " + carrito);
}

// Detectar botones de "Agregar al carrito"
document.addEventListener("DOMContentLoaded", () => {

    let botones = document.querySelectorAll(".producto button");

    botones.forEach(boton => {
        boton.addEventListener("click", agregarCarrito);
    });

});

// ===============================
// COOKIES
// ===============================

const cookiesBox = document.getElementById("cookies");

if (cookiesBox) {

    const aceptar = cookiesBox.querySelector("button:nth-child(2)");
    const rechazar = cookiesBox.querySelector("button:nth-child(3)");

    aceptar.addEventListener("click", () => {
        cookiesBox.style.display = "none";
        localStorage.setItem("cookies", "aceptadas");
        alert("Cookies aceptadas ✔");
    });

    rechazar.addEventListener("click", () => {
        cookiesBox.style.display = "none";
        localStorage.setItem("cookies", "rechazadas");
        alert("Cookies rechazadas ❌");
    });

    // ocultar si ya fueron aceptadas
    if (localStorage.getItem("cookies") === "aceptadas") {
        cookiesBox.style.display = "none";
    }
}

// ===============================
// BUSCADOR SIMPLE
// ===============================

const inputBuscar = document.querySelector(".buscador input");

if (inputBuscar) {

    inputBuscar.addEventListener("keyup", function () {

        let filtro = inputBuscar.value.toLowerCase();
        let productos = document.querySelectorAll(".producto");

        productos.forEach(producto => {

            let texto = producto.innerText.toLowerCase();

            if (texto.includes(filtro)) {
                producto.style.display = "block";
            } else {
                producto.style.display = "none";
            }

        });

    });

}