import { formatMoney, round2, summarize, validateInput, yearlySummary } from './loan.js';

const $ = (id) => document.getElementById(id);

function num(id) {
  return Number($(id).value) || 0;
}

function render() {
  const input = {
    principal: num('principal'),
    downPayment: num('down'),
    annualRate: num('rate'),
    months: Math.trunc(num('months')),
  };

  const errorBox = $('error');
  const problems = validateInput(input);
  if (problems.length) {
    errorBox.hidden = false;
    errorBox.textContent = problems.join(' · ');
    $('payment').textContent = '—';
    $('totals').textContent = '—';
    $('summary').textContent = '';
    $('schedule').textContent = '';
    $('chips').textContent = '';
    return;
  }
  errorBox.hidden = true;
  errorBox.textContent = '';

  const result = summarize(input);
  $('payment').textContent = formatMoney(result.payment);
  $('totals').textContent = `${result.months} شهر · إجمالي المدفوع ${formatMoney(result.totalPaid)}`;

  const rows = [
    ['المبلغ الممول', formatMoney(result.amount)],
    ...(result.downPayment > 0 ? [['الدفعة الأولى', formatMoney(result.downPayment)]] : []),
    ['إجمالي الفوايد', formatMoney(result.totalInterest)],
    ['إجمالي المدفوع للتمويل', formatMoney(result.totalPaid)],
    ['التكلفة الكلية', formatMoney(result.totalCost)],
  ];

  const summary = $('summary');
  summary.textContent = '';
  for (const [label, value] of rows) {
    const tr = document.createElement('tr');
    const td1 = document.createElement('td');
    td1.textContent = label;
    const td2 = document.createElement('td');
    td2.className = 'num';
    td2.textContent = value;
    tr.append(td1, td2);
    summary.append(tr);
  }

  const body = $('schedule');
  body.textContent = '';
  for (const row of result.schedule) {
    const tr = document.createElement('tr');
    for (const [value, className] of [
      [String(row.month), ''],
      [formatMoney(row.payment), 'num'],
      [formatMoney(row.interest), 'num'],
      [formatMoney(row.principal), 'num'],
      [formatMoney(row.balance), 'num'],
    ]) {
      const td = document.createElement('td');
      if (className) td.className = className;
      td.textContent = value;
      tr.append(td);
    }
    body.append(tr);
  }

  const chips = $('chips');
  chips.textContent = '';
  const years = yearlySummary(result.schedule);
  const extra = [
    ['نسبة الفايدة من المبلغ', result.amount > 0 ? `${round2((result.totalInterest / result.amount) * 100)}%` : '0%'],
    ['عدد السنوات', String(years.length)],
  ];
  for (const [label, value] of extra) {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = `${label}: ${value}`;
    chips.append(chip);
  }
}

for (const id of ['principal', 'down', 'rate', 'months']) {
  $(id).addEventListener('input', render);
  $(id).addEventListener('change', render);
}

render();
