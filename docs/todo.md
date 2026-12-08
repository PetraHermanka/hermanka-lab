# Úkoly

## Kde jsme skončili

**2026-12-08** · session `3b09b01f-5346-455b-afda-b47b3ed2796e` · větev `main` @ `f2a09cb` (+ commit s touto předávkou) · prompty 19/19

**Na čem se dělalo:** „Kolik stojí porada“ je hotová a veřejná na https://lab.petrahermanova.cz/porada/. Dnes: stránka „Jak to vzniklo“ přestavěná na účtenku s fotkami verzí, hra i stránka převedené na nový brand manuál (tyrkys, krémová, šalvěj, broskev; Bricolage Grotesque + Inter), náhledový obrázek pro LinkedIn, smazané staré písmo Nunito.

**Rozdělané:** nic, vše hotové, commitnuté a nahrané.

**První krok příště:** vybrat s Petrou další hračku ze zásobníku `docs/napady.md` (Porada je uzavřená). Pokud Petra pošle připomínky ke hře, mají přednost.

**Důsledky dnešních rozhodnutí:** každá další hračka v novém brandu (`CLAUDE.md` → Rozhodnutí 2026-12-08: text jen tyrkys na světlém / krémová na tyrkysu, broskev jen na tmavém, žádná červená ani černá, písma z `fonts/`). Každá hračka potřebuje vlastní „Jak to vzniklo“ (ne v šabloně „AI článku“) a vlastní náhledový obrázek 1200×627 s `og:image` (postup focení v `CLAUDE.md` → Záludnosti). Fotky starých verzí na stránce Porady nepřebarvovat.

**Čeká na uživatele:** odkaz na hru z osobního webu (repo `web-hermanka`), přidá Petra sama.

**Neověřeno:** jak náhledový obrázek skutečně zobrazí LinkedIn (vyzkoušet v https://www.linkedin.com/post-inspector/ s adresou hry). Na telefonu Petra hru vyzkoušela 8. 12., funguje; sdílení obrázku přes menu telefonu výslovně ověřené není. Meze předávky: 82 bloků myšlení a ~87 kB zkrácených výstupů se nečte, všechny prompty jsou v kontextu.

## Potom

- Další hračka ze zásobníku `docs/napady.md`.
- Odkaz na hru z osobního webu (repo `web-hermanka`), dělá Petra.
- Zkontrolovat náhled odkazu v LinkedIn Post Inspectoru.

## Hotovo

- 8. 12. 2026: vlastní adresa https://lab.petrahermanova.cz (DNS v Cloudflare, CNAME `lab` → `petrahermanka.github.io` jen DNS, bez proxy; GitHub Pages s Enforce HTTPS; stará adresa github.io přesměrovává).
- 8. 12. 2026: „Jak to vzniklo“ jako účtenka s fotkami, nový brand, náhled pro LinkedIn, smazané Nunito, hra vyzkoušená na telefonu (Petra).
- 7. 12. 2026: připomínky testerů Ruth a Dandyho, rozložení pro počítač, první „Jak to vzniklo“.

## Poznámky

- Lokální náhled: `python -m http.server 8765` ve složce repa, pak http://127.0.0.1:8765/porada/
