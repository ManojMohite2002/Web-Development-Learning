![Web Development by Manoj Mohite](assets/banners/web.svg)

<div align="center">

[![Checks](https://github.com/ManojMohite2002/Web-Development-Learning/actions/workflows/web.yml/badge.svg)](https://github.com/ManojMohite2002/Web-Development-Learning/actions/workflows/web.yml) &nbsp; **HTML / CSS / React** &nbsp; · &nbsp; [**Explore the expanded guide →**](GUIDE.md)

</div>

<div align="center">

**14 lessons** &nbsp; / &nbsp; **5 interactive projects** &nbsp; / &nbsp; **14 unit tests** &nbsp; / &nbsp; **5 browser tests**

[Roadmap](ROADMAP.md) · [Exercises](exercises/README.md) · [Reference](resources/README.md) · [Add a lesson](CONTRIBUTING.md)

</div>

## Try the labs

Use Node.js 22 and npm from the repository root.

```sh
npm ci
npm start
```

Open [localhost:4173](http://127.0.0.1:4173/). Stop with Ctrl+C and restart after editing source files. All demos start without external accounts or API keys.

| Project | Start here | What to watch |
| --- | --- | --- |
| [Weather atlas](projects/weather/README.md) · JavaScript | Choose Mumbai and switch to Fahrenheit | Five bars redraw from local sample data |
| [Expense ledger](projects/expenses/README.md) · React | Add a purchase, filter and reload | Saved rows return while the filter resets |

These new exercises revisit my weather app and expense tracker.

[Explore the workshop page, trip planner, portfolio and six additional lessons](GUIDE.md)

## Learning path

| Lesson | Question |
| --- | --- |
| [01 · Browser requests](modules/01-web-fundamentals/README.md) | Open the lab with npm start and inspect the Network panel. Why does the weather page request a second file after its script loads? |
| [02 · Labels and landmarks](modules/02-html/README.md) | How can a test find a dropdown without using its ID? |
| [03 · Responsive grids](modules/03-css/README.md) | How do two cards become one column on a narrow screen? |
| [04 · DOM events](modules/04-javascript/README.md) | What happens when only the temperature unit changes? |
| [05 · Asynchronous JSON](modules/05-fetch/README.md) | Why check response.ok before reading the body? |
| [06 · State and derived totals](modules/06-react/README.md) | Why store the rows and filter separately? |
| [07 · Local persistence](modules/07-storage/README.md) | What survives a reload? |
| [08 · Browser checks](modules/08-testing/README.md) | Where should a conversion error be diagnosed? |

## Verify changes

Stop the local server first. Playwright starts its own server on port 4173.

```sh
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

[Unit tests](tests/unit.test.js) · [Browser scenarios](tests/browser.spec.js)

## Learning library

[Java Learning](https://github.com/ManojMohite2002/Java-Learning) · [Spring Framework Learning](https://github.com/ManojMohite2002/Spring-Framework-Learning) · [JavaScript Mini Projects](https://github.com/ManojMohite2002/JavaScript-Mini-Projects) · [SQL Learning](https://github.com/ManojMohite2002/SQL-Learning) · [Computer Science Fundamentals](https://github.com/ManojMohite2002/Computer-Science-Fundamentals)

[Manoj Mohite](https://github.com/ManojMohite2002) · [NetSuite field notes](https://github.com/ManojMohite2002/NetSuite-Learning)

### Credits and reuse

This collection contains AI-assisted teaching examples and exercises revisiting earlier personal projects. It uses fictional scenarios. The [MIT License](LICENSE-CODE.txt) applies to original source code, tests and scripts only. Standalone lessons, prose, datasets and artwork are excluded. Dependencies retain their own licenses.
