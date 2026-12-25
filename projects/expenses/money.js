export function paise(text) {
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(text)) return 0;
  const [whole, fraction = ''] = text.split('.');
  return Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
}

export function total(rows) {
  return rows.reduce((sum, row) => sum + row.amount, 0);
}
