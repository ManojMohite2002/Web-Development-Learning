[Home](../../README.md) · [Study guide](../../GUIDE.md)

# React, context and routing

Use props for explicit dependencies and context when distant components consume a shared value.

## Worked example

A theme provider might wrap the ledger with `<ThemeContext.Provider value={theme}>`. A descendant reads it with useContext. The portfolio independently demonstrates hash routing with hashchange.

## Try it

Why avoid storing filtered totals in Context?

<details><summary>Solution and interview takeaway</summary>

The values derive from rows. Computing them avoids a second source of truth.

</details>
