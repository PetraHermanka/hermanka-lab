# hermanka-lab

Malé hry a aplikace ke sdílení na LinkedInu. Jsou to reference: kdo uvidí odkaz, má si říct „tohle postavila sama s AI?“. Nejde o obsah, jde o wow efekt a o to, že se to dá hned vyzkoušet a poslat dál. Odkazovat na ně bude i osobní web (repo `web-hermanka`).

Repo patří osobnímu účtu GitHub **PetraHermanka**, ne organizaci Lobbio. Obsah je obecný, mimo Lobbio.

## Adresy

- Repo: https://github.com/PetraHermanka/hermanka-lab
- Hry: https://petrahermanka.github.io/hermanka-lab/ (Kolik stojí porada: `/porada/`)

## Zásady

- **Do 30 vteřin efekt.** Žádná registrace, žádný návod. Otevřu, kliknu, něco se stane.
- **Výsledek ke sdílení.** Ideálně skončí něčím, co člověk chce poslat dál (číslo, obrázek, odkaz).
- **Funguje na mobilu.** Většina lidí otevře odkaz z LinkedInu v telefonu.
- **Stránka „Jak to vzniklo“** u každé věci: kolik času to zabralo, jak jsem zadávala, co se pokazilo. To z hračky dělá referenci.
- **Bez nákladů a bez serveru.** Čistě statické stránky (HTML, CSS, JavaScript), žádné API klíče. Hosting zdarma (GitHub Pages z veřejného repa, nebo Cloudflare Pages).
- **Nesmí vypadat jako šablona od AI** (stejné pravidlo jako u webu): žádné fialovo-modré přechody, emoji u každé položky, mřížky stejných karet. Charakter a nápad, ne generický vzhled.
- **Návštěvníkům vykáme** (Petra 7. 12. 2026): „Zapněte“, „Napište mi“, ne „zapni“, „napiš“.
- **Bez osobních údajů návštěvníků.** Nic se neodesílá, vše běží v prohlížeči.

## Struktura

- `README.md` – rozcestník: seznam hraček s odkazy.
- `<nazev-hracky>/` – jedna složka na hračku (`index.html` + případně další soubory a `jak-to-vzniklo.html`).
- `fonts/` – písmo Nunito společné pro všechny hračky.
- `docs/napady.md` – zásobník nápadů a rozhodnutí.

## Rozhodnutí

- **2026-12-07 – Založení:** samostatné repo kvůli vlastnímu zveřejnění na internetu. Jedno repo pro více hraček, aby se nemuselo zakládat repo pro každou.
- **2026-12-07 – První hračka: Kolik stojí porada** (`porada/`). Vzhled „účtenka“: papírová barva, strojopisné písmo, jedna červená (razítko). Mince padají a skládají se na hromadu, jejich hodnota odpovídá utraceným penězům (skutečné průměry českých mincí). Režim „zrychlit čas 60×“, aby si to člověk z LinkedInu vyzkoušel hned. Na konci účtenka, razítko „Mohl to být e-mail“, obrázek 1080×1350 (formát na výšku pro LinkedIn) a text ke zkopírování. Ceny v přirovnáních (káva 65 Kč, pizza 250 Kč, nákup na týden 1 200 Kč, víkend na horách 8 000 Kč) jsou orientační odhady, na účtence je to napsané.
- **2026-12-07 – Porada, 2. verze (Petřiny připomínky):**
  - Víc rolí najednou (Brigádníci, Tým, Senioři, Vedení + vlastní), každá s počtem a sazbou. Účtenka po rolích.
  - Nehodnotit: pryč razítko „Mohl to být e-mail“, „Akční body: 0“ a shazující hlášky. Hlášky jen konstatují. Razítko je automatické: ZAPLACENO (ostrá porada) / UKÁZKA.
  - Jasně oddělit ostrou poradu a ukázku: dvě tlačítka s vysvětlením, během porady nápis „Měří se skutečný čas“ / „UKÁZKA · hodinová porada za 10 vteřin“. Ukázka jen rychle spočítá hodinovou poradu (Petra: ani minuta, kratší) a sama skončí účtenkou; hlášky během ní se nezobrazují, problikly by.
  - Vzhled podle Petřiny značky: barvy #0b0b0b, #2c2a3c, #f93532, #ead1dc (držet volně, smí se přidat další, jen ne „Claudovská“ béžová s červenou). Písmo Nunito (držet), účtenka má pokladní strojopisné písmo. Nastavení je světle růžové, porada a účtenka tmavě fialové, aby bylo vidět, že to běží.
  - Nunito je přímo v repu ve složce `fonts/` (stažené s Petřiným souhlasem 7. 12. 2026, licence SIL OFL v `fonts/OFL.txt`). Žádné požadavky na cizí servery. Další hračky ho načtou přes `../fonts/fonts.css`.
  - Kromě mincí padají i bankovky (stylizované, bez skutečných motivů): jedna pokaždé, když porada „spálí“ další stovku/dvoustovku… podle velikosti porady (zhruba 30 za hodinu). Plachtí jako list a lehnou si na hromadu mincí.
  - Jméno „Petra Heřmanová“ v patičce odkazuje na osobní web https://www.petrahermanova.cz (Petra 7. 12. 2026; zatím jen doména, web se chystá v repu `web-hermanka`), ne na LinkedIn.
  - Kontakt (Petra 7. 12. 2026): pod nastavením a na obrazovce s účtenkou „Chcete taky takovou aplikaci nebo nástroj? Napište mi.“ Odkaz otevře e-mail na petra.hermanova.handlova@gmail.com (stejná adresa jako na osobním webu). Adresa se skládá až v prohlížeči, aby ji nesbíraly spamovací roboty.
  - Role s počtem 0 se nezašedí (vypadalo to, že nejdou použít).
  - Sazba u každé role je viditelné políčko k přepsání (Petra: lidé budou chtít sazby měnit).
- **2026-12-07 – Zaměření:** obecné, lehce mimo Lobbio. Hlavně wow efekt. Nápad „Kolik stojí tahle porada“ Petra hodnotí jako dobrý, chce ale vidět i další (viz `docs/napady.md`).

## Kde jsme skončili

- 2. verze `porada/` hotová a vyzkoušená v prohlížeči (počítač i mobil). Čeká na Petřiny připomínky.
- Repo je veřejné na GitHubu: https://github.com/PetraHermanka/hermanka-lab (zveřejněno 7. 12. 2026 s Petřiným souhlasem, včetně tohoto CLAUDE.md).
- Hra běží na GitHub Pages: https://petrahermanka.github.io/hermanka-lab/porada/ (zveřejní se každý push do `main`, za 1–2 minuty).
- Odkaz na hru zatím chybí na osobním webu (`web-hermanka`).
- **Vlastní adresa `lab.petrahermanova.cz`** (Petra 7. 12. 2026, celé repo, hry pak na `lab.petrahermanova.cz/<hra>/`). Doménu spravuje Active24. 7. 12. 2026 doména v registru .cz ještě neexistovala (nedokončená registrace?). Postup, až bude aktivní:
  1. Petra v Active24 → DNS záznamy přidá CNAME: název `lab`, hodnota `petrahermanka.github.io.`
  2. Ověřit, že záznam platí (`https://dns.google/resolve?name=lab.petrahermanova.cz&type=CNAME`).
  3. Teprve pak přidat do repa soubor `CNAME` s textem `lab.petrahermanova.cz`, nastavit vlastní doménu v GitHub Pages a zapnout „Enforce HTTPS“. Ne dřív: adresa github.io by jinak přesměrovávala na nefunkční doménu a hra by byla nedostupná.
  4. Upravit adresy v README a v tomto souboru.
- Chybí stránka „Jak to vzniklo“: Petra doplní, kolik času to zabralo a co chce o postupu říct.
- Lokální náhled: `python -m http.server 8765` ve složce repa, pak http://127.0.0.1:8765/porada/

## Git

- Na začátku práce `git pull`.
- Commit zprávy česky, krátce a věcně.
- **Push jen po výslovném souhlasu Petry.** Před pushem shrň, co se odešle. Nikdy `--force`.
- Remote má v adrese `PetraHermanka@`, protože `gh` má aktivní i pracovní účet Lobbia. Když push skončí chybou „could not read Password“, postup je v `CLAUDE.md` repa `hermanka-workspace`.

## Jak se mnou pracovat

- Vysvětluj jednoduše, bez žargonu. Nejsem programátorka, odborné pojmy krátce vysvětli.
- Jen po mém výslovném souhlasu: `git push` (před odesláním shrň, co se odešle), mazání a přejmenování souborů a složek, instalace programů a balíčků, změny nastavení Clauda (`~/.claude/settings.json`, před úpravou zazálohovat).
- Pracuji na dvou počítačích (pracovní a domácí), nastavení se mezi nimi nepřenáší, synchronizuje se jen repo přes GitHub.
- Používám Windows a PowerShell. Příkazy, které mám spustit já, piš pro PowerShell.
- Nevymýšlej fakta. Co není ověřené, označ jako nejisté.
