// Exercise: Build a layered configuration store with closure-private state.
// Supports defaults, scoped overrides, snapshots, rollback, and validation.
function createConfig(defaults, validators = {}) {
  let base = structuredClone(defaults);
  let layers = [];
  const validate = value => {
    for (const [key, rule] of Object.entries(validators)) {
      if (key in value && !rule(value[key])) throw new TypeError("Invalid config: " + key);
    }
  };
  const materialize = () => Object.assign({}, base, ...layers);
  return Object.freeze({
    get(key) { return materialize()[key]; },
    all() { return structuredClone(materialize()); },
    begin() { layers.push({}); return layers.length; },
    set(key, value) {
      const next = { ...materialize(), [key]: value }; validate(next);
      (layers.length ? layers[layers.length - 1] : base)[key] = value;
    },
    commit() {
      if (!layers.length) throw new Error("No transaction");
      const top = layers.pop();
      if (layers.length) Object.assign(layers[layers.length - 1], top);
      else Object.assign(base, top);
    },
    rollback() { if (!layers.length) throw new Error("No transaction"); layers.pop(); }
  });
}
const c = createConfig({ port: 3000, mode: "dev" }, { port: n => Number.isInteger(n) && n > 0 });
c.begin(); c.set("port", 8080); c.begin(); c.set("mode", "test"); c.rollback();
if (c.get("port") !== 8080 || c.get("mode") !== "dev") throw Error("nested rollback");
c.commit(); if (c.get("port") !== 8080) throw Error("commit");
console.log("transactional config: OK");