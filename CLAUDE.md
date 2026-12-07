# hermanka-lab

Malé hry a aplikace ke sdílení na LinkedInu. Jsou to reference: kdo uvidí odkaz, má si říct „tohle postavila sama s AI?“. Nejde o obsah, jde o wow efekt a o to, že se to dá hned vyzkoušet a poslat dál. Odkazovat na ně bude i osobní web (repo `web-hermanka`).

Repo patří osobnímu účtu GitHub **PetraHermanka**, ne organizaci Lobbio. Obsah je obecný, mimo Lobbio.

## Zásady

- **Do 30 vteřin efekt.** Žádná registrace, žádný návod. Otevřu, kliknu, něco se stane.
- **Výsledek ke sdílení.** Ideálně skončí něčím, co člověk chce poslat dál (číslo, obrázek, odkaz).
- **Funguje na mobilu.** Většina lidí otevře odkaz z LinkedInu v telefonu.
- **Stránka „Jak to vzniklo“** u každé věci: kolik času to zabralo, jak jsem zadávala, co se pokazilo. To z hračky dělá referenci.
- **Bez nákladů a bez serveru.** Čistě statické stránky (HTML, CSS, JavaScript), žádné API klíče. Hosting zdarma (GitHub Pages z veřejného repa, nebo Cloudflare Pages).
- **Nesmí vypadat jako šablona od AI** (stejné pravidlo jako u webu): žádné fialovo-modré přechody, emoji u každé položky, mřížky stejných karet. Charakter a nápad, ne generický vzhled.
- **Bez osobních údajů návštěvníků.** Nic se neodesílá, vše běží v prohlížeči.

## Struktura

- `README.md` – rozcestník: seznam hraček s odkazy.
- `<nazev-hracky>/` – jedna složka na hračku (`index.html` + případně další soubory a `jak-to-vzniklo.html`).
- `docs/napady.md` – zásobník nápadů a rozhodnutí.

## Rozhodnutí

- **2026-12-07 – Založení:** samostatné repo kvůli vlastnímu zveřejnění na internetu. Jedno repo pro více hraček, aby se nemuselo zakládat repo pro každou.
- **2026-12-07 – První hračka: Kolik stojí porada** (`porada/`). Vzhled „účtenka“: papírová barva, strojopisné písmo, jedna červená (razítko). Mince padají a skládají se na hromadu, jejich hodnota odpovídá utraceným penězům (skutečné průměry českých mincí). Režim „zrychlit čas 60×“, aby si to člověk z LinkedInu vyzkoušel hned. Na konci účtenka, razítko „Mohl to být e-mail“, obrázek 1080×1350 (formát na výšku pro LinkedIn) a text ke zkopírování. Bez externích písem (žádné požadavky na cizí servery). Ceny v přirovnáních (káva 65 Kč, pizza 250 Kč, nákup na týden 1 200 Kč, víkend na horách 8 000 Kč) jsou orientační odhady, na účtence je to napsané.
- **2026-12-07 – Zaměření:** obecné, lehce mimo Lobbio. Hlavně wow efekt. Nápad „Kolik stojí tahle porada“ Petra hodnotí jako dobrý, chce ale vidět i další (viz `docs/napady.md`).

## Kde jsme skončili

- První verze `porada/` hotová a vyzkoušená v prohlížeči (počítač i mobil). Čeká na Petřiny připomínky.
- Repo je jen lokálně. Na GitHubu zatím není, čeká na Petřin souhlas a rozhodnutí veřejné (GitHub Pages zdarma) / soukromé (Cloudflare Pages).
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
