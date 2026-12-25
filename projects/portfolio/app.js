const routes = {
  frontend: [['Weather atlas','../weather/'],['Expense ledger','../expenses/']],
  backend: [['Spring Framework','https://github.com/ManojMohite2002/Spring-Framework-Learning'],['Java','https://github.com/ManojMohite2002/Java-Learning']]
};
function render() {
  const data = location.hash === '#backend' ? routes.backend : routes.frontend;
  document.querySelector('section').replaceChildren(...data.map(([name, url]) => {
    const link = document.createElement('a');
    link.textContent = name + ' ↗';
    link.href = url;
    link.className = 'card';
    return link;
  }));
}
window.addEventListener('hashchange', render);
render();
