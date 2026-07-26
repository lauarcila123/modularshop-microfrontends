import { mountCart } from "./Cart";

const el = document.getElementById("root");
if (el) {
  const cart = mountCart(el);
  // Demo en aislamiento: agregamos un par de items de ejemplo.
  cart.add({ id: 1, name: "Teclado mecánico", price: 189000 });
  cart.add({ id: 4, name: "Auriculares", price: 349000 });
}
