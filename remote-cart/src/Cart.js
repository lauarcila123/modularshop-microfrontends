// ── Módulo expuesto: Cart ──
// Mantiene su propio estado interno (los items), demostrando que un microfrontend
// puede encapsular estado sin depender del host. Devuelve una API { add } para que
// el host (u otro remote) le empuje productos.

const money = (n) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);

export function mountCart(target) {
  let items = [];

  function render() {
    const total = items.reduce((s, i) => s + i.price * i.qty, 0);
    const count = items.reduce((s, i) => s + i.qty, 0);
    target.innerHTML = `
      <style>
        .crt-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
        .crt-h b{font-size:16px}
        .crt-item{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--surface-border,#e5e7eb);font-size:14px}
        .crt-empty{color:var(--text-color-secondary,#6b7280);font-size:14px;padding:12px 0}
        .crt-total{display:flex;justify-content:space-between;margin-top:12px;padding-top:12px;border-top:2px solid var(--surface-border,#e5e7eb);font-weight:700}
        .crt-total span:last-child{color:var(--primary-color,#6366f1)}
      </style>
      <div class="p-card p-component" style="padding:18px">
        <div class="crt-h">
          <b><i class="pi pi-shopping-cart"></i> Carrito</b>
          <span class="p-badge p-component">${count}</span>
        </div>
        ${items.length === 0
          ? `<div class="crt-empty">Aún no hay productos. Agrega desde el catálogo →</div>`
          : items.map(i => `
              <div class="crt-item">
                <span>${i.name} ${i.qty > 1 ? `× ${i.qty}` : ""}</span>
                <span>${money(i.price * i.qty)}</span>
              </div>`).join("")}
        ${items.length ? `<div class="crt-total"><span>Total</span><span>${money(total)}</span></div>` : ""}
      </div>`;
  }

  function add(product) {
    const found = items.find(i => i.id === product.id);
    if (found) found.qty += 1;
    else items.push({ ...product, qty: 1 });
    render();
  }

  render();
  return { add };
}
