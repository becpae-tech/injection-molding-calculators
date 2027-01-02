# Calculateurs pour le moulage par injection plastique

[Espace développeurs ↗](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=fr) · [Exemples industriels · C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=fr&case=cube) · [Contribuer](../../CONTRIBUTING.md) · [Liste de contrôle · v1.0](../../docs/stable.md)

[Cas industriels](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=fr#fieldReports) · [Exemples publiés · calcul uniquement](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=fr#references) · [Premières contributions](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=fr#first)

**Refaire le calcul** · [C03](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=fr#review-C03) · [C04](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=fr#review-C04) · [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=fr#review-C06)

**Le dosage se termine-t-il avant la fin du refroidissement ?** [Comparez les deux séquences dans C06 au cycle mesuré.](https://becpae-tech.github.io/injection-molding-calculators/?lang=fr&tool=C06)

![C06 · Le dosage se termine-t-il avant la fin du refroidissement ?](../cycle-review.gif)

[WordPress · ZIP](https://becpae-tech.github.io/injection-molding-calculators/sujiao-calculators.zip) · [WordPress · Temps de cycle](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=fr&format=wordpress&tool=C06)

[Bac à sable API ↗](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=fr)

[API locale et exemples](../api.md) · `npm run api` · [MCP Server](../mcp.md) · [Vérification](../evidence.md) · [API des matériaux](../materials.md)

[SuJiao Mold](https://sujiaomoju.com/fr/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=fr) · [Calculateurs en ligne](https://sujiaomoju.com/fr/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=fr) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

[Calculateurs libres pour l’injection plastique · 16](https://becpae-tech.github.io/injection-molding-calculators/?lang=fr) · JavaScript / TypeScript · C01–C16

> La validation technique indépendante reste à faire. Vérifiez les résultats avant tout devis ou lancement en production.

## [C03 · Calculer le retrait](https://sujiaomoju.com/fr/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=fr)

Pour une pièce de 99 mm et un retrait linéaire de 1 % par rapport à la cote de l’empreinte, le modèle donne une empreinte de 100 mm.

`99 mm / (1 − 0.01) = 100 mm`

## [Téléchargements](https://sujiaomoju.com/fr/open-source/?utm_source=github&utm_medium=referral&utm_campaign=downloads&utm_content=fr#downloads)

Comparez les délais pour 50 000 pièces avec un moule à deux empreintes et des cycles de 30 et 38 secondes.

[Python · Guide d’installation](../../python/README.md) · [Excel · C01–C16](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.xlsx) · [Jupyter · Exemple détaillé](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.ipynb) · [CSV · Commandes types](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/orders.csv)

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/demo.html) · [C01–C16](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Contribuer](../../CONTRIBUTING.md)

Un écart à signaler ? Précisez les valeurs saisies, les unités, les conditions de mesure et votre propre calcul. Ne publiez que des données anonymisées dont la diffusion est autorisée.

## [C06 · Temps de cycle](https://becpae-tech.github.io/injection-molding-calculators/?tool=C06&lang=fr)

Avec deux empreintes, le refroidissement restant et le dosage démarrent ensemble. La phase la plus longue fixe la durée. En séquence, la production théorique diminue.

Fermeture et remplissage 4 s · Maintien 6 s · Refroidissement restant 15 s · Dosage 8 s · Ouverture et éjection 5 s

| Temps de cycle | Cadence théorique |
|---|---|
| 4 + 6 + max(15, 8) + 5 = 30 s | 2 × 3600 / 30 = 240 pièce/h |
| 4 + 6 + 15 + 8 + 5 = 38 s | 2 × 3600 / 38 ≈ 189.47 pièce/h |

Départ simultané, retenir le temps le plus long. Sinon additionner. Hors arrêts.

## [Intégrer le calculateur](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=fr&tool=C03)

**HTML · React · Vue**

Collez l’iframe dans un bloc HTML et vérifiez la hauteur sur mobile. La page HTML charge le calculateur en ligne. React et Vue utilisent la même iframe.

**Web Component**

Chargez le module une fois par page. Chaque calculateur ajuste sa hauteur.

[Copier le lien de configuration · Télécharger la page de test](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=fr&format=element&tool=C03) · [Intégration (EN / 中文)](../widgets.md)
