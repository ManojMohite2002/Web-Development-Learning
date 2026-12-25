[Web Development](../../README.md) / 05

# Asynchronous JSON

**Why check response.ok before reading the body?**

A 503 response can resolve fetch normally. The explicit check sends that response to the error handler, which exposes Retry.

[Inspect projects/weather/app.js](../../projects/weather/app.js)

### Try it

In the retry test, fail the first request and let the second through. Verify that Pune appears after Retry.

---

[← Previous](../04-javascript/README.md) · [All lessons](../../README.md) · [Next →](../06-react/README.md)
