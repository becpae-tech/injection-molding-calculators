# Công cụ tính toán ép phun nhựa

[Trung tâm nhà phát triển ↗](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=vi) · [Ví dụ công nghiệp · C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=vi&case=cube) · [Đóng góp](../../CONTRIBUTING.md) · [Danh sách kiểm tra · v1.0](../../docs/stable.md)

[Cải tiến tại nhà máy](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=vi#fieldReports) · [Ví dụ công bố · chỉ kiểm tra phép tính](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=vi#references) · [Đóng góp đầu tiên](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=vi#first)

**Tính lại** · [C03](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=vi#review-C03) · [C04](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=vi#review-C04) · [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=vi#review-C06)

**Trục vít có nạp đủ nhựa trước khi kết thúc làm mát không?** [So sánh hai trình tự trong C06 với chu kỳ đo được.](https://becpae-tech.github.io/injection-molding-calculators/?lang=vi&tool=C06)

![C06 · Trục vít có nạp đủ nhựa trước khi kết thúc làm mát không?](../cycle-review.gif)

[WordPress · ZIP](https://becpae-tech.github.io/injection-molding-calculators/sujiao-calculators.zip) · [WordPress · Thời gian chu kỳ](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=vi&format=wordpress&tool=C06)

[Môi trường thử API ↗](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=vi)

[API cục bộ và ví dụ](../api.md) · `npm run api` · [MCP Server](../mcp.md) · [Kiểm chứng](../evidence.md) · [API vật liệu](../materials.md)

[SuJiao Mold](https://sujiaomoju.com/vi/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=vi) · [Công cụ trực tuyến](https://sujiaomoju.com/vi/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=vi) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

[Bộ công cụ tính toán ép phun nhựa mã nguồn mở · 16](https://becpae-tech.github.io/injection-molding-calculators/?lang=vi) · JavaScript / TypeScript · C01–C16

> Các mô hình chưa được thẩm định kỹ thuật độc lập. Hãy kiểm tra lại kết quả trước khi báo giá hoặc sản xuất.

## [C03 · Tính độ co ngót](https://sujiaomoju.com/vi/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=vi)

Với độ co ngót tuyến tính bằng 1% kích thước lòng khuôn và kích thước chi tiết yêu cầu là 99 mm, kích thước lòng khuôn tính được là 100 mm.

`99 mm / (1 − 0.01) = 100 mm`

## [Trung tâm tải xuống](https://sujiaomoju.com/vi/open-source/?utm_source=github&utm_medium=referral&utm_campaign=downloads&utm_content=vi#downloads)

So sánh thời gian sản xuất 50.000 sản phẩm bằng khuôn hai lòng với chu kỳ 30 và 38 giây.

[Python · Hướng dẫn cài đặt](../../python/README.md) · [Excel · C01–C16](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.xlsx) · [Jupyter · Ví dụ tính toán](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.ipynb) · [CSV · Đơn hàng mẫu](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/orders.csv)

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/demo.html) · [C01–C16](../formulas.md) · [Apache-2.0](../../LICENSE)

## [Cách đóng góp](../../CONTRIBUTING.md)

Bạn có kết quả khác? Hãy ghi rõ dữ liệu đầu vào, đơn vị, điều kiện đo và cách tính độc lập của bạn. Chỉ chia sẻ dữ liệu đã ẩn danh mà bạn được phép công bố.

## [C06 · Thời gian chu kỳ](https://becpae-tech.github.io/injection-molding-calculators/?tool=C06&lang=vi)

Với khuôn hai lòng, nếu bắt đầu làm nguội còn lại và hồi trục vít cùng lúc thì thời gian phụ thuộc vào bước dài hơn. Khi thực hiện tuần tự, sản lượng lý thuyết giảm.

Đóng và điền đầy 4 s · Giữ áp 6 s · Làm mát còn lại 15 s · Hồi trục vít 8 s · Mở và đẩy sản phẩm 5 s

| Thời gian chu kỳ | Sản lượng lý thuyết |
|---|---|
| 4 + 6 + max(15, 8) + 5 = 30 s | 2 × 3600 / 30 = 240 chiếc/h |
| 4 + 6 + 15 + 8 + 5 = 38 s | 2 × 3600 / 38 ≈ 189.47 chiếc/h |

Nếu bắt đầu cùng lúc lấy thời gian dài hơn, nếu không thì cộng. Không tính dừng máy.

## [Nhúng công cụ tính](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=vi&tool=C03)

**HTML · React · Vue**

Dán iframe vào khối HTML và kiểm tra chiều cao trên điện thoại. Trang HTML cần kết nối mạng. React và Vue dùng cùng một iframe.

**Web Component**

Chỉ tải mô-đun một lần trên mỗi trang. Mỗi máy tính tự điều chỉnh chiều cao.

[Sao chép liên kết cấu hình · Tải trang thử nghiệm](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=vi&format=element&tool=C03) · [Cách tích hợp (EN / 中文)](../widgets.md)
