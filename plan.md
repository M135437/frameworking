# Kahe nädala tegevusplaan kolmele inimesele

**Eesmärk.** Ehitage 10 tööpäevaga JavaScripti frontend-raamistik ja ToDo-näidisrakendus, mis demonstreerib selle võimalusi. Plaan eeldab JavaScripti põhioskusi. Kasutage ES-mooduleid, looge päris DOM-sõlmed ja laske raamistikul juhtida rakenduse käivitamist ning vaadete uuendamist. Kasutage Vite’i näidisrakenduse arenduseks ja ehitamiseks.

Ülesande nõuded on kirjas [failis TASK.md](TASK.md). Lugemisviited põhinevad Ángel Sola Orbaiceta raamatul *Build a Frontend Web Framework (From Scratch)* (Manning, 2024, ISBN 9781633438064). **„Lk” tähistab raamatus trükitud leheküljenumbrit.** Kui PDF-vaatur loendab lehti kaanest alates, lisage araabia numbriga viitele 24. Näiteks raamatu lk 18 on PDF-i 42. leht. [Raamatu sisukord Manning liveBookis][raamat]

Raamatu § 3.1 ja § 3.8 (lk 44–45, 56–62) aitavad eraldada vaate rakendusloogikast ja jagada selle komponentideks. Raamatu § 4.1 (lk 65–79) näitab üleminekut virtuaalsetelt sõlmedelt päris DOM-ile. Selle projekti vaatefunktsioonid loovad päris DOM-sõlmed otse.

## Tööpaketid

Iga pakett on kavandatud **1–2 tööpäevaks**. Sama ajavahemiku pakette saab teha paralleelselt pärast avaliku API kokkulepet. Viienda tööpäeva lõpus proovige tervikuna ülesande lisamist, tehtuks märkimist ja oleku taastamist pärast brauseri sulgemist.

### Päevad 1–2 · Vundament

#### 1. Projekti seadistus ja avaliku API kokkulepe

- [ ] Seadista `framework/` ja `example/` npm workspace’id. Lisa Vite näidise arendussõltuvuseks, lukufail versioonihaldusse ning juurkausta käivitus- ja ehituskäsud. Pane ühes koodinäites kirja, kuidas näidis impordib raamistiku, kirjeldab vaadet ja käivitab rakenduse.

**Valmis, kui** `npm run dev` käivitab näidisrakenduse, mis kuvab brauseris vaate ja impordib paketi `@dot-js/framework`.

**Materjal.** Raamatu lk 10–18 (§ 1.3.1–1.3.2) ja lk 337–338 (§ A.6). [npm · workspaces][workspaces], [Vite · build][vite-build]

#### 2. DOM-i loomine ja komponendid

- [ ] Lisa HTML-elementide ja tekstisõlmede loomine ning laste pesastamine. Lisa atribuutide, klasside ja stiilide seadmine. Tee korduvkasutatav komponent, mille sisu sõltub talle antud andmetest.

**Valmis, kui** sama komponent kuvab kaht eri kirjet ja nende DOM-is on õiged lapsed, atribuudid ning stiilid.

**Materjal.** Raamatu lk 44–45 (§ 3.1), lk 50–54 (§ 3.5–3.6), lk 56–62 (§ 3.8), lk 71–73 (§ 4.1.4) ja lk 74–79 (§ 4.1.6). [MDN · createElement][create-element]

#### 3. Jagatud olek ja rakenduse käivitus

- [ ] Lisa olekupood algoleku, lugemise, muutmise ja tellimisega. Ühenda see rakenduse käivitamisega nii, et raamistik kuvab algvaate ja uuendab seda oleku muutumisel.

**Valmis, kui** väike loendur kasutab sama olekut kahes komponendis ja üks muudatus uuendab mõlemat.

**Materjal.** Raamatu lk 90–102 (§ 5.1), lk 102–107 (§ 5.2.1–5.2.4) ja lk 112–113 (§ 6.2).

### Päevad 3–4 · ToDo põhivoog

#### 4. Sündmused ja vormid

- [ ] Registreeri `click`- ja `submit`-töötlejad vaate renderdamisel. Delegeeri sündmused juurelemendile, toeta vaikekäitumise ja leviku peatamist ning eemalda juurelemendi kuulajad rakenduse eemaldamisel.

**Valmis, kui** klõps nupu sees oleval elemendil jõuab õige töötlejani, vormi saab saata Enteriga ning `preventDefault()` ja `stopPropagation()` mõju on eraldi kontrollitud.

**Materjal.** Raamatu lk 73–74 (§ 4.1.5), lk 83–84 (§ 4.2.2) ja lk 107–108 (§ 5.2.5). [MDN · delegeerimine][events], [MDN · submit][submit], [MDN · preventDefault][prevent], [MDN · stopPropagation][stop]

#### 5. ToDo põhivaade

- [ ] Tee vorm, loend ja korduvkasutatav ülesanderida. Ühenda ülesande lisamine ja tehtuks märkimine olekupoega. Kuva „Kõik” ja „Tehtud” vaated samadest andmetest.

**Valmis, kui** vormiga loodud ülesande saab tehtuks märkida ja see ilmub kohe „Tehtud” vaates.

**Materjal.** Raamatu lk 26–39 (§ 2.1–2.2) ja lk 117–120 (§ 6.3.3).

#### 6. Oleku salvestamine brauseris

- [ ] Salvesta ülesanded JSON-ina `localStorage`-isse. Taasta need käivitamisel ning kasuta algolekut, kui salvestus puudub või andmed on vigased.

**Valmis, kui** ülesanded säilivad pärast värskendamist ja brauseri uuesti avamist ning vigase salvestusega avaneb rakendus algolekus.

**Materjal.** [MDN · localStorage][storage], [MDN · vigase JSON-i käsitlemine][json]

### Päevad 5–6 · Ruuter, HTTP ja juhend

#### 7. URL-i ruuter

- [ ] Seo URL ToDo vaadetega. Rakenda programmi kaudu navigeerimine `pushState()`-iga ning brauseri ajaloo käsitlemine `popstate`-iga. Vali rakenduse esimesel avamisel õige vaade URL-i järgi.

**Valmis, kui** vaatevalik muudab aadressi, otse URL-iga avamine ja värskendamine kuvavad õige vaate ning tagasi- ja edasinupp toimivad.

**Materjal.** Raamatu lk 18 (joonis 1.9) ja lk 328–329 (§ 14.3). [Autori veebipeatükk 16][routing], [MDN · History API][history], [Vite · SPA seadistus][vite-spa]

#### 8. HTTP-päring ja kaugandmete kuva

- [ ] Lisa `fetch()`-i kasutav abifunktsioon, mis kontrollib `Response.ok` ja loeb JSON-vastuse. Ühenda see näidisrakenduse tegevusega ja kuva laadimisolek, tulemus või veateade.

**Valmis, kui** näidises saab käivitada päris kaugpäringu ning kontrollida õnnestumist, HTTP-viga ja võrguviga.

**Materjal.** Raamatu lk 322–324 (§ 14.1.1). [MDN · Fetch API][fetch], [MDN · CORS][cors]

#### 9. Esimene kasutusjuhend

- [ ] Kirjuta `framework/README.md` faili paigaldus, alustamisnäide, arhitektuur, disainipõhimõtted, avaliku API koodinäited ja head tavad. Pane juurkausta README-sse projekti ülevaade ning paigaldus- ja käivituskäsud.

**Valmis, kui** juurkausta juhendist leiab käivituskäsud ning raamistiku juhendis on üks terviklik alustamisnäide ja näited iga avaliku funktsiooni kohta.

**Materjal.** Raamatu lk 112–120 (§ 6.2–6.3). [Ülesande dokumentatsiooninõuded](TASK.md#documentation)

### Päevad 7–8 · Jõudlus ja testimine

#### 10. Renderduste koondamine ja mõõtmine

- [ ] Loenda renderdused ja mõõda katse ajakulu enne muudatust. Koonda järjestikused sünkroonsed olekumuudatused üheks renderduseks ja korda katset sama algoleku ning tegevustega. Pane README-sse kordussammud, renderduste arv ja ajakulu mediaan.

**Valmis, kui** sama kasutusvoog teeb vähem renderdusi, kuvab sama lõppvaate ja mõõtmist saab README järgi korrata.

**Materjal.** Raamatu lk 310–315 (§ 13.3.2–13.3.5) ja lk 199–201 (§ 8.4). [MDN · mikroülesanded][microtask], [MDN · performance.now][performance]

#### 11. Põhivoogude testimine

- [ ] Proovi brauseris pesastatud elemente, komponente, vorme ja delegeeritud sündmusi. Kontrolli oleku jagamist ja taastamist, ruuteri ajalugu ning HTTP laadimis-, edu- ja veaseisundit. Märgi kohustuslikud ja valikulised parandused ning korda mõjutatud kontrolle pärast parandusi.

**Valmis, kui** vastuvõtukontrolli järgi on iga põhivoo tulemus kirjas ja kohustuslikud parandused on uuesti kontrollitud.

**Materjal.** Raamatu lk 322–328 (§ 14.1.1–14.1.3). [Ülesanne ja testimisnõuded](TASK.md)

### Päevad 9–10 · Laiendamise proov ja esitamine

#### 12. Juhendi järgi laiendamise proov

- [ ] Lisa ToDo-näidisele ainult juhendi põhjal üks väike funktsioon, näiteks prioriteedifilter. Täienda juhendit kohtades, kus samm või koodinäide jäi ebaselgeks.

**Valmis, kui** väike laiendus töötab ja selle lisamiseks vajalik teave on juhendis olemas.

**Materjal.** Raamatu lk 117–120 (§ 6.3.3). [Ülesande laiendatavuse nõuded](TASK.md#prove-that-it-works)

#### 13. Puhas paigaldus ja demoproov

- [ ] Käivita puhtas kloonis `npm ci`, `npm run build` ja `npm run dev`. Tee demoproov, milles on ToDo põhivoog, URL-iga navigeerimine, oleku taastamine, HTTP-näide ja jõudluskatse tulemus. Valmista ette tehniliste valikute ja lahendatud takistuste selgitus ning üks laiendusidee hindajale.

**Valmis, kui** näidis töötab puhtast kloonist ja demo on juhendite ning mõõtmistulemustega esitamiseks valmis.

**Materjal.** [Ülesande esitusnõuded](TASK.md#deliverables-and-review-requirements), [npm · npm ci][npm-ci], [Vite · build][vite-build]

## Vastuvõtukontroll

- [ ] Juurkaustas on `framework/` ja `example/`. `framework/README.md` sisaldab arhitektuuri ja disainipõhimõtteid, paigaldust, alustamisjuhendit, kõigi funktsioonide koodinäiteid ja häid tavasid. Juurkausta README annab ülevaate projektist ja käivitamisest.
- [ ] Näidis kasutab kõiki raamistiku võimalusi. Raamistik ise käivitab rakenduse ja juhib vaate uuendusi. Sõltuvustes puuduvad teised frontend-raamistikud ja UI-teegid.
- [ ] Sama komponenti saab eri vaadetes kasutada. Näidis katab elementide loomise ja pesastamise, atribuudid, stiilid, kasutajasisendi ning vormi saatmise.
- [ ] Sündmused seotakse renderdamisel. Kontrollige eraldi delegeerimist ning meetodite `preventDefault()` ja `stopPropagation()` mõju.
- [ ] Olek muutub ja seda kasutatakse mitmes komponendis ning vaates. Olekuandmed säilivad lehe värskendamisel ja uues brauseriseansis. URL-i saab koodist muuta ning otse URL-i avamine ja brauseri tagasi-/edasinupud valivad õige vaate.
- [ ] Kaugpäringu vastus jõuab näidisrakendusse. Kontrollige õnnestunud päringut ning HTTP- ja võrguviga.
- [ ] Jõudluskatses kasutage sama algolekut ja tehke näiteks 20 järjestikust olekumuudatust. Võrrelge renderduste arvu enne ja pärast koondamist. Mõõtke sama katse ajakulu mitmel korral ja võrrelge mediaane. Kontrollige, et lõppvaade on mõlemal juhul sama, ning pange kordussammud ja tulemused README-sse.
- [ ] Näidisele saab ainult juhendi põhjal lisada väikese funktsiooni. Puhas paigaldus, ehitus ja käivitus õnnestuvad.
- [ ] Testide tagasiside on kirjas. Kohustuslikud ja valikulised parandused on eristatud ning mõjutatud testid on pärast parandusi uuesti tehtud.

[raamat]: https://livebook.manning.com/learn/build-a-frontend-web-framework-from-scratch
[events]: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling
[storage]: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
[history]: https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API
[fetch]: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
[routing]: https://github.com/angelsolaorbaiceta/fe-fwk-book/wiki/Chapter-16%E2%80%94Single-Page-Application-routing#using-the-history-api
[vite-spa]: https://vite.dev/config/shared-options.html#apptype
[json]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/JSON_bad_parse
[submit]: https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event
[prevent]: https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
[stop]: https://developer.mozilla.org/en-US/docs/Web/API/Event/stopPropagation
[cors]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
[microtask]: https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide
[performance]: https://developer.mozilla.org/en-US/docs/Web/API/Performance/now
[workspaces]: https://docs.npmjs.com/cli/v11/using-npm/workspaces/
[vite-build]: https://vite.dev/guide/build.html
[create-element]: https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement
[npm-ci]: https://docs.npmjs.com/cli/v11/commands/npm-ci/
