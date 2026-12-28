# Andreas Willemse - Portfolio Website

## Bestanden

- `index.html` - De complete website (upload dit als hoofdbestand)
- `andreas-photo.jpg` - Profielfoto
- `sitemap.xml` - Sitemap voor zoekmachines
- `robots.txt` - Instructies voor zoekmachine crawlers
- `site.webmanifest` - Web app manifest voor mobiele apparaten
- `.htaccess` - Apache server configuratie (optioneel)

## Installatie

1. Upload alle bestanden naar je webserver root directory
2. Zorg dat `index.html` en `andreas-photo.jpg` in dezelfde map staan
3. Pas de URLs aan in de volgende bestanden (vervang `andreaswillemse.nl` door je eigen domein):
   - `index.html` (canonical URL, Open Graph, Twitter, JSON-LD)
   - `sitemap.xml`
   - `robots.txt`
   - `.htaccess` (indien je www redirect wilt)

## SEO Checklist

- [x] Meta title en description
- [x] Open Graph tags (Facebook, LinkedIn)
- [x] Twitter Card tags
- [x] Structured data (JSON-LD): WebSite, ProfilePage en Person op de homepage, BlogPosting en BreadcrumbList op elke post, NL en EN aan elkaar gekoppeld
- [x] Semantic HTML (main, article, time, aria-labels)
- [x] Sitemap.xml (gegenereerd, met hreflang en echte lastmod)
- [x] Robots.txt: AI-zoekdiensten toegelaten, crawlers voor AI-training geblokkeerd
- [x] llms.txt voor AI-zoekmachines (gegenereerd)
- [x] Favicon als bestand (favicon.ico, favicon.svg, apple-touch-icon.png), nodig voor het icoon in Google
- [x] Web manifest
- [x] Responsive design
- [x] Performance optimalisatie (.htaccess caching)

## Na livegang

1. Dien je sitemap in bij Google Search Console: https://search.google.com/search-console
2. Dien je sitemap in bij Bing Webmaster Tools: https://www.bing.com/webmasters
3. Test je structured data: https://search.google.com/test/rich-results
4. Test je Open Graph tags: https://developers.facebook.com/tools/debug/

## Vragen?

Neem contact op via LinkedIn: https://linkedin.com/in/andreaswillemse

## Persoonlijk

Naast de blog (`/blog/`, EN `/en/blog/`) is er een persoonlijke sectie: `/persoonlijk/` en `/en/personal/`. Hier komen muziek, boeken, films en andere dingen buiten het werk.

Een nieuwe persoonlijke post:

1. Maak `persoonlijk/<slug>.html` en `en/personal/<slug>.html`, op basis van een bestaande blogpost. Gebruik in beide talen dezelfde slug, dan worden ze aan elkaar gekoppeld in de sitemap.
2. Zet canonical, hreflang, Open Graph-URL en de taalknop op de nieuwe adressen.
3. Zet een kaart bovenaan in `persoonlijk/index.html` en `en/personal/index.html`, en haal de kaart 'Binnenkort' weg.
4. Voeg twee regels toe aan `_redirects`, net als bij de blogposts.

Feeds, sitemap en llms.txt pakken de post vanzelf op zodra hij een `article:published_time` meta-tag heeft.

## Longreads

Een post met een leestijd van meer dan 4 minuten krijgt, in beide talen:

- een extra label 'Longread' in `.article-meta` en een `article:tag` met `Longread`;
- een tl;dr (`<aside class="article-tldr">`) direct onder de inleiding, met de bijbehorende CSS uit een bestaande longread;
- het label `blog-card-label--longread` op de kaart in het blogoverzicht en op de homepage.

## RSS

Er is één feed per taal, met alle blogposts en persoonlijke posts: `blog/feed.xml` (Nederlands) en `en/blog/feed.xml` (Engels). De oude feeds van de persoonlijke sectie verwijzen daarnaar door. De feeds worden bij elke Netlify-deploy automatisch gegenereerd (`netlify.toml` draait `tools/build-feeds.py`). Een nieuwe post wordt opgepikt zodra de pagina een `article:published_time` meta-tag heeft. Lokaal bijwerken: `python3 tools/build-feeds.py`.

## Sitemap en llms.txt

`sitemap.xml` en `llms.txt` worden bij elke deploy gegenereerd door `tools/build-seo.py`. Lokaal bijwerken: `python3 tools/build-seo.py`.

- Een nieuwe post komt er vanzelf in zodra hij een `article:published_time` meta-tag heeft.
- Pas je een post inhoudelijk aan, zet dan `dateModified` in de JSON-LD van die post op de nieuwe datum. Dat wordt de `lastmod` in de sitemap.
- Datums in de JSON-LD (`datePublished`, `dateModified`) altijd met tijd en tijdzone, anders waarschuwt de Rich Results Test van Google. Zomertijd: `2026-10-06T00:00:00+02:00`, wintertijd: `2026-11-11T00:00:00+01:00`.
- Pas je de homepage inhoudelijk aan, zet dan `dateModified` van de `ProfilePage` in de JSON-LD van `index.html` en `en/index.html` op de nieuwe datum.
- Track record, expertise en beschikbaarheid in `llms.txt` komen uit `en/index.html`.
- Op deploy previews en branch deploys (zoals `dev`) zet het script een `X-Robots-Tag: noindex` op alle pagina's. Productie blijft indexeerbaar.

## Vuurwerk rond de jaarwisseling

`vuurwerk.js` toont elk jaar van 27 december t/m 2 januari geanimeerd vuurwerk op de achtergrond, op alle pagina's behalve het cv. Het speelt 5 seconden bij het openen van een pagina en stopt dan. De datum komt van de klok van de bezoeker, dus er hoeft niets aan of uit gezet te worden. Bezoekers die minder beweging hebben ingesteld, zien geen vuurwerk. Een nieuwe pagina doet mee met deze regel vlak voor `</body>`:

```html
<script src="/vuurwerk.js" defer></script>
```

## Paashaasje op eerste paasdag

`paashaasje.js` laat elk jaar alleen op eerste paasdag een haasje onder in beeld langs huppen, op alle pagina's behalve het cv. Het script berekent zelf op welke datum Pasen valt en volgt de klok van de bezoeker, dus er hoeft niets aan of uit gezet te worden. Bezoekers die minder beweging hebben ingesteld, zien een haasje dat stilzit. Een nieuwe pagina doet mee met deze regel vlak voor `</body>`:

```html
<script src="/paashaasje.js" defer></script>
```
