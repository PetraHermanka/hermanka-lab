# Úkoly

## Kde jsme skončili

**2026-12-08** · zapsáno ze session webu `c3d1622e-0cac-4351-a8dd-8d87a7954248` (repo `web-hermanka`) · větev `main` @ `679d57e` (+ commit s touto předávkou)

**Na čem se dělalo:** Petřiny připomínky k Poradě: pryč přirovnání ke kávě a jídlu (hlášky během porady, řádek „To je jako …“ na účtence i ve sdíleném textu) a poznámka „Sazby jsou odhad.“ Náhledový obrázek `porada/nahled.png` má řádek „To je jako 52 káv.“ zakrytý přímo v PNG. Vše je nahrané a běží na https://lab.petrahermanova.cz/porada/.

**Rozdělané:** nic, vše commitnuté a nahrané.

**První krok příště:** obnovit náhled odkazu v https://www.linkedin.com/post-inspector/ (adresa `https://lab.petrahermanova.cz/porada/`), aby LinkedIn přestal ukazovat starý obrázek s kávami. Pak vybrat s Petrou další hračku ze zásobníku `docs/napady.md`.

**Důsledky dnešních rozhodnutí:** Porada nic s ničím nesrovnává, účtenka končí celkovou částkou a poděkováním (`CLAUDE.md` → Rozhodnutí 2026-12-08 – Porada bez přirovnání). Zdrojové HTML náhledového obrázku se nedochovalo; při další změně obrázku ho vyrobit znovu a zdroj uložit do repa (postup focení v `CLAUDE.md` → Záludnosti). Každá další hračka v novém brandu, s vlastním „Jak to vzniklo“ a náhledovým obrázkem 1200×627.

**Čeká na uživatele:** nic. Odkaz na hru z osobního webu už je (tlačítko „Zahrát si hru“ na petrahermanova.cz).

**Neověřeno:** hra po úpravě nespuštěná v prohlížeči, jen kontrola kódu (`node --check`) a stažení `app.js` z webu. Účtenku si Petra po úpravě prohlédla na webu („jinak vše ok“) ještě s poznámkou o sazbách, finální verzi ne. LinkedIn náhled zatím neobnovený.

## Potom

- Další hračka ze zásobníku `docs/napady.md`.
- Obnovit náhled odkazu v LinkedIn Post Inspectoru (viz První krok).

## Hotovo

- 8. 12. 2026: vlastní adresa https://lab.petrahermanova.cz (DNS v Cloudflare, CNAME `lab` → `petrahermanka.github.io` jen DNS, bez proxy; GitHub Pages s Enforce HTTPS; stará adresa github.io přesměrovává).
- 8. 12. 2026: „Jak to vzniklo“ jako účtenka s fotkami, nový brand, náhled pro LinkedIn, smazané Nunito, hra vyzkoušená na telefonu (Petra).
- 7. 12. 2026: připomínky testerů Ruth a Dandyho, rozložení pro počítač, první „Jak to vzniklo“.

## Poznámky

- Lokální náhled: `python -m http.server 8765` ve složce repa, pak http://127.0.0.1:8765/porada/
