# المساهمة · Contributing

- بلاغ حسابي: اكتب المبلغ والنسبة والمدة، والقسط اللي ظهر، والقسط الصح.
- الحساب في `loan.js`؛ أي تغيير لازم يبقى معاه اختبار بأرقام محسوبة بالإيد، واختبار إن مجموع الأصل بيرجع للمبلغ.
- شغّل `node --test` قبل أي Pull Request.
- مفيش مكتبات خارجية ولا خطوة بناء.

- Math bug: include the amount, rate and term, the payment you got, and the correct one.
- The maths lives in `loan.js`; every change needs a test with hand-calculated numbers, plus a test that the schedule's principal sums back to the amount.
- Run `node --test` before a pull request.
- No external dependencies, no build step.
