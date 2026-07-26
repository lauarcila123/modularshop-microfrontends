import { mountCatalog } from "./Catalog";

// Al correr en aislamiento, montamos el componente en su propio div#root.
const el = document.getElementById("root");
if (el) mountCatalog(el, { onAdd: (p) => alert(`Agregado: ${p.name}`) });
