/* Prueba de persistencia fuera del navegador (shim de localStorage).
   Uso: node test-store.node.js  — no forma parte de la aplicación. */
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
const storage = makeStorage();
const els = {};
function fakeEl(id) {
  if (!els[id]) {
    const listeners = {};
    els[id] = {
      id, className: "", textContent: "", innerHTML: "", style: {}, hidden: false,
      classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
      addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
      removeEventListener() {},
      querySelector: () => null,
      querySelectorAll: () => [],
      setAttribute() {}, removeAttribute() {}, getAttribute: () => null
    };
    els[id]._listeners = listeners;
  }
  return els[id];
}
const documentShim = {
  getElementById: fakeEl,
  createElement: (t) => fakeEl("dyn-" + t),
  querySelector: () => null,
  querySelectorAll: () => [],
  addEventListener() {},
  body: { classList: { add() {}, remove() {}, toggle() {} } }
};

function nuevoContexto() {
  const ctx = {
    window: {}, localStorage: storage, document: documentShim, console,
    setTimeout: () => 0, clearTimeout() {}, navigator: { userAgent: "node-shim" }
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync("js/store.js", "utf8"), ctx, "store.js");
  return ctx;
}

const S = nuevoContexto().window.STORE;
let pass = 0, fail = 0;
function T(nombre, cond) {
  if (cond) { pass++; console.log("OK    " + nombre); }
  else { fail++; console.log("FALLO " + nombre); }
}

S.load();
T("carga inicial con modelo por defecto", !!(S.data && S.data.ejercicios && S.data.textos));
S.saveNow();
T("persiste en localStorage", !!storage.getItem("sw:data"));

S.setDraft("m01-inv", { campos: { tema: "Mi vecino" }, eval: { o: 4 }, notas: "" });
let ex = S.getEx("m01-inv");
T("guarda borrador con campos y evaluación", !!(ex.borrador && ex.borrador.campos.tema === "Mi vecino" && ex.borrador.eval.o === 4));
S.setDraft("m01-inv", { campos: { tema: "Cambios" }, eval: { o: 2 }, notas: "" });
S.addAnswer("m01-inv", { tema: "Cambios" }, { o: 2 }, "");
ex = S.getEx("m01-inv");
T("addAnswer archiva la respuesta con fecha", ex.respuestas.length === 1 && ex.respuestas[0].campos.tema === "Cambios" && !!ex.respuestas[0].fecha);
S.restoreAnswer("m01-inv", 0);
ex = S.getEx("m01-inv");
T("restoreAnswer restaura campos, eval y notas", ex.borrador.campos.tema === "Cambios" && ex.borrador.eval.o === 2);
S.deleteAnswer("m01-inv", 0);
T("deleteAnswer elimina del historial", S.getEx("m01-inv").respuestas.length === 0);

S.toggleFav("m01-inv");
T("toggleFav", S.isFav("m01-inv") === true);
S.markLeido("m01-sec0");
T("markLeido / isLeido", S.isLeido("m01-sec0"));
S.toggleSesionDone("s01");
T("marcar sesión hecha", S.isSesionDone("s01"));

const idea = S.addIdea({ titulo: "Idea A", tema: "vecinos", idea: "x", estado: "Idea", etiquetas: ["test"] });
T("addIdea devuelve la idea con id", !!(idea && idea.id));
S.updateIdea(idea.id, { titulo: "Idea A2" });
T("updateIdea", S.data.ideas[0].titulo === "Idea A2");
S.deleteIdea(idea.id);
T("deleteIdea", S.data.ideas.length === 0);

const tid = S.addTexto({ titulo: "Bit del ascensor", contenido: "Primera versión del texto." }).id;
const tx = () => S.data.textos.find((t) => t.id === tid);
T("addTexto crea contenido", tx().contenido.indexOf("Primera") === 0);
S.saveTexto(tid, { contenido: "Segunda versión mejorada.", titulo: "Bit del ascensor", estado: "En reescritura" });
T("saveTexto archiva la versión anterior", tx().versiones.length === 1 && tx().contenido.indexOf("Segunda") === 0);
S.restoreTextoVersion(tid, 0);
T("restoreTextoVersion recupera y archiva la actual", tx().contenido.indexOf("Primera") === 0 && tx().versiones.length === 2);
const antes = tx().versiones.length;
S.saveTexto(tid, { contenido: "Primera versión del texto." });
T("no crea versión si el contenido es idéntico", tx().versiones.length === antes);
S.deleteTextoVersion(tid, tx().versiones.length - 1);
T("deleteTextoVersion", tx().versiones.length === antes - 1);
S.deleteTexto(tid);
T("deleteTexto", !S.data.textos.find((t) => t.id === tid));

S.savePersona({ comoMeVen: "tímido" }, { notas: "notita" });
T("savePersona con fecha de actualización", S.data.persona.campos.comoMeVen === "tímido" && !!S.data.persona.actualizado);
const set = S.addSet({ titulo: "Set 5", minutos: 5 });
T("addSet devuelve el set", !!(set && set.id));
S.updateSet(set.id, { items: [{ titulo: "bit x", min: 2 }] });
T("updateSet añade items", S.data.sets[0].items[0].min === 2);
S.deleteSet(set.id);
T("deleteSet", S.data.sets.length === 0);

const json = S.exportJSON();
T("exportJSON incluye meta y datos", json.indexOf("\"meta\"") !== -1 && json.indexOf("ejercicios") !== -1);
T("validateJSON acepta su propia exportación", S.validateJSON(json).ok);
T("validateJSON rechaza texto basura", !S.validateJSON("{hola").ok);
T("validateJSON rechaza JSON ajeno", !S.validateJSON(JSON.stringify({ foo: 1 })).ok);
S.markLeido("m02-sec0");
const r = S.importJSON(json, "merge");
T("importJSON en modo fusionar", !!(r && r.ok));
T("fusion conserva lo nuevo y lo importado", S.isLeido("m02-sec0") && S.isLeido("m01-sec0"));
const r2 = S.importJSON(json, "replace");
T("importJSON en modo reemplazar", !!(r2 && r2.ok));
T("reemplazar restaura el estado del backup", S.isLeido("m01-sec0") && !S.isLeido("m02-sec0"));

const S2 = nuevoContexto().window.STORE;
S2.load();
T("los datos sobreviven a un reinicio (nueva instancia)", S2.isFav("m01-inv") === true && S2.isSesionDone("s01"));

const st = S.stats();
T("stats() devuelve contadores", !!(st && typeof st === "object"));
console.log("---");
console.log("RESULTADO: " + pass + " OK, " + fail + " FALLOS");
process.exit(fail ? 1 : 0);
