const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  entry: "./src/index.js",
  mode: "development",
  devServer: {
    port: 3001,
    // CORS: el host (otro origen) necesita poder cargar el remoteEntry.js
    headers: { "Access-Control-Allow-Origin": "*" },
  },
  output: { publicPath: "http://localhost:3001/" },
  plugins: [
    new ModuleFederationPlugin({
      name: "catalog",
      // Nombre del archivo manifiesto que el host consumirá
      filename: "remoteEntry.js",
      // Módulos que este microfrontend comparte hacia afuera
      exposes: {
        "./Catalog": "./src/Catalog",
      },
    }),
    new HtmlWebpackPlugin({ template: "./public/index.html" }),
  ],
};
