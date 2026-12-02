---
layout: ../../layouts/Clanak.astro
naslov: "Kako fontovi utječu na brzinu web stranice?"
opis: "Fontovi su važan dio vizualnog identiteta web stranice. Utječu na: Ali svaki dodatni web font koji učitamo ima i tehničku cijenu. Browser ga mora: Ako web…"
kategorija: "Izrada web stranica"
datum: "2026-09-01"
datumPrikaz: "1. rujna 2026."
citanje: "3 min čitanja"
---

Otvorite stranicu na mobitelu. Fotografija se pojavi, ali na naslov još čekate. Ili naslov vidite odmah, pa se prelomi u dva reda čim stigne font i gurne gumb prema dolje. U prvom slučaju čekate da pročitate tekst. U drugom se mijenja raspored dok već pokušavate koristiti stranicu.

**Web font je datoteka koju preglednik treba pronaći i preuzeti ako nije već spremljena.** Na brzinu utječe koliko tih datoteka stranica traži, kada ih preglednik otkrije i što prikazuje dok ih čeka. U CSS-u `system-ui` koristi font sučelja operacijskog sustava. Ako web treba prepoznatljiv font brenda, odaberite varijante koje se koriste na stranici i provjerite kako se prikazuju pri prvom posjetu. [Kako brzina weba utječe na korisnike i SEO](/blog/brzina-web-stranice/)

## Provjerite koje datoteke stranica stvarno preuzima

Ako je običan tekst u debljini 400, a podnaslovi u 700, počnite od tih dviju debljina. Provjerite i koristi li se kurziv dovoljno često da ima smisla učitavati zasebnu datoteku. U Chrome DevToolsu otvorite **Network**, uključite filter **Font** i ponovno učitajte stranicu s isključenom predmemorijom. Pogledajte što se preuzima, kolike su datoteke i s koje domene stižu. Ako se isti font pojavljuje više puta, provjerite učitavaju li ga zasebno tema, dodatak ili alat za izradu stranica. [Chromeove upute za pregled mrežnih zahtjeva](https://developer.chrome.com/docs/devtools/network/reference/)

Za suvremene preglednike obično je dovoljan **WOFF2**, format s učinkovitom kompresijom. Ako koristite puno debljina iste obitelji, promjenjivi font (*variable font*) može ih pokriti u jednoj datoteci. Kad koristite samo jednu ili dvije debljine, usporedite ukupnu veličinu statičnih datoteka i promjenjivog fonta za isti skup znakova. [Googleov vodič za optimizaciju fontova](https://web.dev/learn/performance/optimize-web-fonts)

Ako smanjujete datoteku tako da zadržite samo znakove koji su vam potrebni, provjerite **č, ć, đ, š i ž**, njihove velike oblike i znakove drugih jezika koje koristite. Otvorite stvarne naslove, nazive mjesta i cijene. Dovoljan je jedan izostavljen znak da preglednik za njega posegne za drugim fontom.

## Prikažite tekst dok se font učitava

U CSS-u `font-display` određuje kako preglednik postupa dok čeka web font. Privremeno skrivanje teksta često se naziva **FOIT**, a vidljiva zamjena fonta nakon prvog prikaza **FOUT**. Uz `font-display: swap` preglednik brzo prikazuje tekst u zamjenskom fontu (*fallback*), a zatim ga može zamijeniti web fontom. Ako zamjenski font ima drukčiju širinu znakova ili visinu retka, naslov se pri zamjeni može prelomiti na drugom mjestu. [MDN dokumentacija za font-display](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-display)

Odaberite zamjenski font sličnih proporcija i pogledajte naslov na uskom zaslonu. Ako nakon zamjene teksta gumb ili drugi sadržaj promijene položaj, taj pomak može utjecati na **CLS**. Kad preglednik čeka font za veliki naslov koji je najveći vidljivi element, odgođeni prikaz može utjecati na **LCP**. [Što su Core Web Vitals?](/blog/core-web-vitals/) · [Googleove upute za smanjenje pomaka sadržaja](https://web.dev/articles/optimize-cls)

## Dajte prednost fontu koji treba u prvom prikazu

Ako mjerenje pokaže da preglednik kasno otkriva font za glavni naslov, `preload` mu može reći da ranije počne preuzimati baš tu datoteku. Uzmite isti URL koji koristi pravilo `@font-face` i za font dodajte `crossorigin`, čak i ako ga poslužujete s vlastite domene. U mrežnom izvještaju provjerite učitava li se ta datoteka jednom i koristi li se na vrhu stranice. Tako rani zahtjev ima smisla uz ostale važne resurse, poput glavne fotografije.

Vanjski servis može dodati preuzimanje stilova i povezivanje s drugom domenom. Ako datoteke poslužujete sami, možete upravljati njihovom verzijom i vremenom čuvanja u predmemoriji. Usporedite cijeli put do prikaza teksta. Ako početni odgovor poslužitelja kasni, i zahtjev za font može krenuti kasnije. [Zašto je dobar hosting važan?](/blog/zasto-je-dobar-hosting-vazan/) · [Kako optimizirati slike za web](/blog/optimizacija-slika-za-web/)

## Usporedite prvi prikaz prije i poslije izmjene

Isprobajte prvi posjet na sporijoj vezi. Zabilježite kada možete pročitati naslov i pomiče li se sadržaj pri promjeni fonta. Zatim izmijenite jednu stavku, primjerice broj debljina ili zamjenski font, i ponovite test s istim postavkama. Na uskom zaslonu provjerite jesu li hrvatski znakovi ispravno prikazani te ostaju li naslovi i oznake gumba čitljivi. [Kako protumačiti Lighthouse rezultat](/blog/zasto-je-lighthouse-rezultat-los/) · [Što testirati na različitim ekranima](/blog/responsive-dizajn-sto-testirati/)

Ako naslov možete pročitati ranije, a gumb ostaje na mjestu, izmjena je riješila problem koji posjetitelj može osjetiti. Font i dalje treba biti ugodan za čitanje i dovoljno jasan za važan sadržaj. [Pristupačnost web stranice](/blog/accessibility-web-stranice/) · [Paketi i cijene izrade web stranica](/izrada-web-stranica-cijena/)
