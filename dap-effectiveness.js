document.addEventListener("DOMContentLoaded", () => {
  const state = {
    businessUnit: "All",
    application: "All",
    guideType: "All",
    effectivenessChart: null,
    aiEffectivenessChart: null
  };

  const data = [
    {
      guide: "CRM Forecast Submission Guide",
      application: "Salesforce CRM",
      unit: "Sales",
      type: "Walkthrough",
      users: 8200,
      completion: 82,
      beforeWorkflow: 54,
      afterWorkflow: 76,
      ticketReduction: 24,
      trainingHoursSaved: 3100,
      aiResolution: 54,
      escalationAvoidance: 38,
      productivityGain: 14,
      friction: "Forecast fields unclear",
      outcome: "+14% forecast completion"
    },
    {
      guide: "Purchase Order Approval Walkthrough",
      application: "Coupa Procurement",
      unit: "Procurement",
      type: "Walkthrough",
      users: 3900,
      completion: 74,
      beforeWorkflow: 48,
      afterWorkflow: 71,
      ticketReduction: 31,
      trainingHoursSaved: 2600,
      aiResolution: 61,
      escalationAvoidance: 44,
      productivityGain: 18,
      friction: "Approval path confusion",
      outcome: "-22% approval cycle time"
    },
    {
      guide: "Month-End Close Tooltip Pack",
      application: "SAP S/4HANA",
      unit: "Finance",
      type: "Tooltip",
      users: 6100,
      completion: 69,
      beforeWorkflow: 63,
      afterWorkflow: 79,
      ticketReduction: 18,
      trainingHoursSaved: 1900,
      aiResolution: 49,
      escalationAvoidance: 33,
      productivityGain: 11,
      friction: "Required data validation",
      outcome: "+16% task success"
    },
    {
      guide: "New Hire Onboarding Checklist",
      application: "Workday",
      unit: "HR",
      type: "Checklist",
      users: 42800,
      completion: 88,
      beforeWorkflow: 72,
      afterWorkflow: 86,
      ticketReduction: 29,
      trainingHoursSaved: 5200,
      aiResolution: 58,
      escalationAvoidance: 42,
      productivityGain: 12,
      friction: "Document upload steps",
      outcome: "-2.1 days to productivity"
    },
    {
      guide: "IT Ticket Self-Service Assistant",
      application: "ServiceNow ITSM",
      unit: "IT",
      type: "AI Assistant",
      users: 11800,
      completion: 81,
      beforeWorkflow: 61,
      afterWorkflow: 83,
      ticketReduction: 36,
      trainingHoursSaved: 3400,
      aiResolution: 72,
      escalationAvoidance: 51,
      productivityGain: 16,
      friction: "Knowledge article discovery",
      outcome: "-36% repetitive tickets"
    },
    {
      guide: "Copilot Responsible Usage Announcement",
      application: "Microsoft Copilot",
      unit: "Finance",
      type: "Announcement",
      users: 7400,
      completion: 57,
      beforeWorkflow: 38,
      afterWorkflow: 52,
      ticketReduction: 9,
      trainingHoursSaved: 900,
      aiResolution: 46,
      escalationAvoidance: 27,
      productivityGain: 8,
      friction: "Unclear AI use cases",
      outcome: "+8% productivity delta"
    }
  ];

  function $(id) {
    return document.getElementById(id);
  }

  function average(items, key) {
    if (!items.length) return 0;
    return Math.round(items.reduce((sum, item) => sum + item[key], 0) / items.length);
  }

  function sum(items, key) {
    return items.reduce((total, item) => total + item[key], 0);
  }

  function getFilteredData() {
    return data.filter(item => {
      const unitMatch = state.businessUnit === "All" || item.unit === state.businessUnit;
      const appMatch = state.application === "All" || item.application === state.application;
      const typeMatch = state.guideType === "All" || item.type === state.guideType;

      return unitMatch && appMatch && typeMatch;
    });
  }

  function setupApplicationFilter() {
    const apps = [...new Set(data.map(item => item.application))];
    $("applicationFilter").innerHTML = `
      <option value="All">All Applications</option>
      ${apps.map(app => `<option value="${app}">${app}</option>`).join("")}
    `;
  }

  function renderKPIs(filtered) {
    const before = average(filtered, "beforeWorkflow");
    const after = average(filtered, "afterWorkflow");
    const improvement = after - before;

    const kpis = [
      ["Guide Completion Rate", `${average(filtered, "completion")}%`, "Users completing guided flows", "good"],
      ["Workflow Success Improvement", `+${improvement} pts`, "Before vs after guidance", "good"],
      ["Support Ticket Reduction", `-${average(filtered, "ticketReduction")}%`, "Estimated reduction after DAP", "good"],
      ["Training Hours Saved", `${sum(filtered, "trainingHoursSaved").toLocaleString()}`, "Quarterly hours avoided", "good"],
      ["AI Resolution Rate", `${average(filtered, "aiResolution")}%`, "Issues solved without escalation", "warn"],
      ["Productivity Gain", `+${average(filtered, "productivityGain")}%`, "Measured assisted workflow impact", "good"]
    ];

    $("kpiGrid").innerHTML = kpis.map(kpi => `
      <article class="kpi-card">
        <span>${kpi[0]}</span>
        <strong>${kpi[1]}</strong>
        <small>${kpi[2]}</small>
        <div class="trend ${kpi[3]}">${kpi[3] === "good" ? "Improving" : "Watch"}</div>
      </article>
    `).join("");
  }

  function renderWorkflowFunnel(filtered) {
    const before = average(filtered, "beforeWorkflow");
    const after = average(filtered, "afterWorkflow");

    const steps = [
      ["Start workflow", 100, 100],
      ["Find required action", Math.max(20, before + 22), Math.max(20, after + 12)],
      ["Enter required fields", Math.max(20, before + 10), Math.max(20, after + 5)],
      ["Submit task", Math.max(20, before), Math.max(20, after)],
      ["Complete correctly", Math.max(20, before - 7), Math.max(20, after - 3)]
    ];

    $("workflowFunnel").innerHTML = steps.map(step => `
      <div class="funnel-row">
        <span>${step[0]}</span>
        <div class="bar">
          <i style="width:${step[1]}%"></i>
        </div>
        <strong>${step[1]}%</strong>
      </div>

      <div class="funnel-row">
        <span>After guidance</span>
        <div class="bar">
          <i style="width:${step[2]}%"></i>
        </div>
        <strong>${step[2]}%</strong>
      </div>
    `).join("");
  }

  function renderGuideTable(filtered) {
    $("guideTable").innerHTML = filtered.length ? filtered.map(item => `
      <tr>
        <td>${item.guide}</td>
        <td>${item.application}</td>
        <td>${item.type}</td>
        <td>${item.completion}%</td>
        <td>-${item.ticketReduction}%</td>
        <td>${item.trainingHoursSaved.toLocaleString()}</td>
        <td>${item.outcome}</td>
      </tr>
    `).join("") : `
      <tr>
        <td colspan="7">No guide data found for selected filters.</td>
      </tr>
    `;
  }

  function renderHotspots(filtered) {
    const hotspots = [...filtered].sort((a, b) => {
      const scoreA = (100 - a.completion) + (100 - a.afterWorkflow);
      const scoreB = (100 - b.completion) + (100 - b.afterWorkflow);
      return scoreB - scoreA;
    });

    $("hotspotList").innerHTML = hotspots.map(item => `
      <div class="app-item">
        <div class="app-item-top">
          <strong>${item.application}</strong>
          <span class="badge High">Friction</span>
        </div>
        <p>${item.friction}</p>
        <p>
          ${item.completion}% guide completion · ${item.afterWorkflow}% workflow success · 
          ${item.users.toLocaleString()} impacted users
        </p>
      </div>
    `).join("");
  }

  function renderExecutiveInsight(filtered) {
    const insightTitle = $("executiveInsightTitle");
    const insightText = $("executiveInsightText");
    const insightImpact = $("executiveInsightImpact");

    if (!insightTitle || !insightText || !insightImpact) {
      return;
    }

    if (!filtered.length) {
      insightTitle.innerText = "No selected data";
      insightText.innerText = "Adjust filters to see guidance effectiveness insights.";
      insightImpact.innerText = "No impact calculated";
      return;
    }

    const priority = [...filtered].sort((a, b) => {
      const scoreA = a.trainingHoursSaved + (a.ticketReduction * 100);
      const scoreB = b.trainingHoursSaved + (b.ticketReduction * 100);
      return scoreB - scoreA;
    })[0];

    insightTitle.innerText = priority.application;
    insightText.innerText =
      `${priority.guide} is generating measurable value, with ${priority.completion}% completion and ${priority.ticketReduction}% ticket reduction. Next step: scale the pattern to similar workflows in the same business unit.`;

    insightImpact.innerText =
      `${priority.trainingHoursSaved.toLocaleString()} training hours saved in Q1 2026`;
  }

  function destroyCharts() {
    if (state.effectivenessChart) state.effectivenessChart.destroy();
    if (state.aiEffectivenessChart) state.aiEffectivenessChart.destroy();

    state.effectivenessChart = null;
    state.aiEffectivenessChart = null;
  }

  function renderCharts(filtered) {
    if (typeof Chart === "undefined") return;

    destroyCharts();

    state.effectivenessChart = new Chart($("effectivenessChart"), {
      type: "bar",
      data: {
        labels: filtered.map(item => item.application),
        datasets: [
          {
            label: "Before guidance %",
            data: filtered.map(item => item.beforeWorkflow)
          },
          {
            label: "After guidance %",
            data: filtered.map(item => item.afterWorkflow)
          },
          {
            label: "Guide completion %",
            data: filtered.map(item => item.completion)
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            max: 100
          }
        }
      }
    });

    state.aiEffectivenessChart = new Chart($("aiEffectivenessChart"), {
      type: "radar",
      data: {
        labels: [
          "AI Resolution",
          "Escalation Avoidance",
          "Productivity Gain",
          "Guide Completion",
          "Workflow Success"
        ],
        datasets: [
          {
            label: "Selected scope",
            data: [
              average(filtered, "aiResolution"),
              average(filtered, "escalationAvoidance"),
              average(filtered, "productivityGain") * 4,
              average(filtered, "completion"),
              average(filtered, "afterWorkflow")
            ]
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            min: 0,
            max: 100
          }
        }
      }
    });
  }

  function renderDashboard() {
    const filtered = getFilteredData();

    renderKPIs(filtered);
    renderWorkflowFunnel(filtered);
    renderGuideTable(filtered);
    renderHotspots(filtered);
    renderExecutiveInsight(filtered);
    renderCharts(filtered);
  }

  function setupFilters() {
    $("businessUnitFilter").addEventListener("change", event => {
      state.businessUnit = event.target.value;
      renderDashboard();
    });

    $("applicationFilter").addEventListener("change", event => {
      state.application = event.target.value;
      renderDashboard();
    });

    $("guideTypeFilter").addEventListener("change", event => {
      state.guideType = event.target.value;
      renderDashboard();
    });

    $("resetFilters").addEventListener("click", () => {
      state.businessUnit = "All";
      state.application = "All";
      state.guideType = "All";

      $("businessUnitFilter").value = "All";
      $("applicationFilter").value = "All";
      $("guideTypeFilter").value = "All";

      renderDashboard();
    });
  }

  setupApplicationFilter();
  setupFilters();
  renderDashboard();
});