import test from 'node:test';
import assert from 'node:assert/strict';

import {
  buildSchedule,
  formatMoney,
  monthlyPayment,
  payoffMonths,
  round2,
  summarize,
  validateInput,
  yearlySummary,
} from './loan.js';

test('القسط: ١٠٠٬٠٠٠ على ١٢٪ لمدة ١٢ شهر = ٨٬٨٨٤٫٨٨', () => {
  assert.equal(monthlyPayment(100000, 12, 12), 8884.88);
});

test('القسط: ١٢٠٬٠٠٠ على ١٢٪ لمدة ١٢ شهر = ١٠٬٦٦١٫٨٥', () => {
  assert.equal(monthlyPayment(120000, 12, 12), 10661.85);
});

test('القسط بنسبة صفر = المبلغ على عدد الشهور', () => {
  assert.equal(monthlyPayment(120000, 0, 12), 10000);
  assert.equal(monthlyPayment(50000, 0, 10), 5000);
});

test('مدخلات غلط بترجع صفر', () => {
  assert.equal(monthlyPayment(0, 10, 12), 0);
  assert.equal(monthlyPayment(1000, 10, 0), 0);
});

test('الجدول: ١٢ صف والمجموع بيرجع للمبلغ', () => {
  const schedule = buildSchedule({ principal: 100000, annualRate: 12, months: 12 });
  assert.equal(schedule.length, 12);
  const totalPrincipal = schedule.reduce((sum, row) => sum + row.principal, 0);
  assert.ok(Math.abs(totalPrincipal - 100000) < 1, `مجموع الأصل ${totalPrincipal}`);
  assert.equal(schedule[schedule.length - 1].balance, 0);
});

test('الجدول: الفايدة صفر لما النسبة صفر', () => {
  const schedule = buildSchedule({ principal: 24000, annualRate: 0, months: 24 });
  assert.equal(schedule.reduce((sum, row) => sum + row.interest, 0), 0);
  assert.equal(schedule[0].principal, 1000);
});

test('الجدول: الفايدة بتقل والأصل بيزيد', () => {
  const schedule = buildSchedule({ principal: 50000, annualRate: 18, months: 12 });
  assert.ok(schedule[0].interest > schedule[11].interest);
  assert.ok(schedule[0].principal < schedule[11].principal);
});

test('ملخص: إجمالي الفوايد والمبلغ الكلي', () => {
  const result = summarize({ principal: 100000, annualRate: 12, months: 12 });
  assert.equal(result.payment, 8884.88);
  assert.equal(result.totalPaid, 106618.53);
  assert.equal(result.totalInterest, 6618.53);
});

test('ملخص: الدفعة الأولى بتقلل المبلغ الممول', () => {
  const withDown = summarize({ principal: 100000, annualRate: 12, months: 12, downPayment: 20000 });
  assert.equal(withDown.amount, 80000);
  assert.equal(withDown.downPayment, 20000);
  assert.ok(withDown.payment < 8884.88);
  assert.equal(withDown.totalCost, round2(20000 + withDown.totalPaid));
});

test('ملخص: دفعة أولى أكبر من المبلغ بتتحدد بالمبلغ', () => {
  const result = summarize({ principal: 10000, annualRate: 10, months: 6, downPayment: 50000 });
  assert.equal(result.downPayment, 10000);
  assert.equal(result.amount, 0);
  assert.equal(result.payment, 0);
});

test('ملخص: مدة صفر مابتكسرش', () => {
  const result = summarize({ principal: 10000, annualRate: 10, months: 0 });
  assert.equal(result.payment, 0);
  assert.deepEqual(result.schedule, []);
});

test('الملخص السنوي بيجمع صح', () => {
  const schedule = buildSchedule({ principal: 120000, annualRate: 0, months: 24 });
  const years = yearlySummary(schedule);
  assert.equal(years.length, 2);
  assert.equal(years[0].payment, 60000);
  assert.equal(years[1].principal, 60000);
});

test('payoffMonths بيرجع عدد الصفوف', () => {
  const schedule = buildSchedule({ principal: 10000, annualRate: 12, months: 6 });
  assert.equal(payoffMonths(schedule), schedule.length);
});

test('formatMoney بأرقام عربية', () => {
  assert.equal(formatMoney(8884.88), '٨٬٨٨٤٫٨٨ ج.م');
});

test('validateInput بيرفض الغلط ويقبل الصح', () => {
  assert.ok(validateInput({ principal: 0, annualRate: 10, months: 12 }).length > 0);
  assert.ok(validateInput({ principal: 1000, annualRate: -1, months: 12 }).length > 0);
  assert.ok(validateInput({ principal: 1000, annualRate: 10, months: 0 }).length > 0);
  assert.ok(validateInput({ principal: 1000, annualRate: 10, months: 12, downPayment: 1000 }).length > 0);
  assert.deepEqual(validateInput({ principal: 1000, annualRate: 10, months: 12 }), []);
});
