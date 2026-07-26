// ── Módulo expuesto: Catalog ──
// Componente framework-agnostic: recibe un nodo del DOM y opciones.
// El host lo importa vía Module Federation: import("catalog/Catalog")

const PRODUCTS = [
  { id: 1, name: "Teclado mecánico", price: 189000, emoji: "⌨️" },
  { id: 2, name: "Mouse ergonómico", price: 129000, emoji: "🖱️" },
  { id: 3, name: "Monitor 27\" 4K", price: 1290000, emoji: "🖥️" },
  { id: 4, name: "Auriculares", price: 349000, emoji: "🎧" },
  { id: 5, name: "Webcam HD", price: 219000, emoji: "📷" },
  { id: 6, name: "Base para laptop", price: 89000, emoji: "💻" },
];

const money = (n) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);

export function mountCatalog(target, { onAdd } = {}) {
  // Usa clases reales de PrimeNG (p-card, p-button). El CSS de PrimeNG se carga
  // en el index.html del host y del remote.
  target.innerHTML = `
    <style>
      .cat-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:14px}
      .cat-emoji{font-size:34px}
      .cat-name{font-weight:600;font-size:15px;margin:6px 0}
      .cat-price{color:var(--primary-color,#6366f1);font-weight:700;margin-bottom:12px}
    </style>
    <div class="cat-grid">
      ${PRODUCTS.map(p => `
        <div class="p-card p-component" style="padding:16px">
          <div class="cat-emoji">${p.emoji}</div>
          <div class="cat-name">${p.name}</div>
          <div class="cat-price">${money(p.price)}</div>
          <button class="p-button p-component" data-id="${p.id}" type="button">
            <span class="p-button-icon p-button-icon-left pi pi-shopping-cart"></span>
            <span class="p-button-label">Agregar</span>
          </button>
        </div>`).join("")}
    </div>`;

  target.querySelectorAll(".p-button").forEach(btn => {
    btn.addEventListener("click", () => {
      const p = PRODUCTS.find(x => x.id === Number(btn.dataset.id));
      if (onAdd) onAdd(p);
    });
  });
}
