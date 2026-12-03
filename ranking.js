(function () {
  "use strict";

  const scenarios = [
    { neighborhood: "Jardim Santos Dumont", sector: "Saúde", score: 92.3 },
    { neighborhood: "Jundiapeba", sector: "Saúde", score: 91.2 },
    { neighborhood: "Jardim Aeroporto", sector: "Financeiro e lotérica", score: 90.6 },
    { neighborhood: "Jardim Santos Dumont", sector: "Lavanderias", score: 88.5 },
    { neighborhood: "Vila Brasileira", sector: "Lavanderias", score: 87.0 },
    { neighborhood: "Vila Brasileira", sector: "Tecnologia e reparos", score: 85.7 },
  ];

  function filterScenarios({ neighborhood = "", sector = "", minimum = 0 } = {}) {
    return scenarios.filter((scenario) =>
      (!neighborhood || scenario.neighborhood === neighborhood) &&
      (!sector || scenario.sector === sector) &&
      scenario.score >= minimum
    ).sort((left, right) => right.score - left.score);
  }

  if (typeof module !== "undefined") {
    module.exports = { filterScenarios };
    return;
  }

  const form = document.querySelector("form");
  const tableBody = document.querySelector("tbody");
  const status = document.getElementById("results-status");
  const formatter = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1 });

  for (const filter of ["neighborhood", "sector"]) {
    const values = [...new Set(scenarios.map((scenario) => scenario[filter]))];
    values.sort((left, right) => left.localeCompare(right, "pt-BR"));
    for (const value of values) {
      form.elements.namedItem(filter).add(new Option(value, value));
    }
  }

  function render() {
    const data = new FormData(form);
    const minimum = Number(data.get("minimum"));
    const filtered = filterScenarios({
      neighborhood: data.get("neighborhood"),
      sector: data.get("sector"),
      minimum,
    });

    tableBody.replaceChildren();
    for (const scenario of filtered) {
      const row = tableBody.insertRow();
      row.insertCell().textContent = scenario.neighborhood;
      row.insertCell().textContent = scenario.sector;
      row.insertCell().textContent = formatter.format(scenario.score);
    }

    if (!filtered.length) {
      status.textContent = "Nenhum cenário corresponde aos filtros.";
    } else if (filtered.length === 1) {
      status.textContent = "1 cenário encontrado.";
    } else {
      status.textContent = filtered.length + " cenários encontrados.";
    }
  }

  form.addEventListener("input", render);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    render();
  });
  form.addEventListener("reset", () => queueMicrotask(render));
  render();
}());
