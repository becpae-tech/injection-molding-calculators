# Calcolatori per lo stampaggio a iniezione di materie plastiche

[Centro sviluppatori ↗](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=it) · [Esempi industriali · C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=it&case=cube) · [Contribuisci](../../CONTRIBUTING.md) · [Verifica del rilascio · v1.0](../../docs/stable.md)

[Casi di produzione](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=it#fieldReports) · [Esempi pubblicati · solo calcolo](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=it#references) · [Primi contributi](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=it#first)

**Ricalcola** · [C03](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=it#review-C03) · [C04](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=it#review-C04) · [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=it#review-C06)

**Il dosaggio termina prima della fine del raffreddamento?** [Confronta le due sequenze in C06 con il ciclo misurato.](https://becpae-tech.github.io/injection-molding-calculators/?lang=it&tool=C06)

![C06 · Il dosaggio termina prima della fine del raffreddamento?](../cycle-review.gif)

[WordPress · ZIP](https://becpae-tech.github.io/injection-molding-calculators/sujiao-calculators.zip) · [WordPress · Tempo di ciclo](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=it&format=wordpress&tool=C06)

[Sandbox API ↗](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=it)

[API locale ed esempi](../api.md) · `npm run api` · [MCP Server](../mcp.md) · [Verifica](../evidence.md) · [API dei materiali](../materials.md)

[SuJiao Mold](https://sujiaomoju.com/it/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=it) · [Calcolatori online](https://sujiaomoju.com/it/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=it) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

[Calcolatori open source per lo stampaggio a iniezione · 16](https://becpae-tech.github.io/injection-molding-calculators/?lang=it) · JavaScript / TypeScript · C01–C16

> La verifica tecnica indipendente è ancora in corso di definizione. Controlla i risultati prima di preparare un preventivo o avviare la produzione.

## [C03 · Calcolo del ritiro](https://sujiaomoju.com/it/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=it)

Per un pezzo da 99 mm, con un ritiro lineare dell’1% riferito alla dimensione della cavità, il modello restituisce una quota della cavità di 100 mm.

`99 mm / (1 − 0.01) = 100 mm`

## [Area download](https://sujiaomoju.com/it/open-source/?utm_source=github&utm_medium=referral&utm_campaign=downloads&utm_content=it#downloads)

Confronta i tempi per produrre 50.000 pezzi con uno stampo a due impronte e cicli di 30 e 38 secondi.

[Python · Guida all’installazione](../../python/README.md) · [Excel · C01–C16](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.xlsx) · [Jupyter · Esempio svolto](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.ipynb) · [CSV · Ordini di esempio](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/orders.csv)

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/demo.html) · [C01–C16](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Come contribuire](../../CONTRIBUTING.md)

Hai ottenuto un risultato diverso? Indica dati di ingresso, unità, condizioni di misura e il tuo calcolo indipendente. Condividi solo dati anonimi autorizzati per la pubblicazione.

## [C06 · Tempo di ciclo](https://becpae-tech.github.io/injection-molding-calculators/?tool=C06&lang=it)

Con due impronte, il raffreddamento residuo e la dosatura iniziano insieme. Conta la fase più lunga. In sequenza la produzione teorica diminuisce.

Chiusura e riempimento 4 s · Mantenimento 6 s · Raffreddamento residuo 15 s · Dosaggio 8 s · Apertura ed espulsione 5 s

| Tempo di ciclo | Produzione teorica |
|---|---|
| 4 + 6 + max(15, 8) + 5 = 30 s | 2 × 3600 / 30 = 240 pezzo/h |
| 4 + 6 + 15 + 8 + 5 = 38 s | 2 × 3600 / 38 ≈ 189.47 pezzo/h |

Con inizio simultaneo usa il tempo maggiore, altrimenti somma. Escluse le fermate.

## [Incorpora calcolatore](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=it&tool=C03)

**HTML · React · Vue**

Incolla l’iframe in un blocco HTML e verifica l’altezza sul cellulare. La pagina HTML carica il calcolatore online. React e Vue usano lo stesso iframe.

**Web Component**

Carica il modulo una sola volta per pagina. Ogni calcolatore adatta la propria altezza.

[Copia link di configurazione · Scarica pagina di prova](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=it&format=element&tool=C03) · [Integrazione (EN / 中文)](../widgets.md)
