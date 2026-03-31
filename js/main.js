const API_URL = 'http://localhost:5000/api/appliances';

function fetchAppliances() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      const table = document.getElementById('appliancesTable');
      if(!table) return;
      table.innerHTML = '<tr><th>Name</th><th>Voltage</th><th>Current</th><th>Hours</th><th>Power(W)</th><th>Energy(kWh)</th><th>Cost($)</th></tr>';
      data.forEach(a => {
        const row = table.insertRow();
        row.innerHTML = `<td>${a.name}</td><td>${a.voltage}</td><td>${a.current}</td><td>${a.hours}</td><td>${a.power}</td><td>${a.energy.toFixed(2)}</td><td>${a.cost.toFixed(2)}</td>`;
      });
    });
}

const btn = document.getElementById('addApplianceBtn');
if(btn) {
  btn.addEventListener('click', () => {
    const name = document.getElementById('name').value;
    const voltage = parseFloat(document.getElementById('voltage').value);
    const current = parseFloat(document.getElementById('current').value);
    const hours = parseFloat(document.getElementById('hours').value);
    fetch(API_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({name, voltage, current, hours})
    }).then(res => res.json())
      .then(_ => fetchAppliances());
  });
}

// For Reports page
const reportContainer = document.getElementById('reportContainer');
if(reportContainer){
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      let html = '<ul>';
      data.forEach(a => {
        html += `<li>${a.name}: Energy ${a.energy.toFixed(2)} kWh, Cost $${a.cost.toFixed(2)}</li>`;
      });
      html += '</ul>';
      reportContainer.innerHTML = html;
    });
}

fetchAppliances();
