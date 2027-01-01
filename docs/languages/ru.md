# Калькуляторы для литья пластмасс под давлением

[SuJiao Mold](https://sujiaomoju.com/ru/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ru) · [Онлайн-калькуляторы](https://sujiaomoju.com/ru/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ru) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

Восемь инструментов на JavaScript помогут оценить массу детали, усадку, усилие смыкания, время цикла, расход полимера, стоимость детали и пресс-формы, а также сравнить предложения поставщиков. Англоязычная демоверсия работает без интернета.

> Независимая инженерная проверка ещё не завершена. Перепроверьте результаты перед подготовкой сметы или запуском производства.

## [C03 · Расчёт усадки](https://sujiaomoju.com/ru/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ru)

Если линейная усадка составляет 1 % от размера формующей полости, то для детали размером 99 мм расчётный размер полости равен 100 мм.

`99 mm / (1 − 0.01) = 100 mm`

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.5.0/demo.html) · [C01–C08](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Как принять участие](../../CONTRIBUTING.md)

Получили другой результат? Укажите исходные данные, единицы измерения и условия испытаний, приложите свой расчёт. Используйте только обезличенные данные, разрешённые к публикации.
