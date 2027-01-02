# حاسبات حقن البلاستيك

[مركز المطورين ↗](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ar) · [أمثلة صناعية · C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ar&case=cube) · [المساهمة](../../CONTRIBUTING.md) · [قائمة التحقق · v1.0](../../docs/stable.md)

[تجارب من المصانع](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ar#fieldReports) · [أمثلة منشورة للتحقق الحسابي فقط](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ar#references) · [المساهمة الأولى](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ar#first)

**إعادة الحساب** · [C03](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ar#review-C03) · [C04](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ar#review-C04) · [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ar#review-C06)

**هل ينتهي تجهيز الجرعة قبل انتهاء التبريد؟** [قارن الحالتين في C06 بزمن الدورة المقاس.](https://becpae-tech.github.io/injection-molding-calculators/?lang=ar&tool=C06)

![C06 · هل ينتهي تجهيز الجرعة قبل انتهاء التبريد؟](../cycle-review.gif)

[WordPress · ZIP](https://becpae-tech.github.io/injection-molding-calculators/sujiao-calculators.zip) · [WordPress · زمن الدورة](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=ar&format=wordpress&tool=C06)

[بيئة تجريبية للواجهة ↗](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=ar)

[واجهة محلية وأمثلة](../api.md) · `npm run api` · [MCP Server](../mcp.md) · [بيانات التحقق](../evidence.md) · [واجهة المواد](../materials.md)

[SuJiao Mold](https://sujiaomoju.com/ar/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ar) · [الحاسبات عبر الإنترنت](https://sujiaomoju.com/ar/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ar) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

[حاسبات مفتوحة المصدر لقولبة البلاستيك بالحقن · 16](https://becpae-tech.github.io/injection-molding-calculators/?lang=ar) · JavaScript / TypeScript · C01–C16

> لم تكتمل المراجعة الهندسية المستقلة بعد. تحقّق من النتائج قبل تقديم عرض سعر أو بدء الإنتاج.

## [C03 · حساب الانكماش](https://sujiaomoju.com/ar/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ar)

إذا كان الانكماش الخطي يساوي 1٪ من بُعد تجويف القالب وكان البُعد المطلوب للقطعة 99 مم، فإن بُعد التجويف المحسوب هو 100 مم.

`99 mm / (1 − 0.01) = 100 mm`

## [مركز التنزيل](https://sujiaomoju.com/ar/open-source/?utm_source=github&utm_medium=referral&utm_campaign=downloads&utm_content=ar#downloads)

قارن مدة إنتاج 50 ألف قطعة بقالب ذي تجويفين عند زمن دورة يبلغ 30 أو 38 ثانية.

[Python · دليل التثبيت](../../python/README.md) · [Excel · C01–C16](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.xlsx) · [Jupyter · مثال تطبيقي](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.ipynb) · [CSV · نماذج طلبات](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/orders.csv)

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/demo.html) · [C01–C16](../formulas.md) · [Apache-2.0](../../LICENSE)

## [كيفية المساهمة](../../CONTRIBUTING.md)

هل حصلت على نتيجة مختلفة؟ أرفق القيم المدخلة ووحدات القياس وظروف الاختبار وطريقة حسابك المستقلة. شارك فقط بيانات مجهولة المصدر يُسمح لك بنشرها.

## [C06 · زمن الدورة](https://becpae-tech.github.io/injection-molding-calculators/?tool=C06&lang=ar)

في قالب بتجويفين يبدأ التبريد المتبقي وتجهيز الجرعة التالية معًا، فتحدد المرحلة الأطول الزمن. ينخفض الإنتاج النظري عند تنفيذهما بالتتابع.

الإغلاق والملء 4 s · تثبيت الضغط 6 s · التبريد المتبقي 15 s · استرجاع اللولب 8 s · الفتح والإخراج 5 s

| زمن الدورة | الإنتاج النظري |
|---|---|
| 4 + 6 + max(15, 8) + 5 = 30 s | 2 × 3600 / 30 = 240 قطعة/h |
| 4 + 6 + 15 + 8 + 5 = 38 s | 2 × 3600 / 38 ≈ 189.47 قطعة/h |

عند البدء معًا خذ الزمن الأطول وإلا اجمع الزمنين. دون توقفات.

## [تضمين الحاسبة](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=ar&tool=C03)

**HTML · React · Vue**

ألصق iframe في كتلة HTML وتحقق من الارتفاع على الهاتف. تتطلب صفحة الاختبار اتصالاً بالإنترنت. يستخدم React وVue إطار iframe نفسه.

**Web Component**

حمّل الوحدة مرة واحدة لكل صفحة. يتغير ارتفاع كل حاسبة تلقائيًا.

[نسخ رابط الإعدادات · تنزيل صفحة الاختبار](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=ar&format=element&tool=C03) · [طريقة الدمج (EN / 中文)](../widgets.md)
