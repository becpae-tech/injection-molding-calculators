# Calculateurs pour le moulage par injection plastique

[SuJiao Mold](https://sujiaomoju.com/fr/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=fr) · [Calculateurs en ligne](https://sujiaomoju.com/fr/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=fr) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

Huit outils JavaScript pour estimer la masse de la pièce, le retrait, la force de fermeture, le temps de cycle, la consommation de matière et les coûts de la pièce et du moule, puis comparer les devis. La démo en anglais fonctionne hors ligne.

> La validation technique indépendante reste à faire. Vérifiez les résultats avant tout devis ou lancement en production.

## [C03 · Calculer le retrait](https://sujiaomoju.com/fr/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=fr)

Pour une pièce de 99 mm et un retrait linéaire de 1 % par rapport à la cote de l’empreinte, le modèle donne une empreinte de 100 mm.

`99 mm / (1 − 0.01) = 100 mm`

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.5.0/demo.html) · [C01–C08](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Contribuer](../../CONTRIBUTING.md)

Un écart à signaler ? Précisez les valeurs saisies, les unités, les conditions de mesure et votre propre calcul. Ne publiez que des données anonymisées dont la diffusion est autorisée.
