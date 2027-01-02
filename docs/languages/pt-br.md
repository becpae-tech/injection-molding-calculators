# Calculadoras de moldagem por injeção de plásticos

[Central de desenvolvedores ↗](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=pt-br) · [Exemplos industriais · C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=pt-br&case=cube) · [Contribuir](../../CONTRIBUTING.md) · [Lista de verificação · v1.0](../../docs/stable.md)

[Casos de produção](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=pt-br#fieldReports) · [Exemplos publicados · só cálculo](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=pt-br#references) · [Primeiras contribuições](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=pt-br#first)

**Recalcular** · [C03](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=pt-br#review-C03) · [C04](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=pt-br#review-C04) · [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=pt-br#review-C06)

**A dosagem termina antes do fim do resfriamento?** [Compare as duas sequências no C06 com o ciclo medido.](https://becpae-tech.github.io/injection-molding-calculators/?lang=pt-br&tool=C06)

![C06 · A dosagem termina antes do fim do resfriamento?](../cycle-review.gif)

[WordPress · ZIP](https://becpae-tech.github.io/injection-molding-calculators/sujiao-calculators.zip) · [WordPress · Tempo de ciclo](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=pt-br&format=wordpress&tool=C06)

[Ambiente de testes da API ↗](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=pt-br)

[API local e exemplos](../api.md) · `npm run api` · [MCP Server](../mcp.md) · [Validação](../evidence.md) · [API de materiais](../materials.md)

[SuJiao Mold](https://sujiaomoju.com/pt-br/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=pt-br) · [Calculadoras on-line](https://sujiaomoju.com/pt-br/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=pt-br) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

[Calculadoras de código aberto para injeção de plásticos · 16](https://becpae-tech.github.io/injection-molding-calculators/?lang=pt-br) · JavaScript / TypeScript · C01–C16

> A revisão técnica independente ainda está pendente. Confira os resultados antes de elaborar um orçamento ou iniciar a produção.

## [C03 · Calcular a contração](https://sujiaomoju.com/pt-br/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=pt-br)

Para uma peça de 99 mm com contração linear de 1% em relação à dimensão da cavidade, o modelo indica uma cavidade de 100 mm.

`99 mm / (1 − 0.01) = 100 mm`

## [Central de downloads](https://sujiaomoju.com/pt-br/open-source/?utm_source=github&utm_medium=referral&utm_campaign=downloads&utm_content=pt-br#downloads)

Compare os prazos para 50 mil peças em um molde de duas cavidades com ciclos de 30 e 38 segundos.

[Python · Guia de instalação](../../python/README.md) · [Excel · C01–C16](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.xlsx) · [Jupyter · Exemplo resolvido](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.ipynb) · [CSV · Pedidos de exemplo](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/orders.csv)

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/demo.html) · [C01–C16](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Como contribuir](../../CONTRIBUTING.md)

O resultado foi diferente? Informe os dados de entrada, as unidades, as condições de medição e seu cálculo independente. Compartilhe apenas dados anonimizados com autorização para publicação.

## [C06 · Tempo de ciclo](https://becpae-tech.github.io/injection-molding-calculators/?tool=C06&lang=pt-br)

Com duas cavidades, o resfriamento restante e a dosagem começam juntos. A etapa mais longa determina a duração. Em sequência, a produção teórica cai.

Fechamento e enchimento 4 s · Recalque 6 s · Resfriamento restante 15 s · Dosagem 8 s · Abertura e extração 5 s

| Tempo de ciclo | Produção teórica |
|---|---|
| 4 + 6 + max(15, 8) + 5 = 30 s | 2 × 3600 / 30 = 240 peça/h |
| 4 + 6 + 15 + 8 + 5 = 38 s | 2 × 3600 / 38 ≈ 189.47 peça/h |

Se começarem juntos, use o maior tempo. Caso contrário, some os tempos. Sem paradas.

## [Incorporar calculadora](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=pt-br&tool=C03)

**HTML · React · Vue**

Cole o iframe em um bloco HTML e confira a altura no celular. A página HTML carrega a calculadora online. React e Vue usam o mesmo iframe.

**Web Component**

Carregue o módulo uma vez por página. A altura de cada calculadora é automática.

[Copiar link de configuração · Baixar página de teste](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=pt-br&format=element&tool=C03) · [Integração (EN / 中文)](../widgets.md)
