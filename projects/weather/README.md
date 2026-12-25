[Home](../../README.md) / JavaScript

# Weather atlas

Run npm start at the root and visit [the dashboard](http://127.0.0.1:4173/projects/weather/). The forecast uses fictional five-day highs from [cities.json](cities.json). No network provider or location permission is required.

Follow [load and render](app.js) to see the request, error state and retry button. Switching units changes the rounded labels while keeping the same chart proportions. [Temperature conversion](temperature.js) is tested separately.

**Challenge** · Add a fourth city with five values. Confirm it appears without editing the HTML.

The live button optionally requests five highs from Open-Meteo using fixed city coordinates. It does not request device location. The automated test uses a simulated reply.
