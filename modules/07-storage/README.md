[Web Development](../../README.md) / 07

# Local persistence

**What survives a reload?**

The state initializer reads JSON once. The effect saves rows after changes. The category filter is transient because it is never persisted.

[Inspect projects/expenses/app.jsx](../../projects/expenses/app.jsx)

### Try it

Change the filter and reload. Rows return and the filter resets. Use fictional purchases since browser storage is local, unencrypted application data.

---

[← Previous](../06-react/README.md) · [All lessons](../../README.md) · [Next →](../08-testing/README.md)
