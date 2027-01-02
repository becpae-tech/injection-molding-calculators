# Calculadoras de moldeo por inyección de plásticos

[Centro de desarrolladores ↗](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=es) · [Casos industriales · C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=es&case=cube) · [Contribuir](../../CONTRIBUTING.md) · [Lista de verificación · v1.0](../../docs/stable.md)

[Casos de producción](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=es#fieldReports) · [Ejemplos publicados · solo cálculo](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=es#references) · [Primeras contribuciones](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=es#first)

**Recalcular** · [C03](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=es#review-C03) · [C04](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=es#review-C04) · [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=es#review-C06)

**¿Termina la dosificación antes de que acabe el enfriamiento?** [Compara ambas secuencias en C06 con el ciclo medido.](https://becpae-tech.github.io/injection-molding-calculators/?lang=es&tool=C06)

![C06 · ¿Termina la dosificación antes de que acabe el enfriamiento?](../cycle-review.gif)

[WordPress · ZIP](https://becpae-tech.github.io/injection-molding-calculators/sujiao-calculators.zip) · [WordPress · Tiempo de ciclo](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=es&format=wordpress&tool=C06)

[Entorno de pruebas API ↗](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=es)

[API local y ejemplos](../api.md) · `npm run api` · [MCP Server](../mcp.md) · [Validación](../evidence.md) · [API de materiales](../materials.md)

[SuJiao Mold](https://sujiaomoju.com/es/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=es) · [Calculadoras en línea](https://sujiaomoju.com/es/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=es) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

[Calculadoras de código abierto para moldeo por inyección · 16](https://becpae-tech.github.io/injection-molding-calculators/?lang=es) · JavaScript / TypeScript · C01–C16

> La revisión técnica independiente está pendiente. Verifica los resultados antes de cotizar o fabricar.

## [C03 · Calcular la contracción](https://sujiaomoju.com/es/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=es)

Si la contracción lineal es del 1 % respecto a la dimensión de la cavidad y la pieza debe medir 99 mm, la cavidad debe medir 100 mm según el modelo.

`99 mm / (1 − 0.01) = 100 mm`

## [Centro de descargas](https://sujiaomoju.com/es/open-source/?utm_source=github&utm_medium=referral&utm_campaign=downloads&utm_content=es#downloads)

Compare los plazos para 50.000 piezas con un molde de dos cavidades y ciclos de 30 y 38 segundos.

[Python · Guía de instalación](../../python/README.md) · [Excel · C01–C16](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.xlsx) · [Jupyter · Ejemplo resuelto](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.ipynb) · [CSV · Pedidos de ejemplo](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/orders.csv)

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/demo.html) · [C01–C16](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Cómo colaborar](../../CONTRIBUTING.md)

¿Obtuviste otro resultado? Incluye los datos de entrada, las unidades, las condiciones de medición y tu cálculo independiente. Comparte solo datos anónimos que puedas publicar.

## [C06 · Tiempo de ciclo](https://becpae-tech.github.io/injection-molding-calculators/?tool=C06&lang=es)

Con dos cavidades, el enfriamiento restante y la recuperación del husillo empiezan juntos. La etapa más larga determina la duración. Si se realizan en serie, baja la producción teórica.

Cierre y llenado 4 s · Mantenimiento 6 s · Enfriamiento restante 15 s · Dosificación 8 s · Apertura y expulsión 5 s

| Tiempo de ciclo | Producción teórica |
|---|---|
| 4 + 6 + max(15, 8) + 5 = 30 s | 2 × 3600 / 30 = 240 pieza/h |
| 4 + 6 + 15 + 8 + 5 = 38 s | 2 × 3600 / 38 ≈ 189.47 pieza/h |

Si empiezan a la vez, usa el mayor tiempo. Si no, suma ambos. Sin paradas.

## [Insertar calculadora](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=es&tool=C03)

**HTML · React · Vue**

Pega el iframe en un bloque HTML y revisa la altura en el móvil. La página HTML carga la calculadora en línea. React y Vue usan el mismo iframe.

**Web Component**

Carga el módulo una vez por página. Cada calculadora ajusta su altura.

[Copiar enlace de configuración · Descargar página de prueba](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=es&format=element&tool=C03) · [Integración (EN / 中文)](../widgets.md)
