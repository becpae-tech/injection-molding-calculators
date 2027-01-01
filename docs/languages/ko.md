# 플라스틱 사출 성형 계산 도구

[SuJiao Mold](https://sujiaomoju.com/ko/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ko) · [온라인 계산 도구](https://sujiaomoju.com/ko/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ko) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

부품 중량, 성형 수축률, 형체력, 사이클 시간, 수지 소요량, 부품 단가, 금형 비용을 추정하고 견적을 비교하는 자바스크립트 도구 8종입니다. 영어 데모는 오프라인에서 실행됩니다.

> 독립적인 기술 검증이 아직 완료되지 않았습니다. 견적을 내거나 생산을 시작하기 전에 결과를 확인하세요.

## [C03 · 성형 수축률 계산](https://sujiaomoju.com/ko/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ko)

금형 캐비티 치수를 기준으로 선형 수축률이 1%이고 목표 부품 치수가 99 mm라면 계산된 캐비티 치수는 100 mm입니다.

`99 mm / (1 − 0.01) = 100 mm`

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.5.0/demo.html) · [C01–C08](../formulas.md) · [Apache-2.0](../../LICENSE)

## [참여 방법](../../CONTRIBUTING.md)

결과가 다르면 입력값과 단위, 측정 조건, 직접 계산한 과정을 알려 주세요. 공개 허가를 받은 익명 데이터만 공유해 주세요.
