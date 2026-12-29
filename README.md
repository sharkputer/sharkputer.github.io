# CodeReal

개발, AI 활용, 직접 만난 이슈와 C언어 강의를 기록하는 블로그의 소스입니다.

- 주소: <https://sharkputer.github.io>
- 만든 도구: [Jekyll](https://jekyllrb.com/)과 공식 플러그인(jekyll-seo-tag·jekyll-sitemap·jekyll-archives). 테마 없이 자체 레이아웃이에요.
- [chirpy-starter](https://github.com/cotes2020/chirpy-starter)에서 시작해서 배포 워크플로(`.github/workflows`)와 개발 도구 설정 일부가 그대로 남아 있어요.

## 어디에 무엇이 있나

| 위치 | 내용 |
|---|---|
| `_posts/` | 글 |
| `_data/series.yml` | 시리즈 목록과 표지 색 |
| `_layouts/` · `_includes/` | 화면 틀 |
| `assets/css/style.css` | 스타일 |
| `assets/css/palette.css` | 시리즈 표지 색표(생성 파일) |
| `assets/js/site.js` | 밝음·어두움, 메뉴 버튼, 목차 |
| `_tabs/` | 위쪽 메뉴 페이지 |

미리보기: `bundle exec jekyll serve` → <http://127.0.0.1:4000>

## 라이선스

이 저장소에는 성격이 다른 두 가지가 함께 있어서 라이선스를 나눠 적습니다.

| 대상 | 라이선스 |
|---|---|
| 글과 그림(`_posts/`, `_tabs/`의 본문, 글에 쓴 이미지) | © CodeReal, [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.ko) (저작자표시-비영리 4.0 국제) |
| 손글씨 글꼴(`assets/fonts/hand.woff2`) | [SIL OFL 1.1](assets/fonts/OFL.txt). 나눔손글씨 펜에서 쓰는 글자만 뽑아 이름을 바꿨어요 |
| 글에 실린 코드 예시 | [MIT](LICENSE) |
| 사이트 소스(설정, 레이아웃, 스타일, 스크립트) | [MIT](LICENSE). chirpy-starter에서 온 부분의 저작권은 Cotes Chung에게 있습니다. |

- 글은 출처(CodeReal, 글 주소)를 밝히면 비영리 목적으로 공유하고 고쳐 쓸 수 있습니다. 상업적으로 쓰려면 이 저장소의 이슈로 먼저 문의해 주세요.
- 글 속 코드는 회사 일을 포함해 자유롭게 쓸 수 있습니다. MIT 조건대로 저작권 표시만 남겨 주세요.
- 저장소 맨 위의 `LICENSE` 파일(MIT)은 코드에만 해당하고, 글에는 적용되지 않습니다.

## AI 학습

검색엔진과 AI 답변 서비스가 글을 찾아 인용하는 것은 허용하고, AI 모델 학습용 수집은 [robots.txt](assets/robots.txt)로 거부합니다. 단, 구글의 Google-Extended는 Gemini 학습과 Gemini 앱 인용이 한 설정으로 묶여 있어서 인용을 잃지 않도록 열어 둡니다.
