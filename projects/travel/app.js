const input = document.querySelector('input');
const trips = [['Pune',3000,'Museums'],['Mysuru',5500,'Architecture'],['Kochi',8500,'Coast']];
function render() {
  document.querySelector('output').textContent = '₹' + input.value;
  const cards = trips.filter(([,cost]) => cost <= input.valueAsNumber).map(([city,cost,theme]) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.textContent = city + ' · ' + theme + ' · ₹' + cost;
    return card;
  });
  document.querySelector('section').replaceChildren(...(cards.length ? cards : ['No matching trips']));
}
input.oninput = render;
render();
