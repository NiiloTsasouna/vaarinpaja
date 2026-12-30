const translations = [...document.querySelectorAll("main > article[lang]")];
const pageTitle = document.title;

function showLanguage() {
  const language = location.hash.slice(1).toLowerCase();
  const active = translations.find(article => article.lang === language) ?? translations[0];
  for (const article of translations) {
    article.hidden = article !== active;
  }
  document.documentElement.lang = active.lang;
  const heading = active.querySelector("h1").textContent;
  const product = active.querySelector(".product")?.textContent;
  document.title = product ? `${heading} · ${product}` : heading || pageTitle;
  window.scrollTo(0, 0);
}

showLanguage();
window.addEventListener("hashchange", showLanguage);
