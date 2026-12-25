[Home](../../README.md) / React

# Expense ledger

Run npm start at the root and visit [the ledger](http://127.0.0.1:4173/projects/expenses/). Add fictional purchases in rupees. For example, enter Lunch at 120.50 and Bus at 25. Filter to Travel after assigning Bus to that category.

[Money helpers](money.js) parse decimal text into integer paise before summing. [Ledger](app.jsx) saves rows under mm.expenses.v1 in this browser. Remove individual rows with their Remove buttons. Clearing site data also removes the saved rows.

**Challenge** · Add a summary grouped by category without saving an extra copy of the totals.
