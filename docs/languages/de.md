# Rechner für den Kunststoffspritzguss

[Entwicklerportal ↗](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=de) · [Praxisbeispiele · C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=de&case=cube) · [Mitwirken](../../CONTRIBUTING.md) · [Freigabecheckliste · v1.0](../../docs/stable.md)

[Praxisberichte](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=de#fieldReports) · [Publizierte Rechenbeispiele](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=de#references) · [Erste Beiträge](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=de#first)

**Nachrechnen** · [C03](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=de#review-C03) · [C04](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=de#review-C04) · [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=de#review-C06)

**Ist das Dosieren vor dem Ende der Kühlzeit abgeschlossen?** [Vergleichen Sie beide Abläufe in C06 mit der gemessenen Zykluszeit.](https://becpae-tech.github.io/injection-molding-calculators/?lang=de&tool=C06)

![C06 · Ist das Dosieren vor dem Ende der Kühlzeit abgeschlossen?](../cycle-review.gif)

[WordPress · ZIP](https://becpae-tech.github.io/injection-molding-calculators/sujiao-calculators.zip) · [WordPress · Zykluszeit](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=de&format=wordpress&tool=C06)

[API-Sandbox ↗](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=de)

[Lokale API und Beispiele](../api.md) · `npm run api` · [MCP Server](../mcp.md) · [Prüfdaten](../evidence.md) · [Werkstoff-API](../materials.md)

[SuJiao Mold](https://sujiaomoju.com/de/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=de) · [Online-Rechner](https://sujiaomoju.com/de/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=de) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

[Open-Source-Rechner für den Kunststoffspritzguss · 16](https://becpae-tech.github.io/injection-molding-calculators/?lang=de) · JavaScript / TypeScript · C01–C16

> Eine unabhängige technische Prüfung steht noch aus. Prüfen Sie die Ergebnisse vor der Kalkulation und Fertigung.

## [C03 · Schwindung berechnen](https://sujiaomoju.com/de/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=de)

Bei 1 % linearer Schwindung bezogen auf das Kavitätsmaß ergibt sich für ein Sollmaß von 99 mm ein Kavitätsmaß von 100 mm.

`99 mm / (1 − 0.01) = 100 mm`

## [Downloadbereich](https://sujiaomoju.com/de/open-source/?utm_source=github&utm_medium=referral&utm_campaign=downloads&utm_content=de#downloads)

Vergleichen Sie für 50.000 Teile aus einem Zweifachwerkzeug die Lieferzeiten bei 30 und 38 Sekunden Zykluszeit.

[Python · Installationsanleitung](../../python/README.md) · [Excel · C01–C16](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.xlsx) · [Jupyter · Rechenbeispiel](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.ipynb) · [CSV · Musteraufträge](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/orders.csv)

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/demo.html) · [C01–C16](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Mitwirken](../../CONTRIBUTING.md)

Abweichung gefunden? Bitte nennen Sie Eingaben, Einheiten, Messbedingungen und Ihre eigene Rechnung. Teilen Sie nur freigegebene, anonymisierte Daten.

## [C06 · Zykluszeit](https://becpae-tech.github.io/injection-molding-calculators/?tool=C06&lang=de)

Bei zwei Kavitäten laufen Nachkühlen und Dosieren gleichzeitig an. Die längere Phase bestimmt die Dauer. Bei nacheinander ablaufenden Phasen sinkt der theoretische Ausstoß.

Schließen und Füllen 4 s · Nachdruck 6 s · Restkühlung 15 s · Dosieren 8 s · Öffnen und Auswerfen 5 s

| Zykluszeit | Theoretischer Ausstoß |
|---|---|
| 4 + 6 + max(15, 8) + 5 = 30 s | 2 × 3600 / 30 = 240 Stück/h |
| 4 + 6 + 15 + 8 + 5 = 38 s | 2 × 3600 / 38 ≈ 189.47 Stück/h |

Bei gemeinsamem Start gilt die längere Zeit, sonst die Summe. Ohne Stillstände.

## [Rechner einbetten](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=de&tool=C03)

**HTML · React · Vue**

Den iframe in einen HTML-Block einfügen und die Höhe auf dem Smartphone prüfen. Die HTML-Testseite lädt den Rechner online. React und Vue nutzen denselben iframe.

**Web Component**

Modul einmal pro Seite laden. Jeder Rechner passt seine Höhe automatisch an.

[Link zur Konfiguration kopieren · Testseite herunterladen](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=de&format=element&tool=C03) · [Einbindung (EN / 中文)](../widgets.md)
