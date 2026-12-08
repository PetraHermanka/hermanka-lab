# Úkoly

## Kde jsme skončili

**2026-12-07** · session `749fb9cb-6089-490e-942b-52abfa4a2cff` · větev `main` @ `450b507` · prompty 10/10

**Na čem se dělalo:** Hra „Kolik stojí tahle porada?“ podle připomínek testerů (Ruth, Dandy) a Petry: nová role během porady, mazání rolí, dvě různá tlačítka po ukázce, rozložení pro počítač bez posouvání, jemnější tmavě fialové písmo. Vše je veřejně na https://petrahermanka.github.io/hermanka-lab/porada/ (ověřeno po každém pushi).

**Rozdělané:** v repu nic, vše commitnuté a nahrané.

**První krok příště:** zeptat se Petry, jestli už jde v Active24 uložit CNAME záznam `lab` → `petrahermanka.github.io.`; pak postup v „Další krok“ níže. Pokud pošle další připomínky testerů, mají přednost.

**Důsledky dnešních rozhodnutí:** text na světlé obrazovce je `#2c2a3c`, ne černý (`CLAUDE.md` → Rozhodnutí, 3. verze); u dalších her držet stejně jemný tón. Po ukázce tlačítko „Spustit na skutečné poradě“ spouští ostrou poradu rovnou, bez nastavení. Na počítači od 900 px jiné rozložení (`porada/style.css`, sekce „Široká obrazovka“): při úpravách nastavení kontrolovat i šířku 1280×800 a nízký notebook ~1366×650, aby se nemuselo posouvat. Dál platí: vykáme, nehodnotíme, písmo jen z `fonts/`, žádné cizí servery.

**Čeká na uživatele:** uložení CNAME záznamu v Active24 (stav od rána neznámý). Výsledek session ve `web-hermanka` (kam dát odkaz na hru) tahle session nezjišťovala.

**Neověřeno:** plynulost mincí a bankovek a nové rozložení na skutečném telefonu a počítači (testováno jen v panelu prohlížeče, který běží pomalu). Sdílení obrázku přes systémové menu telefonu. Meze předávky: 26 bloků myšlení se nečte, všechny prompty jsou v kontextu.

## Další krok

1. ~~**Vlastní adresa `lab.petrahermanova.cz`**~~ **Hotovo 8. 12. 2026:** soubor `CNAME`, vlastní doména a Enforce HTTPS v GitHub Pages zapnuté, hra i Jak to vzniklo běží na https://lab.petrahermanova.cz/porada/, stará adresa github.io přesměrovává. Původní postup: (celé repo, hry pak na `lab.petrahermanova.cz/<hra>/`). Doménu spravuje Active24. Petra ji založila 7. 12. 2026 odpoledne a v registru .cz ještě nebyla, Active24 proto hlásilo chybu „DnsRecord model s id=petrahermanova.cz nenalezen“. Registrace nové domény trvá minuty až hodiny.
   1. ~~Záznam v Active24~~ **Hotovo 8. 12. 2026, ale jinak:** DNS domény se převádí do Cloudflare (v Active24 nastavené jmenné servery `amit.ns.cloudflare.com` a `keira.ns.cloudflare.com`, DNSSEC smazaný). V Cloudflare je záznam CNAME `lab` → `petrahermanka.github.io` se šedým obláčkem (DNS only, jinak GitHub nevydá HTTPS certifikát). Platit začne, až Cloudflare doménu aktivuje (pošle e-mail).
   2. Ověřit, že záznam platí: `https://dns.google/resolve?name=lab.petrahermanova.cz&type=CNAME`.
   3. Teprve pak přidat do repa soubor `CNAME` s textem `lab.petrahermanova.cz`, nastavit vlastní doménu v GitHub Pages a zapnout „Enforce HTTPS“. **Ne dřív:** adresa github.io by jinak přesměrovávala na nefunkční doménu a hra by byla nedostupná.
   4. Upravit adresy v `README.md` a `CLAUDE.md` (sekce Adresy).

## Potom

- ~~**Připomínky testerů (7. 12. 2026)**~~ hotové a zveřejněné 7. 12. 2026: u „Někdo přišel / odešel“ popisek „Přidá se / Ubere se 1 člověk“ a číslo jako „teď 3“; během porady „+ Někdo jiný“ přidá člověka z nové role s vlastní sazbou (Ruth); role jde v nastavení odebrat křížkem (Dandy); po ukázce „Spustit na skutečné poradě“ (rovnou naostro se stejnými lidmi) a „Upravit lidi a zkusit další ukázku“ (do nastavení), každé dělá něco jiného (Dandy, Petra). Navíc rozložení pro počítač a jemnější písmo (Petra).
- Stránka „Jak to vzniklo“ zatím nezmiňuje kolo připomínek od testerů (7. 12. odpoledne). Mohlo by to posílit příběh „hra se ladí podle lidí“; jen nápad, Petra nerozhodla.
- Projít hru na skutečném mobilu (plynulost mincí a bankovek se v omezeném prohlížeči nedala ověřit).
- ~~Stránka „Jak to vzniklo“~~ (`porada/jak-to-vzniklo.html`): schválená a zveřejněná 7. 12. 2026. Časy jsou z uložených verzí v gitu, „~12:00“ u zadání je odhad.
- Odkaz na hru z osobního webu (repo `web-hermanka`).
- Odkaz „Petra Heřmanová“ v patičce hry vede na www.petrahermanova.cz. Dokud web neběží, končí chybou: buď web spustit, nebo dočasně vrátit LinkedIn.
- Další hračka ze zásobníku `docs/napady.md`.

## Poznámky

- Lokální náhled: `python -m http.server 8765` ve složce repa, pak http://127.0.0.1:8765/porada/
