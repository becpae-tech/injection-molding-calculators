# حاسبات حقن البلاستيك

[SuJiao Mold](https://sujiaomoju.com/ar/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ar) · [الحاسبات عبر الإنترنت](https://sujiaomoju.com/ar/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ar) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

ثماني أدوات بلغة JavaScript لتقدير وزن القطعة وانكماشها وقوة إغلاق القالب وزمن الدورة واستهلاك الراتنج وتكلفة القطعة والقالب ومقارنة عروض الأسعار. يعمل الإصدار التجريبي باللغة الإنجليزية دون اتصال بالإنترنت.

> لم تكتمل المراجعة الهندسية المستقلة بعد. تحقّق من النتائج قبل تقديم عرض سعر أو بدء الإنتاج.

## [C03 · حساب الانكماش](https://sujiaomoju.com/ar/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ar)

إذا كان الانكماش الخطي يساوي 1٪ من بُعد تجويف القالب وكان البُعد المطلوب للقطعة 99 مم، فإن بُعد التجويف المحسوب هو 100 مم.

`99 mm / (1 − 0.01) = 100 mm`

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.5.0/demo.html) · [C01–C08](../formulas.md) · [Apache-2.0](../../LICENSE)

## [كيفية المساهمة](../../CONTRIBUTING.md)

هل حصلت على نتيجة مختلفة؟ أرفق القيم المدخلة ووحدات القياس وظروف الاختبار وطريقة حسابك المستقلة. شارك فقط بيانات مجهولة المصدر يُسمح لك بنشرها.
