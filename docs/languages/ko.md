# 플라스틱 사출 성형 계산 도구

[개발자 센터 ↗](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ko) · [산업 사례 · C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ko&case=cube) · [기여하기](../../CONTRIBUTING.md) · [출시 점검표 · v1.0](../../docs/stable.md)

[공장 개선 사례](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ko#fieldReports) · [공개 예제 · 산술 검산만](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ko#references) · [첫 기여](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ko#first)

**다시 계산** · [C03](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ko#review-C03) · [C04](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ko#review-C04) · [C06](https://becpae-tech.github.io/injection-molding-calculators/developers/?lang=ko#review-C06)

**냉각이 끝나기 전에 계량이 완료되나요?** [C06에서 두 방식을 비교하고 실측 주기와 대조하세요.](https://becpae-tech.github.io/injection-molding-calculators/?lang=ko&tool=C06)

![C06 · 냉각이 끝나기 전에 계량이 완료되나요?](../cycle-review.gif)

[WordPress · ZIP](https://becpae-tech.github.io/injection-molding-calculators/sujiao-calculators.zip) · [WordPress · 성형 주기](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=ko&format=wordpress&tool=C06)

[API 샌드박스 ↗](https://becpae-tech.github.io/injection-molding-calculators/sandbox/?lang=ko)

[로컬 API 및 예제](../api.md) · `npm run api` · [MCP Server](../mcp.md) · [검증 자료](../evidence.md) · [소재 API](../materials.md)

[SuJiao Mold](https://sujiaomoju.com/ko/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ko) · [온라인 계산 도구](https://sujiaomoju.com/ko/calculators/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ko) · [English](../../README.md) · [简体中文](../../README.zh-CN.md)

[사출 성형용 오픈 소스 계산기 · 16](https://becpae-tech.github.io/injection-molding-calculators/?lang=ko) · JavaScript / TypeScript · C01–C16

> 독립적인 기술 검증이 아직 완료되지 않았습니다. 견적을 내거나 생산을 시작하기 전에 결과를 확인하세요.

## [C03 · 성형 수축률 계산](https://sujiaomoju.com/ko/calculators/mold-shrinkage/?utm_source=github&utm_medium=referral&utm_campaign=library&utm_content=ko)

금형 캐비티 치수를 기준으로 선형 수축률이 1%이고 목표 부품 치수가 99 mm라면 계산된 캐비티 치수는 100 mm입니다.

`99 mm / (1 − 0.01) = 100 mm`

## [다운로드 센터](https://sujiaomoju.com/ko/open-source/?utm_source=github&utm_medium=referral&utm_campaign=downloads&utm_content=ko#downloads)

2캐비티 금형으로 5만 개를 생산할 때 사이클이 30초와 38초인 경우의 소요 일수를 비교하세요.

[Python · 설치 안내](../../python/README.md) · [Excel · C01–C16](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.xlsx) · [Jupyter · 계산 예제](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/production.ipynb) · [CSV · 주문 예시](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/orders.csv)

## Node.js 22+

```sh
node examples/build-demo.mjs
node examples/compare.mjs
node --test tests/calculators.test.mjs
```

[demo.html](https://github.com/becpae-tech/injection-molding-calculators/releases/download/v0.9.15/demo.html) · [C01–C16](../formulas.md) · [Apache-2.0](../../LICENSE)

## [참여 방법](../../CONTRIBUTING.md)

결과가 다르면 입력값과 단위, 측정 조건, 직접 계산한 과정을 알려 주세요. 공개 허가를 받은 익명 데이터만 공유해 주세요.

## [C06 · 성형 주기](https://becpae-tech.github.io/injection-molding-calculators/?tool=C06&lang=ko)

2개 캐비티에서 보압 후 냉각과 계량을 동시에 시작하면 더 긴 공정 시간이 적용됩니다. 순차 진행하면 이론 생산량이 감소합니다.

형폐 및 충전 4 s · 보압 6 s · 잔여 냉각 15 s · 계량 8 s · 형개 및 취출 5 s

| 성형 주기 | 이론 생산량 |
|---|---|
| 4 + 6 + max(15, 8) + 5 = 30 s | 2 × 3600 / 30 = 240 개/h |
| 4 + 6 + 15 + 8 + 5 = 38 s | 2 × 3600 / 38 ≈ 189.47 개/h |

동시 시작 시 긴 시간, 순차 진행 시 합산합니다. 정지 시간 제외.

## [계산기 삽입](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=ko&tool=C03)

**HTML · React · Vue**

HTML 블록에 iframe을 붙여 넣고 모바일에서 높이를 확인하세요. HTML 테스트 페이지는 인터넷 연결이 필요합니다. React와 Vue는 같은 iframe을 사용합니다.

**Web Component**

페이지마다 모듈을 한 번만 불러오세요. 각 계산기의 높이는 자동으로 조정됩니다.

[설정 링크 복사 · 테스트 페이지 다운로드](https://becpae-tech.github.io/injection-molding-calculators/?builder=1&lang=ko&format=element&tool=C03) · [연동 방식 (EN / 中文)](../widgets.md)
