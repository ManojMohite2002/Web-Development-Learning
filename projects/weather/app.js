import {temperature} from './temperature.js';

const city = document.querySelector('#city');
const unit = document.querySelector('#unit');
const forecast = document.querySelector('#forecast');
const retry = document.querySelector('#retry');
let cities;

function render() {
  const days = cities[city.value];
  const format = n => temperature(n, unit.value) + unit.value;
  const heading = document.createElement('h2');
  heading.textContent = city.value + ' · Five-day highs';
  const chart = document.createElement('div');
  chart.className = 'chart';
  days.forEach((n, i) => {
    const bar = document.createElement('div');
    bar.style.height = (n * 4 + 36) + 'px';
    bar.textContent = 'D' + (i + 1) + ' ' + format(n);
    chart.append(bar);
  });
  forecast.replaceChildren(heading, chart);
}

async function load() {
  retry.hidden = true;
  forecast.textContent = 'Loading forecast…';
  try {
    const response = await fetch('./cities.json');
    if (!response.ok) throw Error('Forecast unavailable');
    cities = await response.json();
    city.replaceChildren(...Object.keys(cities).map(name => new Option(name, name)));
    render();
    city.disabled = false;
  } catch {
    forecast.textContent = 'Unable to load sample data.';
    retry.hidden = false;
  }
}
city.onchange = render;
unit.onchange = () => { if (!city.disabled) render(); };
retry.onclick = load;
load();
