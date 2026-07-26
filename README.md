# Demo de Module Federation — Tienda modular

Demostración de una arquitectura de **microfrontends con Webpack 5 Module Federation**:
tres aplicaciones independientes que se integran en **tiempo de ejecución**.

```
┌─────────────────────────────────────────────┐
│  HOST  (shell / contenedor)  :3000           │
│  ┌───────────────────┐  ┌──────────────────┐ │
│  │ remote-catalog    │  │ remote-cart      │ │
│  │ :3001             │  │ :3002            │ │
│  │ expone <Catalog>  │  │ expone <Cart>    │ │
│  └───────────────────┘  └──────────────────┘ │
└─────────────────────────────────────────────┘
```

- **host** (:3000) — el contenedor. No conoce el código de los remotes en build; los carga en runtime.
- **remote-catalog** (:3001) — expone un módulo `Catalog` (lista de productos).
- **remote-cart** (:3002) — expone un módulo `Cart` (carrito con estado propio).

Cada remote se **desarrolla y despliega por separado**. El host solo referencia sus URLs.

## Cómo correrlo

Necesitas Node 18+. En **tres terminales** distintas:

```bash
cd remote-catalog && npm install && npm start   # :3001
cd remote-cart    && npm install && npm start   # :3002
cd host           && npm install && npm start   # :3000
```

Abre **http://localhost:3000**. El host mostrará el catálogo y el carrito, ambos servidos
por aplicaciones distintas y unidos en el navegador.

> **Prueba clave:** apaga `remote-cart` (:3002) y recarga el host — el catálogo sigue
> funcionando y el host maneja la ausencia del carrito. Eso es el desacople real de los
> microfrontends.

## La pieza central

Todo se define en cada `webpack.config.js` con el `ModuleFederationPlugin`:

- El **remote** declara `name` y `exposes` (qué módulos comparte).
- El **host** declara `remotes` (qué apps consume y desde qué URL).

## Estilos

Los componentes usan el **tema y las clases reales de PrimeNG** (`p-card`, `p-button`,
`p-badge`) cargados desde CDN, para mantener consistencia visual con el resto del portafolio.

## Nota

En producción, en mi experiencia esta arquitectura se implementó con **Angular** usando
`@angular-architects/module-federation`. Esta demo aísla el mecanismo de federación en
JavaScript puro (con estilos PrimeNG) para que el concepto se vea sin el ruido del framework.
