# Calculadoras de moldeo por inyección de plásticos

[SuJiao Mold](https://sujiaomoju.com/es/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=es) · [Calculadoras en línea](https://sujiaomoju.com/es/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=es) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

Ocho herramientas en JavaScript para estimar el peso de la pieza, la contracción, la fuerza de cierre, el tiempo de ciclo, el consumo de resina y los costos de la pieza y del molde, y para comparar cotizaciones. La demostración en inglés funciona sin conexión.

> La revisión técnica independiente está pendiente. Verifica los resultados antes de cotizar o fabricar.

## [C03 · Calcular la contracción](https://sujiaomoju.com/es/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=es)

Si la contracción lineal es del 1 % respecto a la dimensión de la cavidad y la pieza debe medir 99 mm, la cavidad debe medir 100 mm según el modelo.

`99 mm / (1 − 0.01) = 100 mm`

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.5.1/demo.html) · [C01–C08](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Cómo colaborar](../../CONTRIBUTING.md)

¿Obtuviste otro resultado? Incluye los datos de entrada, las unidades, las condiciones de medición y tu cálculo independiente. Comparte solo datos anónimos que puedas publicar.
