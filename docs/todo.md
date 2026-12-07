# Úkoly

## Kde jsme skončili

**2026-12-07** · session `3db8c092-66fa-4da2-9cca-3689ad8f140d` · větev `main` @ `b7dae82` · prompty 30/30

**Na čem se dělalo:** Založení repa `hermanka-lab` a první hra „Kolik stojí tahle porada?“ jako reference na LinkedIn. Hra i stránka „Jak to vzniklo“ jsou veřejně na https://petrahermanka.github.io/hermanka-lab/porada/ .

**Rozdělané:** v repu nic, vše commitnuté a nahrané. Mimo repo běží session „Odkaz na hru Kolik stojí porada z webu“ v repu `web-hermanka` (navrhne Petře, kam dát odkaz na hru na osobním webu).

**První krok příště:** zeptat se Petry, jestli už jde v Active24 uložit CNAME záznam `lab` → `petrahermanka.github.io.`; pak postup v „Další krok“ níže.

**Důsledky dnešních rozhodnutí:** návštěvníkům vykáme, nic nehodnotíme, vzhled podle Petřiny značky (barvy volně, Nunito držet), písmo jen z repa (`fonts/`), žádné cizí servery. Platí i pro další hry (`CLAUDE.md` → Zásady a Rozhodnutí). Odkaz „Petra Heřmanová“ v patičce vede na www.petrahermanova.cz, která zatím neběží.

**Čeká na uživatele:** aktivace domény petrahermanova.cz v Active24 a uložení CNAME záznamu (Petra doménu založila 7. 12. 2026 ve 13:4x, Active24 hlásilo „DnsRecord model s id=petrahermanova.cz nenalezen“). Výsledek session ve `web-hermanka`.

**Neověřeno:** plynulost mincí a bankovek na skutečném telefonu (testovací prohlížeč běžel na ~3 snímky/s). Sdílení obrázku přes systémové menu telefonu (testováno jen vytvoření obrázku). Čas „~12:00“ u zadání na stránce „Jak to vzniklo“ je odhad. Meze předávky: nečtené bloky myšlení (86), 3 obrázky od Petry (paleta, 2× Active24) jsou popsané v textu.

## Další krok

1. **Vlastní adresa `lab.petrahermanova.cz`** (celé repo, hry pak na `lab.petrahermanova.cz/<hra>/`). Doménu spravuje Active24. Petra ji založila 7. 12. 2026 odpoledne a v registru .cz ještě nebyla, Active24 proto hlásilo chybu „DnsRecord model s id=petrahermanova.cz nenalezen“. Registrace nové domény trvá minuty až hodiny.
   1. Petra v Active24 (Služby → petrahermanova.cz → DNS → CNAME) uloží záznam: pro adresu `lab`, cílová adresa `petrahermanka.github.io.`, TTL 600. Formulář už jednou vyplnila, jen nešel uložit.
   2. Ověřit, že záznam platí: `https://dns.google/resolve?name=lab.petrahermanova.cz&type=CNAME`.
   3. Teprve pak přidat do repa soubor `CNAME` s textem `lab.petrahermanova.cz`, nastavit vlastní doménu v GitHub Pages a zapnout „Enforce HTTPS“. **Ne dřív:** adresa github.io by jinak přesměrovávala na nefunkční doménu a hra by byla nedostupná.
   4. Upravit adresy v `README.md` a `CLAUDE.md` (sekce Adresy).

## Potom

- ~~**Připomínky testerů (7. 12. 2026)**~~ hotové a zveřejněné 7. 12. 2026: u „Někdo přišel / odešel“ popisek „Přidá se / Ubere se 1 člověk“ a číslo jako „teď 3“; během porady „+ Někdo jiný“ přidá člověka z nové role s vlastní sazbou (Ruth); role jde v nastavení odebrat křížkem (Dandy); po ukázce „Spustit na skutečné poradě“ (rovnou naostro se stejnými lidmi) a „Upravit lidi a zkusit další ukázku“ (do nastavení), každé dělá něco jiného (Dandy, Petra).
- Projít hru na skutečném mobilu (plynulost mincí a bankovek se v omezeném prohlížeči nedala ověřit).
- ~~Stránka „Jak to vzniklo“~~ (`porada/jak-to-vzniklo.html`): schválená a zveřejněná 7. 12. 2026. Časy jsou z uložených verzí v gitu, „~12:00“ u zadání je odhad.
- Odkaz na hru z osobního webu (repo `web-hermanka`).
- Odkaz „Petra Heřmanová“ v patičce hry vede na www.petrahermanova.cz. Dokud web neběží, končí chybou: buď web spustit, nebo dočasně vrátit LinkedIn.
- Další hračka ze zásobníku `docs/napady.md`.

## Poznámky

- Lokální náhled: `python -m http.server 8765` ve složce repa, pak http://127.0.0.1:8765/porada/
