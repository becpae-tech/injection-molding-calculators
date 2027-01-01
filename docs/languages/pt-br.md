# Calculadoras de moldagem por injeção de plásticos

[SuJiao Mold](https://sujiaomoju.com/pt-br/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=pt-br) · [Calculadoras on-line](https://sujiaomoju.com/pt-br/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=pt-br) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

Oito ferramentas em JavaScript para estimar a massa da peça, a contração, a força de fechamento, o tempo de ciclo, o consumo de resina e os custos da peça e do molde, além de comparar orçamentos. A demonstração em inglês funciona sem conexão.

> A revisão técnica independente ainda está pendente. Confira os resultados antes de elaborar um orçamento ou iniciar a produção.

## [C03 · Calcular a contração](https://sujiaomoju.com/pt-br/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=pt-br)

Para uma peça de 99 mm com contração linear de 1% em relação à dimensão da cavidade, o modelo indica uma cavidade de 100 mm.

`99 mm / (1 − 0.01) = 100 mm`

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.5.1/demo.html) · [C01–C08](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Como contribuir](../../CONTRIBUTING.md)

O resultado foi diferente? Informe os dados de entrada, as unidades, as condições de medição e seu cálculo independente. Compartilhe apenas dados anonimizados com autorização para publicação.
