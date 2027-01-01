# Công cụ tính toán ép phun nhựa

[SuJiao Mold](https://sujiaomoju.com/vi/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=vi) · [Công cụ trực tuyến](https://sujiaomoju.com/vi/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=vi) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

Tám công cụ JavaScript giúp ước tính khối lượng chi tiết, độ co ngót, lực kẹp khuôn, thời gian chu kỳ, lượng nhựa tiêu thụ, giá thành chi tiết và chi phí làm khuôn, đồng thời so sánh các báo giá. Bản demo tiếng Anh chạy ngoại tuyến.

> Các mô hình chưa được thẩm định kỹ thuật độc lập. Hãy kiểm tra lại kết quả trước khi báo giá hoặc sản xuất.

## [C03 · Tính độ co ngót](https://sujiaomoju.com/vi/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=vi)

Với độ co ngót tuyến tính bằng 1% kích thước lòng khuôn và kích thước chi tiết yêu cầu là 99 mm, kích thước lòng khuôn tính được là 100 mm.

`99 mm / (1 − 0.01) = 100 mm`

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.6.0/demo.html) · [C01–C08](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Cách đóng góp](../../CONTRIBUTING.md)

Bạn có kết quả khác? Hãy ghi rõ dữ liệu đầu vào, đơn vị, điều kiện đo và cách tính độc lập của bạn. Chỉ chia sẻ dữ liệu đã ẩn danh mà bạn được phép công bố.
