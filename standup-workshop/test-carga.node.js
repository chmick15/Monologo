/* Prueba de carga de toda la aplicación en Node con DOM simulado.
   Uso: node test-carga.node.js  — no forma parte de la aplicación. */
const fs = require("fs");
const vm = require("vm");

function makeStorage() {
  let m = {};
  return {
    getItem: (k) => (k in m ? m[k] : null),
    setItem: (k, v) => { m[k] = String(v); },
    removeItem: (k) => { delete m[k]; },
    clear: () => { m = {}; },
    key: (i) => Object.keys(m)[i] || null,
    get length() { return Object.keys(m).length; }
  };
}
const els = {};
function fakeEl(id) {
  if (!els[id]) {
    els[id] = {
      id, tagName: "DIV", className: "", textContent: "", innerHTML: "", style: {}, hidden: false,
      children: [], dataset: {},
      classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
      addEventListener() {}, removeEventListener() {},
      querySelector: () => null, querySelectorAll: () => [],
      setAttribute() {}, removeAttribute() {}, getAttribute: () => null,
      appendChild() {}, focus() {}, select() {}
    };
  }
  return els[id];
}
const documentShim = {
  readyState: "loading",
  getElementById: fakeEl,
  createElement: (t) => fakeEl("dyn-" + t),
  querySelector: () => null,
  querySelectorAll: () => [],
  addEventListener() {},
  body: fakeEl("body"),
  documentElement: fakeEl("html")
};
const ctx = {
  window: {}, console,
  localStorage: makeStorage(),
  document: documentShim,
  setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
  navigator: { userAgent: "node-shim" },
  prompt: () => null, confirm: () => false, alert() {},
  location: { hash: "#/inicio" }
};
ctx.window = ctx; /* globals desnudos como en el navegador */
vm.createContext(ctx);

const scripts = fs.readFileSync("index.html", "utf8").match(/<script src="([^"]+)"/g)
  .map((m) => m.match(/src="([^"]+)"/)[1]);
let ok = true;
for (const s of scripts) {
  try {
    vm.runInContext(fs.readFileSync(s, "utf8"), ctx, s);
    console.log("OK    " + s);
  } catch (e) {
    ok = false;
    console.log("FALLO " + s + " → " + e.message);
  }
}
const g = ctx.window;
const esperados = ["DATA", "MECHANISMS", "UTIL", "STORE", "CARRERA", "RENDER", "COURSE", "CREATIVITY", "NOTEBOOK", "PROGRESS", "EXPORTER", "APP", "TIMER", "RUTAVIEW", "EVAL_CRITERIOS", "GLOSARIO", "GLOSARIOVIEW", "STATS", "NANARD"];
for (const n of esperados) {
  if (!g[n]) { ok = false; console.log("FALTA global: " + n); }
}
console.log("globals:", esperados.filter((n) => g[n]).length + "/" + esperados.length, ok ? "— TODO OK" : "— HAY ERRORES");
process.exit(ok ? 0 : 1);
