document.addEventListener("DOMContentLoaded", () => {
  const state = {
    businessUnit: "All",
    risk: "All",
    portfolioChart: null,
    heartChart: null,
    aiChart: null
  };

  const apps = [
    { name: "Salesforce CRM", unit: "Sales", adoption: 62, cost: 920, risk: "High", users: 8200, status: "Optimize", tickets: 420, waste: 620, aiAdoption: 38, productivity: 7, note: "Forecast submission has 38% workflow abandonment." },
    { name: "SAP S/4HANA", unit: "Finance", adoption: 79, cost: 1280, risk: "Medium", users: 6100, status: "High Value", tickets: 210, waste: 180, aiAdoption: 41, productivity: 8, note: "Month-end close workflows improved after guidance." },
    { name: "Workday", unit: "HR", adoption: 84, cost: 680, risk: "Low", users: 42800, status: "High Value", tickets: 380, waste: 110, aiAdoption: 47, productivity: 9, note: "High adoption, but onboarding still needs support." },
    { name: "Coupa Procurement", unit: "Procurement", adoption: 56, cost: 510, risk: "High", users: 3900, status: "Optimize", tickets: 510, waste: 410, aiAdoption: 44, productivity: 11, note: "PO approval friction is increasing support tickets." },
    { name: "ServiceNow ITSM", unit: "IT", adoption: 73, cost: 460, risk: "Medium", users: 11800, status: "Optimize", tickets: 260, waste: 120, aiAdoption: 69, productivity: 16, note: "High KB usage, but ticket deflection remains low." },
    { name: "Microsoft Copilot", unit: "Finance", adoption: 41, cost: 760, risk: "Medium", users: 7400, status: "Investigate", tickets: 180, waste: 530, aiAdoption: 41, productivity: 8, note: "High license cost with uneven adoption." },
    { name: "SurveyPlus", unit: "HR", adoption: 19, cost: 180, risk: "High", users: 900, status: "Retire", tickets: 95, waste: 180, aiAdoption: 12, productivity: 2, note: "Duplicate survey tooling with low active usage." },
    { name: "Jira", unit: "IT", adoption: 88, cost: 330, risk: "Low", users: 5200, status: "High Value", tickets: 130, waste: 45, aiAdoption: 52, productivity: 10, note: "Strong adoption and high workflow completion." }
  ];

  function $(id) {
    return document.getElementById(id);
  }

  function getFilteredApps() {
    return apps.filter(app => {
      const matchesUnit = state.businessUnit === "All" || app.unit === state.businessUnit;
      const matchesRisk = state.risk === "All" || app.risk === state.risk;
      return matchesUnit && matchesRisk;
    });
  }

  function average(items, key) {
    if (!items.length) return 0;
    return Math.round(items.reduce((sum, item) => sum + item[key], 0) / items.length);
  }

  function sum(items, key) {
    return items.reduce((total, item) => total + item[key], 0);
  }

  function renderKPIs(data) {
    const kpis = [
      ["Portfolio Adoption Score", `${average(data, "adoption")}/100`, "Average adoption across selected apps", "good"],
      ["License Waste Exposure", `€${sum(data, "waste").toLocaleString()}k`, "Estimated annualized waste", "bad"],
      ["Low Adoption Critical Apps", data.filter(a => a.adoption < 60 && a.risk !== "Low").length, "Low usage + medium/high risk", "warn"],
      ["Total Active Users", sum(data, "users").toLocaleString(), "Users across selected apps", "good"],
      ["Support Tickets", sum(data, "tickets").toLocaleString(), "Friction signal from ITSM", "warn"],
      ["Apps to Retire", data.filter(a => a.status === "Retire").length, "Low value or duplicate tools", "bad"]
    ];

    $("kpiGrid").innerHTML = kpis.map(kpi => `
      <article class="kpi-card">
        <span>${kpi[0]}</span>
        <strong>${kpi[1]}</strong>
        <small>${kpi[2]}</small>
        <div class="trend ${kpi[3]}">${kpi[3] === "good" ? "Healthy" : kpi[3] === "bad" ? "Action needed" : "Watch"}</div>
      </article>
    `).join("");
  }

  function renderApps(data) {
    $("appList").innerHTML = data.length ? data.map(app => `
      <div class="app-item">
        <div class="app-item-top">
          <strong>${app.name}</strong>
          <span class="badge ${app.risk}">${app.risk}</span>
        </div>
        <p>${app.unit} · ${app.users.toLocaleString()} users · ${app.adoption}% adoption · €${app.cost}k annual cost · ${app.status}</p>
        <p>${app.note}</p>
      </div>
    `).join("") : `<div class="empty-state">No applications match the selected filters.</div>`;
  }

  function renderActions(data) {
    const actions = data
      .filter(app => app.adoption < 70 || app.risk === "High" || app.waste > 250)
      .map(app => {
        let action = "Monitor adoption trend";
        if (app.status === "Retire") action = "Consolidate or retire application";
        else if (app.adoption < 60 && app.cost > 400) action = "Deploy contextual guidance and review licenses";
        else if (app.waste > 250) action = "Reduce unused licenses";
        else if (app.risk === "High") action = "Review compliance and process risk";

        return `
          <tr>
            <td>${app.risk === "High" ? "P1" : "P2"}</td>
            <td>${app.name}</td>
            <td>${app.adoption}% adoption · €${app.waste}k waste</td>
            <td>${action}</td>
            <td>€${app.waste}k opportunity</td>
            <td>${app.unit}</td>
          </tr>
        `;
      });

    $("actionTable").innerHTML = actions.length ? actions.join("") : `
      <tr>
        <td colspan="6">No priority actions for the selected filters.</td>
      </tr>
    `;
  }

  function renderWorkflow(data) {
    const base = average(data, "adoption");
    const workflow = [
      ["Open Application", Math.min(100, base + 20)],
      ["Start Core Workflow", Math.min(95, base + 8)],
      ["Complete Required Fields", Math.max(10, base - 4)],
      ["Submit / Approve Task", Math.max(10, base - 12)],
      ["Complete Workflow", Math.max(10, base - 18)]
    ];

    $("workflowFunnel").innerHTML = workflow.map(step => `
      <div class="funnel-row">
        <span>${step[0]}</span>
        <div class="bar"><i style="width:${step[1]}%"></i></div>
        <strong>${step[1]}%</strong>
      </div>
    `).join("");
  }

  function destroyCharts() {
    ["portfolioChart", "heartChart", "aiChart"].forEach(chart => {
      if (state[chart]) {
        state[chart].destroy();
        state[chart] = null;
      }
    });
  }

  function renderCharts(data) {
    if (typeof Chart === "undefined") return;

    destroyCharts();

    state.portfolioChart = new Chart($("portfolioMatrix"), {
      type: "bubble",
      data: {
        datasets: [{
          label: "Applications",
          data: data.map(app => ({
            x: app.adoption,
            y: app.cost,
            r: Math.max(8, app.users / 1400),
            label: app.name
          }))
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          tooltip: {
            callbacks: {
              label: ctx => `${ctx.raw.label}: ${ctx.raw.x}% adoption, €${ctx.raw.y}k cost`
            }
          }
        },
        scales: {
          x: { min: 0, max: 100, title: { display: true, text: "Adoption %" } },
          y: { title: { display: true, text: "Annual Cost (€k)" } }
        }
      }
    });

    state.heartChart = new Chart($("heartChart"), {
      type: "radar",
      data: {
        labels: ["Happiness", "Engagement", "Adoption", "Retention", "Task Success"],
        datasets: [{
          label: "Filtered Q1 2026",
          data: [
            Math.max(35, average(data, "adoption") - 3),
            Math.max(35, average(data, "adoption") - 8),
            average(data, "adoption"),
            Math.max(35, 100 - average(data, "waste") / 10),
            Math.max(35, average(data, "adoption") - 12)
          ]
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { r: { min: 0, max: 100 } }
      }
    });

    state.aiChart = new Chart($("aiChart"), {
      type: "bar",
      data: {
        labels: data.map(app => app.name),
        datasets: [
          { label: "AI adoption %", data: data.map(app => app.aiAdoption) },
          { label: "Productivity delta %", data: data.map(app => app.productivity) }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  function renderDashboard() {
    const data = getFilteredApps();
    renderKPIs(data);
    renderApps(data);
    renderWorkflow(data);
    renderActions(data);
    renderCharts(data);
  }

  function setupFilters() {
    $("businessUnitFilter").addEventListener("change", e => {
      state.businessUnit = e.target.value;
      renderDashboard();
    });

    $("riskFilter").addEventListener("change", e => {
      state.risk = e.target.value;
      renderDashboard();
    });

    $("resetFilters").addEventListener("click", () => {
      state.businessUnit = "All";
      state.risk = "All";

      $("businessUnitFilter").value = "All";
      $("riskFilter").value = "All";

      renderDashboard();
    });
  }

  setupFilters();
  renderDashboard();
});