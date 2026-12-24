# 검색·AI 검색 유입 점검

점검일 2026-12-23. 홈페이지 개편과 글로브피디아 검색용 소개 페이지의 배포 후보를 기준으로 점검했다.

## 결과

| 항목 | 확인 결과 |
| --- | --- |
| 정적 HTML | 한·영 26개 콘텐츠 페이지 생성. JavaScript 실행 없이 제목, 본문, 이미지 대체 텍스트와 링크 확인. |
| 색인 대상 | sitemap.xml의 20개 대상과 색인 가능한 HTML 페이지 일치. 모두 홈페이지에서 일반 링크로 접근 가능. |
| 공개 전 정책 문서 | 발품 한·영 정책 6개 페이지에 noindex 적용. 사이트맵에서 제외. 기존 직접 접근 주소는 유지. |
| 언어 | 각 페이지 canonical 및 한국어·영어·x-default hreflang 상호 참조 확인. |
| 제목·설명 | 검색 대상 페이지별 제목과 설명 중복 없음. 영문 홍보 페이지 제목 최장 56자. |
| 크롤러 | robots.txt에서 Googlebot, Googlebot-Image, Bingbot, OAI-SearchBot, PerplexityBot 접근 허용. |
| 사이트 식별 | 실제 스튜디오 워드마크 기반 파비콘과 로고, Organization 및 WebSite 데이터, 한·영 공유 이미지. |
| 작품 정보 | CollectionPage와 ItemList, 글로브피디아 MobileApplication, 기능별 WebPage와 BreadcrumbList 데이터 추가. |
| 앱 정보 | 공개 앱 2.13.0과 대조한 228개 나라·지역, 88개 별자리, 26개 지원 언어, 무료 탐험팩 2편, 앱 접근 경로. |
| 파일 용량 | 제목용 글꼴 454,704 B에서 WOFF2 182,784 B로 변경. 글꼴 문자 지도와 글리프 수 일치 확인. |
| 스토어 | 한국어·영어 iOS/Google Play 4개 페이지 HTTP 200 및 앱 이름 확인. Google Play 링크에 페이지·언어별 UTM 캠페인 적용. |
| UI | 26페이지 × 4개 화면 크기, 총 104개 화면 확인. 가로 스크롤 발생 없음. 실제 언어 전환과 퀴즈 예시, 개인정보처리방침 보관본 연결 확인. |

## 운영 주소와 공개 여부

점검 당시 [운영 사이트](https://grittyworld94.github.io/)의 한·영 홈, 글로브피디아 기존 소개, robots.txt와 sitemap.xml은 HTTP 200이었다. 운영 사이트맵은 10개 URL만 포함했다. 새 작품 목록과 세계지도·지리 퀴즈·별자리·역사 페이지는 아직 배포되지 않아 404였다. 새 빌드의 색인 적합성과 운영 검색 실적은 별도로 판단해야 한다.

## 배포 후 측정

- [Google Search Console](https://search.google.com/search-console/)에서 도메인의 사이트맵 제출 상태를 확인하고, 새 소개 및 기능별 URL을 검사한다. 실제 색인, 노출, 클릭, 검색어 및 제공되는 AI 검색 실적을 확인한다.
- [Bing Webmaster Tools](https://www.bing.com/webmasters/)에서 사이트맵 등록과 색인 상태, 제공되는 AI Performance의 인용 페이지 및 검색어를 확인한다. 변경 URL에 대한 IndexNow는 등록 후 사용 여부를 검토한다.
- Play Console에서 UTM source `grittyworld_website`와 `globepedia_<페이지 또는 주제>_<언어>` 캠페인으로 홈페이지를 거친 스토어 실적을 확인한다. `web_referral`은 웹사이트 링크임을 나타낸다.
- iOS의 캠페인별 측정에는 App Store Connect Analytics에서 발급된 provider token이 필요하다. 현재 웹사이트에는 토큰이 등록되어 있지 않다. 웹 방문자의 검색·AI·SNS별 유입 및 스토어 클릭 측정에는 별도 웹 분석 설정이 필요하다. 현재는 웹 분석 스크립트가 없는 상태다.
- Google의 앱 리치 결과에는 표시 가능한 실제 리뷰 또는 평점 정보가 필요하다. 현재 사이트에는 평점 데이터를 표시하지 않으므로 앱 식별 정보만 제공한다.
- 실제 사용자 환경의 Core Web Vitals와 AI 검색 인용 여부는 운영 후 측정한다. 정적 빌드 및 브라우저 검증은 색인, 순위 또는 유입량의 보장이 아니다.

## 판단 기준

- [Google 생성형 AI 검색 최적화 공식 가이드](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google 다국어 페이지](https://developers.google.com/search/docs/specialty/international/localized-versions), [사이트 이름](https://developers.google.com/search/docs/appearance/site-names), [애플리케이션 구조화 데이터](https://developers.google.com/search/docs/appearance/structured-data/software-app)
- [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a), [Bing AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c)
- [OpenAI 검색 크롤러](https://developers.openai.com/api/docs/bots), [Perplexity 크롤러](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)
- [Google Play 유입 분석](https://support.google.com/googleplay/android-developer/answer/9859173), [App Store Connect 캠페인 링크](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links)

새 검색용 주제는 실제 앱 기능, 유용한 설명, 관련 출처를 갖춘 내용으로 추가한다. Google 공식 가이드에 따르면 llms.txt와 AI 전용 구조화 마크업은 검색 노출 요건에 포함되지 않는다.
