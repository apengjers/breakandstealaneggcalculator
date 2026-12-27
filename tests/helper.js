// Menjalankan script di index.html dengan DOM tiruan minimal, tanpa dependensi.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const script = html.split("<script>")[1].split("</script>")[0];

function element(dataset = {}) {
  return {
    style: {}, dataset, value: "", textContent: "", handlers: {}, options: [],
    classList: { toggle() {} },
    setAttribute() {},
    scrollIntoView() {},
    addEventListener(type, fn) { this.handlers[type] = fn; },
    set innerHTML(markup) { this.options = [...markup.matchAll(/<button/g)].map(() => element()); },
    querySelectorAll() { return this.options; },
  };
}

function load(store = {}) {
  const elements = {};
  const $ = (selector) => (elements[selector] ??= element());
  const tabs = [element({ kind: "pickaxe" }), element({ kind: "trail" })];
  $("#x2-money").value = "no";
  const context = {
    document: { querySelector: $, querySelectorAll: () => tabs },
    window: { matchMedia: () => ({ matches: false }) },
    localStorage: {
      getItem: (key) => store[key] ?? null,
      setItem: (key, value) => { store[key] = value; },
    },
    Intl,
  };
  vm.runInNewContext(script + "\n;this.api={parseAmount,compact,duration,items};", context);
  return {
    ...context.api, $, tabs, store,
    pick: (index) => $("#item-picker").options[index].handlers.click(),
    calculate: (earning) => { $("#earning").value = earning; $("#calculate").handlers.click(); },
  };
}

module.exports = { load };
