# Calcolatori per lo stampaggio a iniezione di materie plastiche

[SuJiao Mold](https://sujiaomoju.com/it/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=it) · [Calcolatori online](https://sujiaomoju.com/it/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=it) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

Otto strumenti JavaScript per stimare peso del pezzo, ritiro, forza di chiusura, tempo ciclo, consumo di resina e costi del pezzo e dello stampo, oltre a confrontare i preventivi. La demo in inglese funziona offline.

> La verifica tecnica indipendente è ancora in corso di definizione. Controlla i risultati prima di preparare un preventivo o avviare la produzione.

## [C03 · Calcolo del ritiro](https://sujiaomoju.com/it/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=it)

Per un pezzo da 99 mm, con un ritiro lineare dell’1% riferito alla dimensione della cavità, il modello restituisce una quota della cavità di 100 mm.

`99 mm / (1 − 0.01) = 100 mm`

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.5.1/demo.html) · [C01–C08](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Come contribuire](../../CONTRIBUTING.md)

Hai ottenuto un risultato diverso? Indica dati di ingresso, unità, condizioni di misura e il tuo calcolo indipendente. Condividi solo dati anonimi autorizzati per la pubblicazione.
