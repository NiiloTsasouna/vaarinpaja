# Vaarin paja 1.0.0 – toteutusraportti

Julkaistu ja tarkistettu 30.12.2026.

## Julkaisu

Sivustopaketti purettiin hakemistoon C:\Vaarinpaja. Julkaistut seitsemän HTML-tiedostoa, CSS, WebP-kuvitus ja .nojekyll vastaavat toimitettua ZIP-pakettia. ZIP-paketti jäi paikalliseksi. Sivuston sisältö, kuvitus ja ulkoasu säilyivät, ja tukisähköpostiosoite on edelleen lisäämättä.

Valmiiksi perustettu repositorio oli julkinen ja tyhjä. Sivustotiedostot vietiin main-haaran juureen [julkaisucommitissa](https://github.com/NiiloTsasouna/vaarinpaja/commit/ca6aa8a6d5426383e0afa34af04822fa11cdbcca) käyttäen NiiloTsasouna-tilin GitHub-noreply-osoitetta.

GitHub Pages otettiin käyttöön GitHub CLI:llä. Julkaisulähde on main-haaran juuri (/). Pages-julkaisu valmistui, HTTPS-pakko on käytössä ja HTTP-etusivu ohjautuu HTTPS-osoitteeseen tilakoodilla 301.

## Julkaistun sivuston tarkistukset

| Sivu | Osoite | HTTP |
| --- | --- | --- |
| Etusivu | [Avaa etusivu](https://niilotsasouna.github.io/vaarinpaja/) | 200 |
| Sovellukset | [Avaa sovellukset](https://niilotsasouna.github.io/vaarinpaja/sovellukset.html) | 200 |
| Vaarin lintukoulu | [Avaa esittelysivu](https://niilotsasouna.github.io/vaarinpaja/lintukoulu.html) | 200 |
| Koneiden maailma | [Avaa esittelysivu](https://niilotsasouna.github.io/vaarinpaja/koneet.html) | 200 |
| Tuki ja käyttöohjeet | [Avaa tukisivu](https://niilotsasouna.github.io/vaarinpaja/tuki.html) | 200 |
| Tietosuoja | [Avaa tietosuojasivu](https://niilotsasouna.github.io/vaarinpaja/tietosuoja.html) | 200 |
| Tekijät | [Avaa tekijät](https://niilotsasouna.github.io/vaarinpaja/tekijat.html) | 200 |

- Kaikki 98 paikallista viittausta tarkistettiin. Julkaistut seitsemän HTML-tiedostoa, CSS-tiedosto ja WebP-kuvitus palauttivat tilakoodin 200 ja vastasivat tavutasolla toimitettuja tiedostoja. Myös tietosuojasivun GitHub- ja Apple-linkit palauttivat tilakoodin 200.
- Kaikki seitsemän sivua testattiin Edgessä näyttökokoja emuloimalla. Testikoot olivat tietokone 1440 × 900, iPad 820 × 1180 ja puhelin 390 × 844 CSS-pikseliä. Sivut, tyylit ja kuvitus latautuivat jokaisessa koossa ilman vaakavieritystä. Testaus tehtiin selaimessa.
- Päävalikon, alatunnisteen ja sovellusten linkkejä seurattiin selaimessa kaikissa kolmessa koossa. Tukisivun kaikki kuusi kysymystä avattiin ja suljettiin hiiri- tai kosketussyötteellä.
- HTML ja CSS tarkistettiin analytiikan ja ulkoisten resurssien varalta. Selaintestissä sivut eivät tehneet verkkopyyntöjä ulkopuolisille palveluille.

[GitHub-repositorio](https://github.com/NiiloTsasouna/vaarinpaja)
