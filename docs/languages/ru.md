# Калькуляторы для литья пластмасс под давлением

[Центр разработчика ↗](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ru) · [Примеры из отрасли · C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ru&case=cube) · [Участие](../../CONTRIBUTING.md) · [Контрольный список · v1.0](../../docs/stable.md)

[Примеры с производства](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ru#fieldReports) · [Опубликованные примеры · только расчёт](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ru#references) · [Первый вклад](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ru#first)

**Пересчитать** · [C03](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ru#review-C03) · [C04](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ru#review-C04) · [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ru#review-C06)

**Заканчивается ли набор дозы до конца охлаждения?** [Сравните оба варианта в C06 с измеренным циклом.](https://becpae-tech.github.io/injection-molding-calculators/?lang=ru&tool=C06)

![C06 · Заканчивается ли набор дозы до конца охлаждения?](../cycle-review.gif)

[WordPress · ZIP](https://becpae-tech.github.io/injection-molding-calculators/sujiao-calculators.zip) · [WordPress · Время цикла](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=ru&format=wordpress&tool=C06)

[Песочница API ↗](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=ru)

[Локальный API и примеры](../api.md) · `npm run api` · [MCP Server](../mcp.md) · [Проверка](../evidence.md) · [API материалов](../materials.md)

[SuJiao Mold](https://sujiaomoju.com/ru/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ru) · [Онлайн-калькуляторы](https://sujiaomoju.com/ru/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ru) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

[Открытые калькуляторы для литья пластмасс под давлением · 16](https://becpae-tech.github.io/injection-molding-calculators/?lang=ru) · JavaScript / TypeScript · C01–C16

> Независимая инженерная проверка ещё не завершена. Перепроверьте результаты перед подготовкой сметы или запуском производства.

## [C03 · Расчёт усадки](https://sujiaomoju.com/ru/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ru)

Если линейная усадка составляет 1 % от размера формующей полости, то для детали размером 99 мм расчётный размер полости равен 100 мм.

`99 mm / (1 − 0.01) = 100 mm`

## [Центр загрузок](https://sujiaomoju.com/ru/open-source/?utm_source=github&utm_medium=referral&utm_campaign=downloads&utm_content=ru#downloads)

Сравните сроки выпуска 50 000 деталей в двухгнёздной форме при циклах 30 и 38 секунд.

[Python · Инструкция по установке](../../python/README.md) · [Excel · C01–C16](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.xlsx) · [Jupyter · Пример расчёта](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.ipynb) · [CSV · Примеры заказов](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/orders.csv)

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/demo.html) · [C01–C16](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Как принять участие](../../CONTRIBUTING.md)

Получили другой результат? Укажите исходные данные, единицы измерения и условия испытаний, приложите свой расчёт. Используйте только обезличенные данные, разрешённые к публикации.

## [C06 · Время цикла](https://becpae-tech.github.io/injection-molding-calculators/?tool=C06&lang=ru)

В двухгнёздной форме при одновременном начале остаточного охлаждения и набора дозы учитывают более долгий этап. При последовательной работе расчётная производительность снижается.

Смыкание и заполнение 4 s · Выдержка 6 s · Остаток охлаждения 15 s · Набор дозы 8 s · Раскрытие и выталкивание 5 s

| Время цикла | Теоретический выпуск |
|---|---|
| 4 + 6 + max(15, 8) + 5 = 30 s | 2 × 3600 / 30 = 240 шт./h |
| 4 + 6 + 15 + 8 + 5 = 38 s | 2 × 3600 / 38 ≈ 189.47 шт./h |

При общем старте берите большее время, иначе сумму. Без простоев.

## [Встроить калькулятор](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=ru&tool=C03)

**HTML · React · Vue**

Вставьте iframe в блок HTML и проверьте высоту на телефоне. Тестовая страница загружает калькулятор через интернет. Для React и Vue используется тот же iframe.

**Web Component**

Подключите модуль один раз на странице. Высота каждого калькулятора меняется автоматически.

[Скопировать ссылку на настройки · Скачать тестовую страницу](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=ru&format=element&tool=C03) · [Интеграция (EN / 中文)](../widgets.md)
