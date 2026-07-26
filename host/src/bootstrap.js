// ── HOST: orquesta los microfrontends ──
// Importa en runtime los módulos expuestos por catalog y cart. Webpack resuelve
// "catalog/Catalog" y "cart/Cart" contra las URLs declaradas en webpack.config.js.
// Envolvemos cada import en try/catch para que la caída de un remote no tumbe al host.

async function boot() {
  const catalogSlot = document.getElementById("catalog-slot");
  const cartSlot = document.getElementById("cart-slot");

  let cartApi = null;

  // 1) Cargar el carrito (mantiene su propio estado)
  try {
    const { mountCart } = await import("cart/Cart");
    cartSlot.innerHTML = "";
    cartApi = mountCart(cartSlot);
  } catch (e) {
    cartSlot.innerHTML =
      `<div class="fallback">⚠️ remote-cart no disponible (¿está corriendo en :3002?). El resto de la app sigue funcionando.</div>`;
  }

  // 2) Cargar el catálogo y conectar su evento onAdd al carrito
  try {
    const { mountCatalog } = await import("catalog/Catalog");
    catalogSlot.innerHTML = "";
    mountCatalog(catalogSlot, {
      onAdd: (product) => {
        if (cartApi) cartApi.add(product);
        else alert(`${product.name} agregado (carrito no disponible)`);
      },
    });
  } catch (e) {
    catalogSlot.innerHTML =
      `<div class="fallback">⚠️ remote-catalog no disponible (¿está corriendo en :3001?).</div>`;
  }
}

boot();
