# Plastik enjeksiyon hesaplama araçları

[Geliştirici merkezi ↗](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=tr) · [Endüstriyel örnekler · C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=tr&case=cube) · [Katkıda bulun](../../CONTRIBUTING.md) · [Sürüm kontrol listesi · v1.0](../../docs/stable.md)

[Üretim örnekleri](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=tr#fieldReports) · [Yayımlanan örnekler · yalnızca hesap](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=tr#references) · [İlk katkılar](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=tr#first)

**Yeniden hesapla** · [C03](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=tr#review-C03) · [C04](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=tr#review-C04) · [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=tr#review-C06)

**Mal alma işlemi soğutma bitmeden tamamlanıyor mu?** [C06 ile her iki sırayı ölçülen çevrimle karşılaştırın.](https://becpae-tech.github.io/injection-molding-calculators/?lang=tr&tool=C06)

![C06 · Mal alma işlemi soğutma bitmeden tamamlanıyor mu?](../cycle-review.gif)

[WordPress · ZIP](https://becpae-tech.github.io/injection-molding-calculators/sujiao-calculators.zip) · [WordPress · Çevrim süresi](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=tr&format=wordpress&tool=C06)

[API deneme alanı ↗](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=tr)

[Yerel API ve örnekler](../api.md) · `npm run api` · [MCP Server](../mcp.md) · [Doğrulama](../evidence.md) · [Malzeme API’si](../materials.md)

[SuJiao Mold](https://sujiaomoju.com/tr/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=tr) · [Çevrimiçi araçlar](https://sujiaomoju.com/tr/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=tr) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

[Plastik enjeksiyon için açık kaynaklı hesaplama araçları · 16](https://becpae-tech.github.io/injection-molding-calculators/?lang=tr) · JavaScript / TypeScript · C01–C16

> Bağımsız mühendislik incelemesi henüz tamamlanmadı. Teklif vermeden veya üretime başlamadan önce sonuçları doğrulayın.

## [C03 · Çekme hesabı](https://sujiaomoju.com/tr/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=tr)

Kalıp boşluğu ölçüsüne göre doğrusal çekme %1 ise 99 mm hedef parça ölçüsü için hesaplanan kalıp boşluğu ölçüsü 100 mm olur.

`99 mm / (1 − 0.01) = 100 mm`

## [İndirme merkezi](https://sujiaomoju.com/tr/open-source/?utm_source=github&utm_medium=referral&utm_campaign=downloads&utm_content=tr#downloads)

İki gözlü kalıpta 50.000 parça için 30 ve 38 saniyelik çevrimlerin üretim sürelerini karşılaştırın.

[Python · Kurulum kılavuzu](../../python/README.md) · [Excel · C01–C16](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.xlsx) · [Jupyter · Çözümlü örnek](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.ipynb) · [CSV · Örnek siparişler](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/orders.csv)

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/demo.html) · [C01–C16](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Katkıda bulunma](../../CONTRIBUTING.md)

Farklı bir sonuç mu aldınız? Girdi değerlerini, birimleri, ölçüm koşullarını ve kendi hesabınızı ekleyin. Yalnızca yayımlama izniniz olan anonim verileri paylaşın.

## [C06 · Çevrim süresi](https://becpae-tech.github.io/injection-molding-calculators/?tool=C06&lang=tr)

İki gözlü kalıpta kalan soğutma ve vidanın geri dönüşü aynı anda başlarsa uzun süren aşama belirleyicidir. Ardışık çalışmada teorik üretim düşer.

Kapama ve dolum 4 s · Tutma 6 s · Kalan soğutma 15 s · Mal alma 8 s · Açma ve itme 5 s

| Çevrim süresi | Teorik üretim |
|---|---|
| 4 + 6 + max(15, 8) + 5 = 30 s | 2 × 3600 / 30 = 240 adet/h |
| 4 + 6 + 15 + 8 + 5 = 38 s | 2 × 3600 / 38 ≈ 189.47 adet/h |

Eş zamanlı başlangıçta uzun süreyi alın, aksi halde toplayın. Duruşlar hariç.

## [Hesaplayıcıyı yerleştir](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=tr&tool=C03)

**HTML · React · Vue**

iframe kodunu HTML bloğuna yapıştırıp yüksekliği telefonda kontrol edin. HTML test sayfası çevrimiçi yüklenir. React ve Vue aynı iframe öğesini kullanır.

**Web Component**

Modülü sayfa başına bir kez yükleyin. Her hesaplayıcı yüksekliğini otomatik ayarlar.

[Ayar bağlantısını kopyala · Test sayfasını indir](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=tr&format=element&tool=C03) · [Entegrasyon (EN / 中文)](../widgets.md)
