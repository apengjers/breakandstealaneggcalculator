const test = require("node:test");
const assert = require("node:assert/strict");
const { load } = require("./helper");

test("membaca suffix, desimal titik/koma, dan pemisah ribuan", () => {
  const { parseAmount } = load();
  const cases = { "1T": 1e12, "1.5T": 1.5e12, "1,5T": 1.5e12, "1,000": 1000, "1,000,000": 1e6, "$2 qa": 2e15, "1Qi": 1e18 };
  for (const [input, expected] of Object.entries(cases)) assert.equal(parseAmount(input), expected, input);
  for (const input of ["", "abc", "-5", "1X"]) assert.ok(Number.isNaN(parseAmount(input)), input);
});

test("semua harga item bisa dibaca", () => {
  const { items, parseAmount } = load();
  for (const item of [...items.pickaxe, ...items.trail]) assert.ok(parseAmount(item.cost) > 0, item.name);
});

test("format durasi", () => {
  const { duration } = load();
  assert.equal(duration(0), "0 detik");
  assert.equal(duration(59.9), "1 menit");
  assert.equal(duration(90000), "1 hari 1 jam");
});

test("estimasi memakai tambahan 20% dan X2 Money", () => {
  const app = load();
  app.calculate("1T"); // 75Qa / 1T = 75.000 detik, x1,2 = 25 jam
  assert.equal(app.$("#result-time").textContent, "1 hari 1 jam");
  app.$("#x2-money").value = "yes";
  app.calculate("1T");
  assert.equal(app.$("#result-time").textContent, "12 jam 30 menit");
});

test("ganti item menyembunyikan estimasi lama", () => {
  const app = load();
  app.calculate("1T");
  assert.equal(app.$("#result").style.display, "block");
  app.pick(3);
  assert.equal(app.$("#result").style.display, "none");
});

test("earning tidak valid menampilkan error", () => {
  const app = load();
  app.calculate("abc");
  assert.equal(app.$("#error").style.display, "block");
});

test("uang sekarang mengurangi sisa target", () => {
  const app = load();
  app.$("#saved-money").value = "37,5Qa";
  app.calculate("1T");
  assert.equal(app.$("#result-time").textContent, "12 jam 30 menit");
  assert.equal(app.$("#result-cost").textContent, "$37.5Qa");
  app.$("#saved-money").value = "80Qa";
  app.calculate("1T");
  assert.equal(app.$("#result-time").textContent, "Uangmu sudah cukup!");
  app.$("#saved-money").value = "abc";
  app.calculate("1T");
  assert.equal(app.$("#error").style.display, "block");
});

test("input terakhir dipulihkan saat halaman dibuka lagi", () => {
  const app = load();
  app.tabs[1].handlers.click();
  app.pick(2);
  app.calculate("5B");
  const again = load(app.store);
  assert.equal(again.$("#earning").value, "5B");
  again.calculate("5B");
  assert.equal(again.$("#result-name").textContent, "Spooky Trail");
});

test("data tersimpan yang rusak diabaikan", () => {
  for (const bad of ["{", "null", '{"kind":"x"}', '{"kind":"trail","index":99}']) {
    const app = load({ "egg-calculator": bad });
    app.calculate("1T");
    assert.equal(app.$("#result").style.display, "block", bad);
  }
});
