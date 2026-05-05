# Presentation Workspace

이 폴더는 현재 `중3 생활기록부 시장조사` PPT를 생성하고 검증하는 작업공간이다.

## 중요한 위치

| 경로 | 역할 |
| --- | --- |
| `src/build_m3_market_pain_persona_competitor_market_only_deck.mjs` | 114장 PPT 생성 스크립트 |
| `output/m3_market_pain_persona_competitor_market_only_v1.pptx` | 현재 유효 PPTX |
| `scratch/m3_market_pain_persona_competitor_market_only_v1/previews/` | PNG 미리보기 |
| `scratch/m3_market_pain_persona_competitor_market_only_v1/export_report.json` | 생성 보고서 |
| `scratch/m3_market_pain_persona_competitor_market_only_v1/contact_sheet.png` | 전체 미리보기 |

## 실행

```powershell
cd presentation_workspace/c1_market_deck
node src/build_m3_market_pain_persona_competitor_market_only_deck.mjs
```

## 정리 상태

- 이전 PPT 생성 스크립트와 이전 산출물은 활성 폴더에서 제거했다.
- `중3_시장조사.pptx`와 `~$중3_시장조사.pptx`는 다른 프로세스가 사용 중이라 삭제하지 못했다. 닫히면 제거 대상이다.
