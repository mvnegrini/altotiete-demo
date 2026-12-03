const test = require("node:test");
const assert = require("node:assert/strict");
const { filterScenarios } = require("./ranking.js");

test("ordena os seis cenários por pontuação", () => {
  assert.deepEqual(filterScenarios().map(({ score }) => score), [92.3, 91.2, 90.6, 88.5, 87, 85.7]);
});

test("combina bairro, setor e pontuação mínima", () => {
  const filters = {
    neighborhood: "Jardim Santos Dumont",
    sector: "Lavanderias",
    minimum: 88.5,
  };
  assert.equal(filterScenarios(filters).length, 1);
  assert.deepEqual(filterScenarios({ ...filters, minimum: 89 }), []);
});

test("filtra setores em bairros diferentes", () => {
  assert.equal(filterScenarios({ sector: "Saúde" }).length, 2);
});
