const fs = require('fs');
const { parse } = require('csv-parse/sync');

const input = fs.readFileSync('/data/data.csv', 'utf8');
const records = parse(input, { columns: true, skip_empty_lines: true });

if (records.length === 0) {
  console.error('CSV is empty');
  process.exit(1);
}

const columns = Object.keys(records[0]);
const numericStats = {};
const categoricalStats = {};

for (const column of columns) {
  const rawValues = records.map((record) => record[column]);
  const numericValues = rawValues
    .map((value) => Number.parseFloat(value))
    .filter((value) => !Number.isNaN(value));

  if (numericValues.length === rawValues.length) {
    numericStats[column] = {
      count: numericValues.length,
      min: Math.min(...numericValues).toFixed(2),
      max: Math.max(...numericValues).toFixed(2),
      mean: (numericValues.reduce((sum, value) => sum + value, 0) / numericValues.length).toFixed(2),
    };
  } else {
    const frequencies = {};
    for (const value of rawValues) {
      frequencies[value] = (frequencies[value] || 0) + 1;
    }
    categoricalStats[column] = frequencies;
  }
}

const numericRows = Object.entries(numericStats).map(([column, stats]) => `
  <tr>
    <td>${column}</td>
    <td>${stats.count}</td>
    <td>${stats.min}</td>
    <td>${stats.max}</td>
    <td>${stats.mean}</td>
  </tr>`).join('');

const numericTable = `
  <h2>Numeric columns</h2>
  <table>
    <thead>
      <tr>
        <th>Column</th>
        <th>Count</th>
        <th>Min</th>
        <th>Max</th>
        <th>Mean</th>
      </tr>
    </thead>
    <tbody>${numericRows || '<tr><td colspan="5">No numeric columns</td></tr>'}</tbody>
  </table>`;

const categoricalTables = Object.entries(categoricalStats).map(([column, frequencies]) => {
  const rows = Object.entries(frequencies)
    .sort((left, right) => right[1] - left[1])
    .map(([value, count]) => `<tr><td>${value}</td><td>${count}</td></tr>`)
    .join('');

  return `
  <h2>Column: ${column}</h2>
  <table>
    <thead>
      <tr>
        <th>Value</th>
        <th>Count</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>`;
}).join('');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Data report</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      max-width: 900px;
      margin: 0 auto;
      padding: 32px;
      color: #222;
    }
    table {
      border-collapse: collapse;
      width: 100%;
      margin-bottom: 32px;
    }
    th,
    td {
      border: 1px solid #ccc;
      padding: 8px 12px;
      text-align: left;
    }
    th {
      background: #f0f0f0;
    }
    h1 {
      color: #333;
    }
    h2 {
      color: #555;
      margin-top: 32px;
    }
  </style>
</head>
<body>
  <h1>Data report</h1>
  <p>Total rows: <strong>${records.length}</strong></p>
  ${numericTable}
  ${categoricalTables}
</body>
</html>`;

fs.writeFileSync('/data/report.html', html);
console.log('Report saved: /data/report.html');

