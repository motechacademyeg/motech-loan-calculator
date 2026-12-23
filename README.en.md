# Mo Tech Loan Calculator

Know your monthly instalment, the total interest, and the full amortisation schedule — before you sign anything.

**[Live demo](https://motechacademyeg.github.io/motech-loan-calculator/)** — or download the repo and open `index.html`.

---

## The problem

Most people learn their monthly payment from a bank officer, or from a calculator that wants their details first.
The real problem is you cannot see the **total interest**, or how each payment splits between principal and interest over the years.

This tool shows all three: the payment, the total interest, and a month-by-month schedule (payment / interest / principal / balance).

## What it does

- **Amount and down payment**: enter the price and what you will pay up front; the rest is financed.
- **Rate and term**: any rate, any term in months.
- **Full schedule**: every month with its interest, principal and remaining balance; the final payment is adjusted so the balance lands on zero.
- **Helper numbers**: interest as a share of the financed amount, and the number of years.
- **Arabic numerals** with clear formatting.

## Usage

1. Enter the amount (or the price) and the down payment.
2. Enter the annual rate and the term.
3. Read the payment and the schedule — and check the total interest before deciding.

## Tests

```bash
node --test
```

15 tests on Node's built-in runner: the payment (100,000 at 12% over 12 months = 8,884.88, and 120,000 = 10,661.85),
a zero rate, bad input, **the schedule's principal summing back to the amount** (within a pound), the final balance reaching zero,
interest falling and principal rising over time, total interest, the down payment's effect, a down payment larger than the amount,
a zero term, the yearly summary, and currency formatting and input validation.

## Project layout

```
index.html     UI
app.js         Wiring and rendering
loan.js        The maths: payment, schedule, summary
loan.test.js   Tests
```

## Honest notes

- **The calculation is an estimate** using straight amortisation, not a binding financing offer. Banks compute their own way and may add
  admin fees, insurance and charges — all of which change the final number.
- **No fees, charges or insurance** are modelled: the tool computes interest only.
- **The rate is fixed** for the whole term; variable-rate financing is not supported.
- **No saving and no side-by-side offer comparison.**

## License

MIT.

## Contributing

Issues are welcome. Run `node --test` before a pull request.

**All tools in one place:** [Mo Tech tools hub](https://motechacademyeg.github.io/motech-tools/)

---

Part of the [Mo Tech tools program](https://github.com/motechacademyeg) — free, open-source tools for Arabic content.

**العربية:** [README.md](README.md)
