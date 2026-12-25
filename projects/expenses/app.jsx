import {useState, useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {paise, total} from './money.js';

const key = 'mm.expenses.v1';
const categories = ['Food', 'Travel', 'Other'];
const currency = new Intl.NumberFormat('en-IN', {style:'currency', currency:'INR'});
const money = n => currency.format(n / 100);

function initialRows() {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data.filter(row => row && typeof row.title === 'string'
      && Number.isSafeInteger(row.amount) && categories.includes(row.category)) : [];
  } catch { return []; }
}

function Ledger() {
  const [rows, setRows] = useState(initialRows);
  const [filter, setFilter] = useState('All');
  const [message, setMessage] = useState('');
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(rows)); }
    catch { setMessage('Storage unavailable. This session only.'); }
  }, [rows]);

  function add(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const title = fields.get('title').trim();
    const amount = paise(fields.get('amount'));
    if (!title || !amount) {
      setMessage('Enter a title and a positive amount with up to seven digits and two decimals.');
      return;
    }
    const row = {month:fields.get('month'),id: crypto.randomUUID(), title, amount, category: fields.get('category')};
    setRows(old => [row, ...old]);
    setFilter('All');
    setMessage('');
    form.reset();
  }

  const visible = rows.filter(row => filter === 'All' || row.category === filter);
  const summary = new Map();
  for (const row of visible) {
    const month = row.month || 'Earlier entries';
    summary.set(month, (summary.get(month) || 0) + row.amount);
  }
  const largest = Math.max(1, ...summary.values());
  return <>
    <form onSubmit={add} className="controls">
      <label>Purchase<input name="title" required maxLength="48" placeholder="Train ticket" /></label>
      <label>Amount (₹)<input name="amount" inputMode="decimal" required placeholder="120.50" /></label>
      <label>Category<select name="category">{categories.map(c => <option key={c}>{c}</option>)}</select></label>
      <label>Month<input name="month" type="month" required defaultValue={new Date().toISOString().slice(0,7)} /></label>
      <button>Add expense</button>
    </form>
    <p role="alert">{message}</p>
    <section className="card">
      <label>Show<select value={filter} onChange={e => setFilter(e.target.value)}>
        {['All', ...categories].map(c => <option key={c}>{c}</option>)}
      </select></label>
      <h2 aria-live="polite">{filter} · {money(total(visible))}</h2>
      {[...summary].sort().reverse().map(([month,sum]) =>
        <div className="entry" key={month}><strong>{month}</strong>
          <meter aria-label={month} max={largest} value={sum} />{money(sum)}</div>)}
      {!visible.length && <p>No matching expenses.</p>}
      {visible.map(row => <div key={row.id} className="entry">
        <span>{row.title} · {row.category} · {row.month}</span><strong>{money(row.amount)}</strong>
        <button aria-label={'Remove ' + row.title} onClick={() => setRows(old => old.filter(x => x.id !== row.id))}>Remove</button>
      </div>)}
    </section>
  </>;
}

createRoot(document.querySelector('#root')).render(<Ledger />);
