# hermanka-lab

Malé hry a aplikace ke sdílení na LinkedInu. Jsou to reference: kdo uvidí odkaz, má si říct „tohle postavila sama s AI?“. Nejde o obsah, jde o wow efekt a o to, že se to dá hned vyzkoušet a poslat dál. Odkazovat na ně bude i osobní web (repo `web-hermanka`).

Repo patří osobnímu účtu GitHub **PetraHermanka**, ne organizaci Lobbio. Obsah je obecný, mimo Lobbio.

## Adresy

- Repo: https://github.com/PetraHermanka/hermanka-lab
- Hry: https://lab.petrahermanova.cz/ (Kolik stojí porada: `/porada/`). Stará adresa petrahermanka.github.io/hermanka-lab/ na ni přesměruje.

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
- `fonts/` – písma společná pro všechny hračky: Bricolage Grotesque a Inter (brand od 8. 12. 2026). Načítají se přes `../fonts/fonts.css`.
- `docs/napady.md` – zásobník nápadů.
- `docs/todo.md` – kde jsme skončili a další kroky.

## Rozhodnutí

- **2026-12-07 – Založení:** samostatné repo kvůli vlastnímu zveřejnění na internetu. Jedno repo pro více hraček, aby se nemuselo zakládat repo pro každou.
- **2026-12-07 – První hračka: Kolik stojí porada** (`porada/`). *1. verze, vzhled, razítko a 60× ukázku přebila 2. verze níže.* Vzhled „účtenka“: papírová barva, strojopisné písmo, jedna červená (razítko). Mince padají a skládají se na hromadu, jejich hodnota odpovídá utraceným penězům (skutečné průměry českých mincí). Režim „zrychlit čas 60×“, aby si to člověk z LinkedInu vyzkoušel hned. Na konci účtenka, razítko „Mohl to být e-mail“, obrázek 1080×1350 (formát na výšku pro LinkedIn) a text ke zkopírování. Ceny v přirovnáních (káva 65 Kč, pizza 250 Kč, nákup na týden 1 200 Kč, víkend na horách 8 000 Kč) jsou orientační odhady, na účtence je to napsané.
- **2026-12-08 – Porada bez přirovnání (Petra):** pryč přirovnání ke kávě a jídlu: hlášky „na jednu kávu“, „na oběd pro dva“, řádek „To je jako …“ na účtence i ve sdíleném textu. Pryč je i poznámka „Sazby jsou odhad.“ (Petra 8. 12.) Ceny přirovnání v rozhodnutí z 7. 12. tím neplatí.
- **2026-12-07 – Porada, 2. verze (Petřiny připomínky):**
  - Víc rolí najednou (Brigádníci, Tým, Senioři, Vedení + vlastní), každá s počtem a sazbou. Účtenka po rolích.
  - Nehodnotit: pryč razítko „Mohl to být e-mail“, „Akční body: 0“ a shazující hlášky. Hlášky jen konstatují. Razítko je automatické: ZAPLACENO (ostrá porada) / UKÁZKA.
  - Jasně oddělit ostrou poradu a ukázku: dvě tlačítka s vysvětlením, během porady nápis „Měří se skutečný čas“ / „UKÁZKA · hodinová porada za 10 vteřin“. Ukázka jen rychle spočítá hodinovou poradu (Petra: ani minuta, kratší) a sama skončí účtenkou; hlášky během ní se nezobrazují, problikly by.
  - *Barvy a písmo níže přebil nový brand (8. 12. 2026).* Vzhled podle Petřiny značky: barvy #0b0b0b, #2c2a3c, #f93532, #ead1dc (držet volně, smí se přidat další, jen ne „Claudovská“ béžová s červenou). Písmo Nunito (držet), účtenka má pokladní strojopisné písmo. Nastavení je světle růžové, porada a účtenka tmavě fialové, aby bylo vidět, že to běží.
  - Písmo je přímo v repu ve složce `fonts/`, žádné požadavky na cizí servery. (Nunito bylo smazáno 8. 12. 2026 s Petřiným souhlasem, nahradil ho nový brand.)
  - Kromě mincí padají i bankovky (stylizované, bez skutečných motivů): jedna pokaždé, když porada „spálí“ další stovku/dvoustovku… podle velikosti porady (zhruba 30 za hodinu). Plachtí jako list a lehnou si na hromadu mincí.
  - Jméno „Petra Heřmanová“ v patičce odkazuje na osobní web https://www.petrahermanova.cz (Petra 7. 12. 2026; zatím jen doména, web se chystá v repu `web-hermanka`), ne na LinkedIn.
  - Kontakt (Petra 7. 12. 2026): pod nastavením a na obrazovce s účtenkou „Chcete taky takovou aplikaci nebo nástroj? Napište mi.“ Odkaz otevře e-mail na petra.hermanova.handlova@gmail.com (stejná adresa jako na osobním webu). Adresa se skládá až v prohlížeči, aby ji nesbíraly spamovací roboty.
  - Role s počtem 0 se nezašedí (vypadalo to, že nejdou použít).
  - Stránka „Jak to vzniklo“ (`porada/jak-to-vzniklo.html`): Petřiným hlasem v 1. osobě, čísla, časová osa podle uložených verzí, její citace, kdo co dělal (ona: nápad, vkus, tón, rozhodnutí; AI: kód), co se pokazilo, výzva „Napište mi“. Odkaz na ni je v patičce hry.
  - Sazba u každé role je viditelné políčko k přepsání (Petra: lidé budou chtít sazby měnit).
- **2026-12-07 – Porada, 3. verze (připomínky testerů Ruth a Dandyho + Petra):**
  - Během porady „+ Někdo přišel“ → „+ Někdo jiný“: přidá člověka z role, která na poradě není, s vlastním názvem a sazbou (Ruth: dřív šlo přidat jen do existující role). Nejvýš 12 rolí (v nastavení 8).
  - Role jde v nastavení odebrat křížkem, poslední zůstane (Dandy: jít jen přidat bylo matoucí, i když 0 lidí funguje).
  - U přišel/odešel popisek „Přidá se / Ubere se 1 člověk“ a u role „teď 3“ (dřívější tester: nebylo jasné, jestli odejde celá skupina).
  - Po ukázce dvě tlačítka, každé dělá něco jiného (Dandy: „zkuste naostro“ a „Nová porada“ dělaly totéž). Petra chtěla zachovat možnost další ukázky: „Spustit na skutečné poradě“ rovnou spustí ostrou poradu se stejnými lidmi, „Upravit lidi a zkusit další ukázku“ vrátí do nastavení. Zamítnuto: nechat jen jedno tlačítko (nešla by další ukázka). Po skutečné poradě jen „Nová porada“.
  - Na počítači (šířka od 900 px) nastavení ve dvou sloupcích (nadpis vlevo, role a tlačítka vpravo) a účtenka s tlačítky vedle sebe. Petra: úzký sloupec uprostřed nutil posouvat. Vejde se i na nízký notebook (~650 px výšky). Mobil beze změny.
  - Text na světlé obrazovce tmavě fialový `#2c2a3c` místo černé `#0b0b0b` a nadpis o stupeň tenčí (Petra: černé písmo je tvrdé, chce jemnější). Účtenka zůstala černá (pokladní tisk).
- **2026-12-08 – Nový brand manuál** (https://claude.ai/artifact/81YcCRR5AiFgzC2rSrSzV5): hra i „Jak to vzniklo“ mu odpovídají. Platí i pro další hračky.
  - Barvy: lesní tyrkys #0f3d3e, krémová #fff4ea, šalvěj #cfe3dc, broskev #ffb38a. Text jen tyrkys na světlém, nebo krémová na tyrkysu. Broskev jen na tmavém (čísla, tlačítka), šalvěj jen jako plocha. Žádná červená ani černá ze staré palety.
  - Písmo: Bricolage Grotesque na nadpisy (užší, `wdth` 85–88), Inter na text, účtenka dál pokladní strojopis. Obě písma stažená s Petřiným souhlasem do `fonts/` (licence `OFL-bricolage.txt`, `OFL-inter.txt`). Nunito smazané 8. 12. 2026 (Petra).
  - Hra: nastavení krémové, porada a účtenka tmavě tyrkysové, účtenka na krémovém papíře. Razítko ZAPLACENO/UKÁZKA tyrkysové (Petra). Velká částka během porady broskvová. Tlačítka zaoblená.
  - Mince zůstaly realistické (obrázky skutečných peněz), bankovky jsou v šalvěji a broskvi (Petra).
  - „Jak to vzniklo“: Petřiny citace zvýrazněné šalvějí místo červené propisky. Nová položka „8. 12. Nový brand“ s fotkou. Fotky starých verzí zůstávají ve starých barvách, ukazují vývoj (Petra 8. 12. 2026: nepřebarvovat ani neztlumovat).
- **2026-12-08 – „Jak to vzniklo“, 2. verze:** Petra: první verze vypadala „So much Claude“ (úzký sloupec, pruh čísel, časová osa, mřížka karet). Nová podoba: celá stránka je jedna dlouhá účtenka jako na konci hry, k ní jsou z boku „připnuté“ fotky verzí hry (`porada/vznik/`, nafocené ze starých commitů). Na počítači fotky střídavě vlevo a vpravo, na mobilu v textu. Dole součet s razítkem HOTOVO. Zamítnuto: výpis z chatu (vypadá jako chatovací aplikace). Fakta od Petry: testerů bylo 5, připomínky poslali 2 (Ruth, Dandy); práce celkem 2,5 h (do prvního zveřejnění necelá 1,5 h). Kol připomínek 11 (počítáno podle commitů).
- **2026-12-08 – Náhled odkazu pro LinkedIn:** `porada/nahled.png` (1200×627, nový brand: nadpis, účtenka 3 400 Kč s razítkem ZAPLACENO, mince a bankovky; 8. 12. z účtenky zakrytý řádek „To je jako 52 káv.“ přímo v PNG, protože zdrojové HTML se nedochovalo). Hra i „Jak to vzniklo“ mají `og:image` s plnou adresou na lab.petrahermanova.cz. Zdroj obrázku je HTML nafocené Edgem (viz Záludnosti), v repu je jen PNG. Každá další hračka má mít vlastní náhled.
- **2026-12-07 – Zaměření:** obecné, lehce mimo Lobbio. Hlavně wow efekt. Nápad „Kolik stojí tahle porada“ Petra hodnotí jako dobrý, chce ale vidět i další (viz `docs/napady.md`).

## Kde jsme skončili

Na začátku session si přečti `docs/todo.md` → `## Kde jsme skončili` a navaž na první krok.

## Záludnosti

- **Push:** `gh` má aktivní pracovní účet Lobbia. Pushuj jednorázovým tokenem osobního účtu (postup v `CLAUDE.md` repa `hermanka-workspace`, v této session ověřeno 7. 12. 2026). Veřejné repo a Pages se zakládají přes `$env:GH_TOKEN = gh auth token -u PetraHermanka` jen pro jeden příkaz, `gh auth switch` neměnit.
- **Lokální náhled drží starou verzi:** prohlížeč si pamatuje `app.js` a `style.css`. Před kontrolou změny stáhnout znovu (`fetch('app.js',{cache:'reload'})` a reload), jinak se zdá, že změna nefunguje.
- **Panel prohlížeče v aplikaci někdy běží jen na ~3 snímky za vteřinu.** Mince pak visí ve vzduchu. Není to chyba hry; plynulost ověřit na skutečném telefonu. Když je panel skrytý, hlavní smyčka stojí úplně a ukázka sama neskončí: při testu zavolat `endMeeting()` v konzoli.
- **Fotky stránek bez prohlížecího panelu:** Edge v režimu bez okna umí vyfotit HTML do PNG v přesné velikosti: `msedge.exe --headless=new --hide-scrollbars --allow-file-access-from-files --user-data-dir=<scratch>/profil --window-size=1200,627 --virtual-time-budget=3000 --screenshot=<cesta>.png file:///<cesta>.html`. Písma z repa načte přes `file:///…/fonts/fonts.css`. Hodí se na náhledové obrázky.
- **Fotky starých verzí hry:** `git archive <commit> | tar -x -C <scratch>/<commit>` a spustit nad tím lokální server (nastavení `porada/.claude/launch.json`, mimo git). Ve hře jde čas zrychlit v konzoli (`state.speed = 400`) a ukončit `endMeeting()`.
- **Canva značku přes AI neotevře** (kontrola proti robotům Cloudflare). Barvy a písmo si říct od Petry (screenshot).
- **Vlastní doménu v GitHub Pages nastavit až po funkčním DNS**, jinak github.io přesměruje na nefunkční adresu (postup v `docs/todo.md`).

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
