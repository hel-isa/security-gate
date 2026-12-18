async function loadDashboard() {
  const response = await fetch('dashboard-data.json');
  const data = await response.json();

  document.getElementById('repo').textContent = `Repository: ${data.repo}`;
  document.getElementById('scan-date').textContent = `Latest scan date: ${data.summary.latest_scan_date}`;

  const summaryCards = document.getElementById('summary-cards');
  const summary = data.summary;

  const counts = [
    ['Total Findings', summary.total_findings],
    ['Secrets Findings', summary.secrets_findings_count],
    ['Vulnerable Dependencies', summary.vulnerable_dependencies_count],
    ['SBOM Generated', summary.sbom_generated ? 'Yes' : 'No'],
  ];
  const breakdowns = [
    ['By Tool', summary.findings_by_tool || {}],
    ['By Severity', summary.findings_by_severity || {}],
  ];

  // Scanner output can contain attacker-controlled text (file names, messages),
  // so everything is written with textContent, never innerHTML.
  const addCard = (title) => {
    const card = document.createElement('article');
    card.className = 'card';
    const heading = document.createElement('h3');
    heading.textContent = title;
    card.appendChild(heading);
    summaryCards.appendChild(card);
    return card;
  };

  counts.forEach(([title, value]) => {
    const p = document.createElement('p');
    p.textContent = String(value);
    addCard(title).appendChild(p);
  });

  breakdowns.forEach(([title, values]) => {
    const list = document.createElement('ul');
    list.className = 'breakdown';
    const entries = Object.entries(values).sort((a, b) => b[1] - a[1]);
    if (entries.length === 0) {
      const li = document.createElement('li');
      li.textContent = 'None';
      list.appendChild(li);
    }
    for (const [label, count] of entries) {
      const li = document.createElement('li');
      const name = document.createElement('span');
      name.textContent = label;
      const value = document.createElement('strong');
      value.textContent = String(count);
      li.append(name, value);
      list.appendChild(li);
    }
    addCard(title).appendChild(list);
  });

  const tbody = document.getElementById('findings-body');
  for (const item of data.findings) {
    const row = document.createElement('tr');
    for (const value of [item.tool, item.category, item.severity, item.title, item.file, item.line, item.rule_id]) {
      const cell = document.createElement('td');
      cell.textContent = value === undefined || value === null ? '' : String(value);
      row.appendChild(cell);
    }
    tbody.appendChild(row);
  }
}

loadDashboard().catch((error) => {
  console.error('Failed to load dashboard data', error);
});
