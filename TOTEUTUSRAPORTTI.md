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

## Vaarin paja 1.0.1 – lintukoulun kuvagalleria

Vaarin lintukoulun esittelysivulle lisättiin neljän kuvan galleria toimitetusta paketista. [Julkaisucommit](https://github.com/NiiloTsasouna/vaarinpaja/commit/5845fac1b997f809a56b2dc9e20fed657d9f64bb) päivittää sivun ja lisää kuvat kansioon assets. Gallerian tyylit ovat esittelysivulla. Tukisähköposti ja etusivun responsiiviset tyylit haettiin GitHubista ennen päivitystä. Muut sivut ja yhteinen tyylitiedosto säilyivät. Commitin tekijän ja commitoijan osoitteet tarkistettiin ennen julkaisua. Molemmat olivat GitHubin noreply-osoitteita.

| Kuva | Julkaistu tiedosto | HTTP |
| --- | --- | --- |
| Linturetkelle | [punarinta.webp](https://niilotsasouna.github.io/vaarinpaja/assets/punarinta.webp) | 200 |
| Oma lintukirja | [kapytikka.webp](https://niilotsasouna.github.io/vaarinpaja/assets/kapytikka.webp) | 200 |
| Kirjainpaja | [harakka.webp](https://niilotsasouna.github.io/vaarinpaja/assets/harakka.webp) | 200 |
| Laskumetsä | [laskumetsa.webp](https://niilotsasouna.github.io/vaarinpaja/assets/laskumetsa.webp) | 200 |

Julkaistu esittelysivu ja kuvat vastasivat tavutasolla päivityspakettia. Tarkistuksessa myös muut sivut ja yhteinen tyylitiedosto vastasivat GitHubista haettua versiota.

| Edgessä emuloitu näyttökoko (CSS-pikseliä) | Gallerian sarakkeet | Suurennus ja sulkeminen |
| --- | --- | --- |
| Tietokone 1440 × 900 | 2 | Kaikki neljä kuvaa toimivat |
| iPad pystyssä 820 × 1180 | 2 | Kaikki neljä kuvaa toimivat |
| iPad vaakasuunnassa 1180 × 820 | 2 | Kaikki neljä kuvaa toimivat |
| Puhelin 390 × 844 | 1 | Kaikki neljä kuvaa toimivat |

Samat testit tehtiin paikallisesti ja julkaisun jälkeen HTTPS-osoitteessa. Kuvien suurennus avautui hiirellä tai emuloidulla kosketuksella ja sulkeutui Sulje-painikkeella. Lisäksi tarkistettiin sulkeminen kuvaa painamalla ja työpöydän näppäimistökäyttö Enter- ja Esc-näppäimillä.

[Julkaistu Vaarin lintukoulun esittelysivu](https://niilotsasouna.github.io/vaarinpaja/lintukoulu.html)
