let precio = 400000;
let cantidad = 0;

// elementos del DOM
const precioSpan = document.querySelector(".precio-inicial");
const cantidadSpan = document.querySelector(".cantidad");
const totalSpan = document.querySelector(".valor-total");

// valores
precioSpan.innerHTML = precio;
cantidadSpan.innerHTML = cantidad;
totalSpan.innerHTML = 0;

// aumentar cantidad
function aumentar() {
  cantidad++;
  actualizarValores();
}

// disminuir cantidad (hasta 0)
function disminuir() {
  if (cantidad > 0) {
    cantidad--;
  }
  actualizarValores();
}

function actualizarValores() {
  cantidadSpan.innerHTML = cantidad;
  totalSpan.innerHTML = cantidad * precio;
}
