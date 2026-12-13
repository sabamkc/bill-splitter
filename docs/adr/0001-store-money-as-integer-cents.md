# 0001: Store money as integer cents

- **Status:** Accepted
- **Date:** 2026-12-13

## Context

Binary floating point cannot represent most decimal amounts exactly. For example, `0.1 + 0.2` gives `0.30000000000000004`. A bill split has to add up to the exact total, and rounding errors would show up as missing or extra cents.

## Decision

- All amounts are integer **cents**, held in a branded `Cents` type (`src/lib/money.ts`).
- The tip is rounded **half up** to the nearest cent.
- The total is divided into whole-cent shares. Leftover cents go to the first people, so the shares differ by at most one cent and always sum to the exact total.
- Amounts are typed as dollars with up to two decimal places. The parser rejects negatives, thousands separators and extra decimals rather than guessing (`src/lib/parseAmount.ts`).
- Currency is **USD only** for version 0.1.0.

## Consequences

- Arithmetic is integer-only and easy to test exhaustively.
- Conversion to dollars happens only at display time, through `Intl.NumberFormat`.
- Supporting other currencies needs a new decision. Some currencies have no minor unit (for example JPY) and others use three decimals.
- Ambiguous input produces a clear error message. The user is never silently corrected.
