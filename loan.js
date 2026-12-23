/* حسابات التمويل — منطق نقي. الحساب تقديري ومش عرض تمويل ملزم. */

export function round2(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.round((number + Number.EPSILON) * 100) / 100;
}

export function monthlyPayment(principal, annualRate, months) {
  const amount = Number(principal);
  const rate = Number(annualRate) / 100 / 12;
  const periods = Math.trunc(Number(months));
  if (!(amount > 0) || !(periods > 0)) return 0;
  if (!(rate > 0)) return round2(amount / periods);
  const factor = (1 + rate) ** -periods;
  return round2((amount * rate) / (1 - factor));
}

export function buildSchedule({ principal, annualRate, months }) {
  const amount = round2(principal);
  const periods = Math.trunc(Number(months));
  const rate = Number(annualRate) / 100 / 12;
  const payment = monthlyPayment(amount, annualRate, periods);

  const rows = [];
  let balance = amount;

  for (let month = 1; month <= periods; month += 1) {
    const interest = round2(balance * rate);
    let principalPart = round2(payment - interest);
    let paid = payment;

    if (month === periods || principalPart >= balance) {
      principalPart = round2(balance);
      paid = round2(principalPart + interest);
    }

    balance = round2(balance - principalPart);
    rows.push({
      month,
      payment: paid,
      interest,
      principal: principalPart,
      balance: Math.max(0, balance),
    });
    if (balance <= 0) break;
  }

  return rows;
}

export function summarize({ principal, annualRate, months, downPayment = 0 }) {
  const price = Number(principal) > 0 ? Number(principal) : 0;
  const down = Math.min(Math.max(Number(downPayment) || 0, 0), price);
  const amount = round2(price - down);
  const periods = Math.trunc(Number(months));
  const payment = monthlyPayment(amount, annualRate, periods);
  const schedule = amount > 0 && periods > 0 ? buildSchedule({ principal: amount, annualRate, months: periods }) : [];
  const totalPaid = round2(schedule.reduce((sum, row) => sum + row.payment, 0));
  const totalInterest = round2(schedule.reduce((sum, row) => sum + row.interest, 0));

  return {
    price: round2(price),
    downPayment: round2(down),
    amount: round2(amount),
    months: periods,
    payment,
    totalPaid,
    totalInterest,
    totalCost: round2(down + totalPaid),
    schedule,
  };
}

export function formatMoney(value, { currency = 'ج.م', arabicDigits = true } = {}) {
  const amount = round2(value);
  const [whole, fraction] = amount.toFixed(2).split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
  let text = `${grouped}٫${fraction}`;
  if (arabicDigits) text = text.replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)]);
  return `${text} ${currency}`;
}

export function validateInput({ principal, annualRate, months, downPayment = 0 }) {
  const problems = [];
  const price = Number(principal);
  const rate = Number(annualRate);
  const periods = Number(months);
  const down = Number(downPayment) || 0;

  if (!Number.isFinite(price) || price <= 0) problems.push('المبلغ لازم يكون أكبر من صفر');
  if (!Number.isFinite(rate) || rate < 0) problems.push('النسبة لازم تكون صفر أو أكثر');
  if (rate > 100) problems.push('النسبة كبيرة بشكل غير منطقي');
  if (!Number.isInteger(periods) || periods < 1) problems.push('المدة لازم تكون عدد شهور صحيح');
  if (periods > 480) problems.push('المدة أطول من ٤٠ سنة');
  if (down < 0) problems.push('الدفعة الأولى مابتكونش بالسالب');
  if (Number.isFinite(price) && down >= price) problems.push('الدفعة الأولى أكبر من المبلغ كله');
  return problems;
}

export function yearlySummary(schedule = []) {
  const years = [];
  for (const row of schedule) {
    const index = Math.floor((row.month - 1) / 12);
    if (!years[index]) years[index] = { year: index + 1, payment: 0, interest: 0, principal: 0, balance: 0 };
    years[index].payment = round2(years[index].payment + row.payment);
    years[index].interest = round2(years[index].interest + row.interest);
    years[index].principal = round2(years[index].principal + row.principal);
    years[index].balance = row.balance;
  }
  return years;
}

export function payoffMonths(schedule = []) {
  return schedule.length;
}
