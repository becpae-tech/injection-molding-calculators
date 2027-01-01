# Plastik enjeksiyon hesaplama araçları

[SuJiao Mold](https://sujiaomoju.com/tr/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=tr) · [Çevrimiçi araçlar](https://sujiaomoju.com/tr/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=tr) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

Sekiz JavaScript aracıyla parça ağırlığını, çekme oranını, kalıp kapama kuvvetini, çevrim süresini, reçine tüketimini, parça ve kalıp maliyetlerini hesaplayabilir, teklifleri karşılaştırabilirsiniz. İngilizce demo çevrimdışı çalışır.

> Bağımsız mühendislik incelemesi henüz tamamlanmadı. Teklif vermeden veya üretime başlamadan önce sonuçları doğrulayın.

## [C03 · Çekme hesabı](https://sujiaomoju.com/tr/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=tr)

Kalıp boşluğu ölçüsüne göre doğrusal çekme %1 ise 99 mm hedef parça ölçüsü için hesaplanan kalıp boşluğu ölçüsü 100 mm olur.

`99 mm / (1 − 0.01) = 100 mm`

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.5.1/demo.html) · [C01–C08](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Katkıda bulunma](../../CONTRIBUTING.md)

Farklı bir sonuç mu aldınız? Girdi değerlerini, birimleri, ölçüm koşullarını ve kendi hesabınızı ekleyin. Yalnızca yayımlama izniniz olan anonim verileri paylaşın.
