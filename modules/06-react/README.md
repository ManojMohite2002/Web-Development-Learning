[Web Development](../../README.md) / 06

# State and derived totals

**Why store the rows and filter separately?**

Rows are the source data. A filter derives the visible selection and total during rendering. Removing a row by ID avoids deleting other purchases with the same label.

[Inspect projects/expenses/app.jsx](../../projects/expenses/app.jsx)

### Try it

Add two entries with the same name under different categories. Filter to one, remove it, then show All.

---

[← Previous](../05-fetch/README.md) · [All lessons](../../README.md) · [Next →](../07-storage/README.md)
