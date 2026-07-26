const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  entry: "./src/index.js",
  mode: "development",
  devServer: { port: 3000 },
  output: { publicPath: "http://localhost:3000/" },
  plugins: [
    new ModuleFederationPlugin({
      name: "host",
      // El host declara QUÉ remotes consume y DESDE DÓNDE.
      // La URL apunta al remoteEntry.js que cada remote publica.
      remotes: {
        catalog: "catalog@http://localhost:3001/remoteEntry.js",
        cart: "cart@http://localhost:3002/remoteEntry.js",
      },
    }),
    new HtmlWebpackPlugin({ template: "./public/index.html" }),
  ],
};
