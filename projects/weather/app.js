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

const live = document.querySelector('#live');
const source = document.querySelector('#source');
const coordinates = {Pune:[18.52,73.86], Mumbai:[19.08,72.88], Bengaluru:[12.97,77.59]};
const liveCities = new Set();
city.onchange = () => {
  render();
  source.textContent = liveCities.has(city.value) ? 'Live forecast · Open-Meteo' : 'Sample data';
};
live.onclick = async () => {
  if (city.disabled) return;
  const name = city.value;
  const [lat,lon] = coordinates[name];
  source.textContent = 'Loading forecast…';
  city.disabled = live.disabled = true;
  try {
    const query = new URLSearchParams({latitude:lat,longitude:lon,forecast_days:5,
      daily:'temperature_2m_max',timezone:'auto'});
    const response = await fetch('https://api.open-meteo.com/v1/forecast?' + query,
      {signal:AbortSignal.timeout(10000)});
    if (!response.ok) throw Error();
    const highs = (await response.json()).daily.temperature_2m_max;
    if (highs.length !== 5 || !highs.every(Number.isFinite)) throw Error();
    cities[name] = highs;
    liveCities.add(name);
    source.textContent = 'Live forecast · Open-Meteo';
  } catch {
    source.textContent = 'Live update failed. Showing ' + (liveCities.has(name) ? 'previous forecast.' : 'sample data.');
  } finally {
    city.disabled = live.disabled = false;
    render();
  }
};
