[Web Development](../../README.md) / 01

# Browser requests

**Open the lab with npm start and inspect the Network panel. Why does the weather page request a second file after its script loads?**

The server supplies HTML first. The script then fetches cities.json for the chart. Reload the page with the Network panel open and find both requests.

[Inspect index.html](../../index.html)

### Try it

A missing data file can leave the page shell intact. Test this with the retry exercise.

---

[All lessons](../../README.md) · [Next →](../02-html/README.md)
