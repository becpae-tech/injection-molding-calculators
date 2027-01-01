# Rechner für den Kunststoffspritzguss

[SuJiao Mold](https://sujiaomoju.com/de/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=de) · [Online-Rechner](https://sujiaomoju.com/de/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=de) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

Mit acht JavaScript-Rechnern lassen sich Teilegewicht, Schwindung, Schließkraft, Zykluszeit, Materialbedarf sowie Teile- und Werkzeugkosten abschätzen und Angebote vergleichen. Die englische Demo läuft offline.

> Eine unabhängige technische Prüfung steht noch aus. Prüfen Sie die Ergebnisse vor der Kalkulation und Fertigung.

## [C03 · Schwindung berechnen](https://sujiaomoju.com/de/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=de)

Bei 1 % linearer Schwindung bezogen auf das Kavitätsmaß ergibt sich für ein Sollmaß von 99 mm ein Kavitätsmaß von 100 mm.

`99 mm / (1 − 0.01) = 100 mm`

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.5.1/demo.html) · [C01–C08](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Mitwirken](../../CONTRIBUTING.md)

Abweichung gefunden? Bitte nennen Sie Eingaben, Einheiten, Messbedingungen und Ihre eigene Rechnung. Teilen Sie nur freigegebene, anonymisierte Daten.
