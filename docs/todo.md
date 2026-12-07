# Úkoly

## Kde jsme skončili

Stav k 7. 12. 2026: hra „Kolik stojí porada“ (2. verze) je hotová a veřejně běží na https://petrahermanka.github.io/hermanka-lab/porada/. Repo je veřejné: https://github.com/PetraHermanka/hermanka-lab. Každý push do `main` se na webu objeví za 1–2 minuty.

## Další krok

1. **Vlastní adresa `lab.petrahermanova.cz`** (celé repo, hry pak na `lab.petrahermanova.cz/<hra>/`). Doménu spravuje Active24. Petra ji založila 7. 12. 2026 odpoledne a v registru .cz ještě nebyla, Active24 proto hlásilo chybu „DnsRecord model s id=petrahermanova.cz nenalezen“. Registrace nové domény trvá minuty až hodiny.
   1. Petra v Active24 (Služby → petrahermanova.cz → DNS → CNAME) uloží záznam: pro adresu `lab`, cílová adresa `petrahermanka.github.io.`, TTL 600. Formulář už jednou vyplnila, jen nešel uložit.
   2. Ověřit, že záznam platí: `https://dns.google/resolve?name=lab.petrahermanova.cz&type=CNAME`.
   3. Teprve pak přidat do repa soubor `CNAME` s textem `lab.petrahermanova.cz`, nastavit vlastní doménu v GitHub Pages a zapnout „Enforce HTTPS“. **Ne dřív:** adresa github.io by jinak přesměrovávala na nefunkční doménu a hra by byla nedostupná.
   4. Upravit adresy v `README.md` a `CLAUDE.md` (sekce Adresy).

## Potom

- Projít hru na skutečném mobilu (plynulost mincí a bankovek se v omezeném prohlížeči nedala ověřit).
- Stránka „Jak to vzniklo“ (`porada/jak-to-vzniklo.html`): návrh hotový 7. 12. 2026, čeká na Petřino schválení textu, pak nahrát. Časy jsou z uložených verzí v gitu, „~12:00“ u zadání je odhad.
- Odkaz na hru z osobního webu (repo `web-hermanka`).
- Odkaz „Petra Heřmanová“ v patičce hry vede na www.petrahermanova.cz. Dokud web neběží, končí chybou: buď web spustit, nebo dočasně vrátit LinkedIn.
- Další hračka ze zásobníku `docs/napady.md`.

## Poznámky

- Lokální náhled: `python -m http.server 8765` ve složce repa, pak http://127.0.0.1:8765/porada/
