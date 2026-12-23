import type { Metadata } from "next";

import { GLOBEPEDIA, SITE_URL, localizedPath, type Locale } from "@/app/links";
import { ORGANIZATION_ID, WEBSITE_ID, pageMetadata } from "@/app/site-metadata";

// Locale tags from the released 2.13.0 app's AppLocales catalog.
const APP_LANGUAGE_CODES = [
  "ko", "en", "es", "ja", "pt-BR", "fr", "de", "it", "ru", "vi", "zh-Hans", "zh-Hant",
  "ar", "cs", "da", "el", "fi", "hu", "id", "nb", "nl", "pl", "ro", "sv", "tr", "uk",
] as const;

function languageNames(locale: Locale) {
  const names = new Intl.DisplayNames(locale, { type: "language" });
  return APP_LANGUAGE_CODES.map((code) => names.of(code)).join(", ");
}

export const TOPIC_IDS = ["world-map", "geography-quiz", "constellations", "history"] as const;
export type TopicId = (typeof TOPIC_IDS)[number];
type Screen = "globe" | "quiz" | "sky" | "passport" | "napoleon" | "darwin";
type Pair = readonly [string, string];
type Source = readonly [string, string];

type Topic = {
  title: string;
  description: string;
  heading: string;
  shortTitle: string;
  summary: string;
  screen: Screen;
  alt: string;
  sections: Pair[];
  questions?: Pair[];
  sources?: Source[];
};

export function topicPath(topic: TopicId) {
  return `${GLOBEPEDIA.path}${topic}/`;
}

export function screenPath(locale: Locale, screen: Screen) {
  return `/globepedia/${locale}/${screen}.webp`;
}

export const DISCOVERY_COPY = {
  ko: {
    title: "글로브피디아 | 3D 지구본·세계지도·지리 퀴즈",
    description: "228개 나라·지역을 3D 지구본과 세계지도에서 탐험하고 국기·수도·한국지리 퀴즈를 풀어보세요. 88개 별자리와 나폴레옹·다윈 탐험팩도 무료로 이용할 수 있습니다.",
    headline: "3D 지구본과 지리 퀴즈",
    intro: "글로브피디아는 세계지도에서 228개 나라·지역을 찾아보고 지리를 배울 수 있는 무료 앱입니다. 여권 도장, 별자리 지도, 역사 탐험팩도 들어 있습니다.",
    downloadLabel: "무료 다운로드",
    platformNote: "회원가입 없이 시작 · 26개 언어 지원",
    globeAlt: "글로브피디아의 3D 지구본 화면",
    passportAlt: "랜드마크 도장이 찍힌 나의 여권 화면",
    featuresHeading: "주요 기능",
    learnMore: "자세히 보기",
    collectionHeading: "나의 여권과 탐험 업적",
    collectionText: "나라 정보를 처음 펼쳐 읽으면 여권에 랜드마크 도장이 찍힙니다. 퀴즈 성적에 따라 도장이 성장하고, 탐험 업적과 이전 퀴즈 기록을 볼 수 있습니다.",
    facts: [["228", "나라·지역"], ["88", "별자리"], ["26", "지원 언어"], ["2", "무료 탐험팩"]],
    faqHeading: "자주 묻는 질문",
    faq: [
      ["글로브피디아는 무료인가요?", "네. iPhone과 Android에서 무료로 제공되며, 일반 퀴즈의 각 문제에서 세 번째 힌트를 요청하거나 일부 숨겨진 업적을 미리 볼 때 선택형 보상 광고가 제공됩니다."],
      ["회원가입이 필요한가요?", "가입 없이 다운로드 후 바로 지구본, 퀴즈, 여권, 별자리, 탐험팩을 이용할 수 있습니다."],
      ["인터넷 없이 사용할 수 있나요?", "기본 지구본·나라 정보, 지리 퀴즈, 별자리 지도와 탐험팩은 오프라인에서 이용할 수 있습니다. 관광지 사진을 처음 불러오거나 광고를 이용하려면 인터넷 연결이 필요합니다."],
      ["어떤 언어를 지원하나요?", `글로브피디아는 앱에서 ${APP_LANGUAGE_CODES.length}개 언어를 지원합니다. ${languageNames("ko")}. 나의 탐험에서 설정을 열고 언어를 변경할 수 있습니다.`],
    ],
    examplesHeading: "직접 풀어보기",
    examplesIntro: "문제를 눌러 정답과 해설을 확인해 보세요.",
    moreTopics: "다른 기능",
    sourcesHeading: "참고 자료와 출처",
    backToApp: "글로브피디아 소개",
    finalHeading: "글로브피디아 다운로드",
    finalText: "iPhone과 Android에서 무료로 이용할 수 있습니다.",
    historyPacks: "무료 탐험팩 2편",
    napoleonTitle: "나폴레옹과 유럽",
    napoleonCaption: "1812년 러시아 원정과 유럽의 변화",
    darwinTitle: "다윈과 비글호",
    darwinCaption: "1831~1836년 비글호 항해",
  },
  en: {
    title: "Globepedia | 3D Globe, World Map & Geography Quiz",
    description: "Explore 228 countries and territories on a 3D globe, practice flags and capitals, discover 88 constellations, and follow Napoleon and Darwin in two free map-based stories.",
    headline: "3D globe and geography quizzes",
    intro: "Globepedia is a free app for learning about 228 countries and territories on a 3D globe or flat world map. It also includes a passport, constellation map and historical exploration packs.",
    downloadLabel: "Download free",
    platformNote: "No sign-up required · 26 languages",
    globeAlt: "The interactive 3D globe in Globepedia",
    passportAlt: "A landmark stamp collected in My passport",
    featuresHeading: "Features",
    learnMore: "Learn more",
    collectionHeading: "Passport and achievements",
    collectionText: "Open a country’s details for the first time to collect a landmark stamp. Stamps develop as you improve your quiz results. Your passport, achievements and quiz history record what you have explored in the app.",
    facts: [["228", "Countries & territories"], ["88", "Constellations"], ["26", "App languages"], ["2", "Free exploration packs"]],
    faqHeading: "Frequently asked questions",
    faq: [
      ["Is Globepedia free?", "Yes. Globepedia is free on iPhone and Android. Optional rewarded ads are offered for the third hint in a regular quiz question and to preview certain hidden achievements."],
      ["Do I need an account?", "No sign-up is required to use the globe, quizzes, passport, constellations, or exploration packs."],
      ["Does Globepedia work offline?", "The basic globe, country information, geography quizzes, constellation map and exploration packs work offline. An internet connection is needed to fetch attraction photos and display ads."],
      ["What languages does Globepedia support?", `The app supports ${APP_LANGUAGE_CODES.length} languages: ${languageNames("en")}. Open Settings in My exploration to change your language.`],
    ],
    examplesHeading: "Try a few questions",
    examplesIntro: "Open a question to see the answer and explanation.",
    moreTopics: "Other features",
    sourcesHeading: "References and credits",
    backToApp: "About Globepedia",
    finalHeading: "Download Globepedia",
    finalText: "Free on iPhone and Android.",
    historyPacks: "Two free exploration packs",
    napoleonTitle: "Napoleon and Europe",
    napoleonCaption: "The 1812 Russian campaign and a changing Europe",
    darwinTitle: "Darwin and the Beagle",
    darwinCaption: "The voyage of the Beagle, 1831–1836",
  },
} as const;

export const TOPICS: Record<Locale, Record<TopicId, Topic>> = {
  ko: {
    "world-map": {
      title: "3D 지구본과 세계지도",
      description: "무료 3D 지구본과 평면 세계지도 앱에서 228개 나라와 지역, 수도, 국기, 현지 시각과 나라 정보를 찾아보세요.",
      heading: "지구본을 돌리며 세계지도 익히기",
      shortTitle: "3D 지구본과 세계지도",
      summary: "228개 나라·지역의 위치부터 수도, 인구, 현지 시각까지 살펴보세요.",
      screen: "globe",
      alt: "지구본에 국가 위치와 지도 조작 버튼이 표시된 화면",
      sections: [
        ["입체 지구본과 평면 지도", "글로브피디아에서 지구본을 돌리고 확대해 나라를 찾아보세요. 오른쪽 아래 레이어 버튼에서 평면 세계지도로 전환할 수 있습니다. 지도 보기와 테마는 다음 실행에도 유지됩니다."],
        ["나라 상세 정보", "수도, 국기, 화폐, 현지 시각과 대표 관광지를 확인할 수 있습니다. 확인된 인구·면적·공용어도 표시합니다. 현지 시각은 수도의 시간대를 기준으로 계산하며 사진·데이터 출처는 나의 탐험의 설정에서 볼 수 있습니다."],
        ["비행 경로로 거리 감각 익히기", "두 공항을 선택하면 지구본이나 평면 지도에서 연결 경로와 거리, 예상 비행 시간을 볼 수 있습니다. 길이와 시간은 지리 학습용 추정치입니다."],
        ["나라별 여권 도장", "나라 상세를 처음 펼쳐 읽으면 여권에 랜드마크 도장이 찍힙니다. 앱에서 살펴본 나라를 기록합니다."],
      ],
    },
    "geography-quiz": {
      title: "세계지리 퀴즈·국기·수도·한국지리",
      description: "무료 세계지리 퀴즈로 나라 위치, 국기, 수도, 지역을 익히고 한국의 시·도와 시·군을 지도에서 찾아보세요.",
      heading: "국기, 수도, 나라 위치를 퀴즈로 익히기",
      shortTitle: "세계지리와 한국지리 퀴즈",
      summary: "대륙별 나라 찾기와 국기·수도 맞히기. 오늘의 퀴즈와 오답 복습까지.",
      screen: "quiz",
      alt: "지도에서 나라의 위치를 찾아 답하는 세계지리 퀴즈 화면",
      sections: [
        ["나라 위치 찾기", "세계지도를 보고 나라가 있는 위치를 직접 눌러 답합니다. 전체 세계 또는 대륙별로 연습하며 입문·노말·하드 난이도를 선택할 수 있습니다."],
        ["국기·수도·지역 퀴즈", "국기와 나라 이름을 연결하고 수도를 맞히면서 각 나라의 위치와 특징을 익힙니다. 나라 정보를 열어 틀린 문제의 내용을 복습할 수 있습니다."],
        ["한국지리 퀴즈", "한국의 시·도와 시·군 위치를 지도에서 연습합니다. 지역별 출제 범위를 선택하고 한 판씩 최고 기록을 쌓을 수 있습니다."],
        ["오늘의 퀴즈와 오답 복습", "매일 국기와 수도 문제를 풀고 두 문제를 모두 맞히면 지도에서 나라를 찾는 문제가 나옵니다. 최근 7일의 결과를 볼 수 있고, 완료한 답안을 확인하고 일반 국기·수도·지역 퀴즈의 오답을 다시 풀 수 있습니다."],
      ],
      questions: [
        ["브라질의 수도는 어디일까요?", "브라질리아입니다. 브라질 중서부에 있으며 1960년 4월 21일에 수도로 출범했습니다."],
        ["케냐는 어느 대륙에 있을까요?", "아프리카입니다. 동아프리카에 위치하며 수도는 나이로비입니다."],
        ["대한민국의 제주도는 한반도의 어느 쪽에 있을까요?", "남쪽입니다. 한반도 남해안에서 떨어진 섬으로, 한국지리 퀴즈에서 시·도와 시·군의 위치를 익힐 수 있습니다."],
      ],
      sources: [["브라질 연방정부 · 브라질리아 소개", "https://www.gov.br/g20/en/about-the-g20/host-cities/brasilia-df"]],
    },
    constellations: {
      title: "별자리 지도 앱·88개 별자리",
      description: "88개 별자리를 천구와 도시의 하늘에서 찾아보고, 별자리 판화와 신화·이야기를 읽으며 두 도시의 밤하늘을 비교해 보세요.",
      heading: "밤하늘에서 만나는 88개 별자리",
      shortTitle: "별자리 지도",
      summary: "천구를 돌리고 도시마다 다른 하늘을 비교하세요. 88개 별자리의 판화와 이야기까지.",
      screen: "sky",
      alt: "페가수스자리의 별 연결선과 판화 및 이야기가 표시된 별자리 화면",
      sections: [
        ["별자리는 몇 개일까요?", "국제천문연맹(IAU)은 하늘 전체를 88개 별자리 영역으로 구분합니다. 글로브피디아에서는 88개 별자리를 검색하고, 연결선과 대표 그림, 설명 및 이야기를 확인할 수 있습니다."],
        ["전체 하늘과 안에서 보는 하늘", "나의 탐험에서 별자리를 열고 천구를 회전하거나 도시의 하늘에서 보는 모드로 전환할 수 있습니다. 검색으로 별자리를 찾아 연결선과 그림, 설명을 확인할 수도 있습니다."],
        ["도시별 밤하늘 비교", "관측 도시와 날짜·시간을 고르면 해당 위치에서 계산한 별자리의 방향과 지평선 위·아래 위치를 확인할 수 있습니다. 서울과 케이프타운처럼 다른 반구에 있는 도시의 하늘도 비교할 수 있어요."],
        ["별자리 이야기 읽기", "별자리의 이름과 모양, 관련 신화와 이야기를 알아봅니다. 실제 관측 가능 여부는 날씨, 빛 공해, 주변 지형 등에 따라서도 달라질 수 있습니다."],
      ],
      sources: [["국제천문연맹(IAU) · 공식 별자리 안내", "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"]],
    },
    history: {
      title: "세계사 지도·나폴레옹과 다윈 탐험팩",
      description: "나폴레옹의 유럽과 다윈의 비글호 항해를 지도 속 이동 경로, 이야기, 복습 문제로 알아보는 무료 역사 탐험팩 두 편을 만나보세요.",
      heading: "역사의 여정을 지도 위에서 따라가기",
      shortTitle: "역사 탐험팩",
      summary: "나폴레옹의 유럽과 다윈의 항해를 따라 읽고 지도와 복습 문제로 기억하세요.",
      screen: "napoleon",
      alt: "나폴레옹의 1812년 러시아 원정 경로와 설명을 함께 보여주는 지도",
      sections: [
        ["나폴레옹과 유럽", "성장과 집권, 제국의 확장, 1812년 러시아 원정, 동맹의 변화, 워털루와 유배를 차례로 알아봅니다. 지도에서 이동한 지점과 시대별 세력권의 변화를 함께 살펴보세요."],
        ["다윈과 비글호", "1831년 시작된 비글호의 항해를 출항부터 남아메리카 해안의 화석, 안데스, 갈라파고스, 인도양의 산호초와 귀국까지 따라갑니다. 장소와 관찰 내용이 어떻게 연결되는지 알아볼 수 있습니다."],
        ["읽는 방법과 기록", "나의 탐험에서 탐험팩을 열면 지도 위 경로와 장면별 이야기를 볼 수 있습니다. 지도·객관식 문제로 복습하고, 중단한 곳부터 이어 읽을 수 있습니다. 두 편 모두 26개 언어로 오프라인에서 읽을 수 있으며 진행 기록은 기기에 저장됩니다. 역사 지도와 경로는 자료에 근거한 학습용 재구성입니다."],
      ],
      sources: [
        ["Fondation Napoléon · 1812년 유럽 지도", "https://www.napoleon.org/en/histoire-des-2-empires/cartes/carte-de-leurope-en-1812/"],
        ["Darwin Online · Kees Rookmaaker, 비글호 항해 일정", "https://darwin-online.org.uk/converted/Ancillary/Rookmaaker_Beagle_Itinerary_A575.html"],
        ["역사 지도 데이터 · Cliopatria, Seshat Global History Databank", "https://github.com/Seshat-Global-History-Databank/cliopatria"],
        ["Cliopatria 데이터 라이선스 · CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"],
        ["지도 바탕 자료 · Natural Earth (Public Domain)", "https://www.naturalearthdata.com/about/terms-of-use/"],
      ],
    },
  },
  en: {
    "world-map": {
      title: "Interactive 3D Globe & World Map",
      description: "Explore 228 countries and territories with a free interactive 3D globe and flat world map. Find capitals, flags, local times, and country facts.",
      heading: "Explore the world on a 3D globe and flat map",
      shortTitle: "3D globe and world map",
      summary: "Explore the locations, capitals, populations, and local times of 228 countries and territories.",
      screen: "globe",
      alt: "An interactive 3D globe with country locations and map controls",
      sections: [
        ["Switch between globe and world map", "Rotate and zoom the globe to select a country. Use the layers button in the lower right corner to switch to the flat world map. Your chosen map view and theme are saved for the next launch."],
        ["Explore country facts", "Find the capital, flag, currency, local time and notable attractions, together with population, area and official language data where available. Local time is based on the capital. Photo and data credits are available in Settings in My exploration."],
        ["Learn distances with flight routes", "Choose two airports to see their connecting route, approximate distance, and estimated flight time on the globe or flat map. The estimates are intended for geographical learning."],
        ["Country passport stamps", "Open the full details of a country for the first time to add a landmark stamp to your passport. Your passport records the places you have explored in the app."],
      ],
    },
    "geography-quiz": {
      title: "Geography Quiz: Flags, Capitals & Countries",
      description: "Practice country locations, flags, capitals, and regions with free geography quizzes. Find Korea's provinces, cities, and counties on the map.",
      heading: "Learn countries, flags, and capitals with geography quizzes",
      shortTitle: "World and Korean geography quizzes",
      summary: "Find countries on the map, practice flags and capitals, take the daily quiz, and review mistakes.",
      screen: "quiz",
      alt: "A world geography quiz asking you to find the Philippines on a map",
      sections: [
        ["Find countries on the map", "Tap the location of a country on the map to answer. Practice worldwide or choose a continent, and select a difficulty level to match your experience."],
        ["Flags, capitals, and regions", "Match flags to countries and identify capitals to build familiarity with countries around the world. Open country details while reviewing what you've learned."],
        ["Korean geography", "Learn the locations of Korea's provinces, cities, and counties. Choose a region and build your best scores one round at a time."],
        ["Daily quiz and review", "Answer both daily flag and capital questions correctly to get a map question. See your results from the past 7 days. Review completed rounds and retry wrong answers from regular flag, capital and region quizzes."],
      ],
      questions: [
        ["What is the capital of Brazil?", "Brasília. It is in Brazil’s Central-West region and was inaugurated on April 21, 1960."],
        ["Which continent is Kenya in?", "Africa. Kenya lies in East Africa, and its capital is Nairobi."],
        ["Where is Jeju Island in relation to the Korean Peninsula?", "To the south. It lies off the southern coast of the Korean Peninsula. Practice provinces and local geography in the Korean geography quiz."],
      ],
      sources: [["Brazilian government · About Brasília", "https://www.gov.br/g20/en/about-the-g20/host-cities/brasilia-df"]],
    },
    constellations: {
      title: "Constellation Map App: 88 Constellations",
      description: "Find 88 constellations on an interactive celestial globe and sky map, read their stories, reveal illustrations, and compare the sky over two cities.",
      heading: "Discover all 88 constellations in the night sky",
      shortTitle: "Constellation sky map",
      summary: "Rotate the celestial sphere, compare city skies, and discover constellation illustrations and stories.",
      screen: "sky",
      alt: "The Pegasus constellation with star lines, artwork, and its story",
      sections: [
        ["How many constellations are there?", "The International Astronomical Union (IAU) recognizes 88 regions of the sky as constellations. In Globepedia you can search all 88, reveal their star patterns and illustrations, and read their descriptions and stories."],
        ["Explore the celestial sphere and inner sky", "Open Constellations in My exploration. Rotate the celestial sphere or switch to the view from a selected city. Search or tap a constellation to see its star pattern, illustration and description."],
        ["Compare the sky over two cities", "Choose a city, date, and time to see the calculated positions of constellations in relation to that city's horizon. Compare cities in different hemispheres, such as Seoul and Cape Town."],
        ["Read stories behind the stars", "Discover the origins of constellation names, traditional myths, and other stories. Actual visibility also depends on weather, light pollution, and the surrounding landscape."],
      ],
      sources: [["International Astronomical Union · The Constellations", "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"]],
    },
    history: {
      title: "History Map: Napoleon & Darwin",
      description: "Follow Napoleon's European campaigns and Darwin's voyage aboard the Beagle with interactive maps, historical stories, and review questions in two free exploration packs.",
      heading: "Follow historical journeys across the map",
      shortTitle: "Historical exploration packs",
      summary: "Read Napoleon's story and follow Darwin's voyage through real places, routes, and review questions.",
      screen: "napoleon",
      alt: "A map and story of Napoleon's Russian campaign in 1812",
      sections: [
        ["Napoleon and Europe", "Follow Napoleon's early life, rise to power, imperial expansion, the 1812 Russian campaign, shifting alliances, Waterloo, and exile. See the places involved and how the balance of power changed on the map."],
        ["Darwin and the Beagle", "Follow the voyages that began in 1831, from departure to coastal fossils in South America, the Andes, the Galápagos, Indian Ocean reefs, and the return home. See how observations relate to the places Darwin visited."],
        ["Reading and progress", "Open an exploration pack from My exploration. Follow each route, read the story and answer map or multiple-choice review questions. Both packs are available offline in all 26 app languages, and your progress is saved on your device. The historical maps and routes are educational reconstructions based on source material."],
      ],
      sources: [
        ["Fondation Napoléon · Map of Europe in 1812", "https://www.napoleon.org/en/histoire-des-2-empires/cartes/carte-de-leurope-en-1812/"],
        ["Darwin Online · Kees Rookmaaker, Beagle itinerary", "https://darwin-online.org.uk/converted/Ancillary/Rookmaaker_Beagle_Itinerary_A575.html"],
        ["Historical map data · Cliopatria, Seshat Global History Databank", "https://github.com/Seshat-Global-History-Databank/cliopatria"],
        ["Cliopatria data license · CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"],
        ["Base map data · Natural Earth (Public Domain)", "https://www.naturalearthdata.com/about/terms-of-use/"],
      ],
    },
  },
};

export function globepediaMetadata(locale: Locale, topic?: TopicId): Metadata {
  const copy = topic ? TOPICS[locale][topic] : DISCOVERY_COPY[locale];
  const path = topic ? topicPath(topic) : GLOBEPEDIA.path;
  const title = topic ? `${copy.title} | ${locale === "ko" ? "글로브피디아" : "Globepedia"}` : copy.title;
  const base = pageMetadata(locale, path, copy.description, title);
  const image = { url: `/globepedia/${locale}/share${topic ? `-${topic}` : ""}.jpg`, width: 1200, height: 630, alt: copy.title };
  return {
    ...base,
    title: { absolute: title },
    openGraph: { ...base.openGraph, title, images: [image] },
    twitter: { card: "summary_large_image", title, description: copy.description, images: [image.url] },
    robots: { googleBot: { "max-image-preview": "large" } },
  };
}

export function applicationSchema(locale: Locale, topic?: TopicId) {
  const copy = topic ? TOPICS[locale][topic] : DISCOVERY_COPY[locale];
  const appId = `${SITE_URL}${GLOBEPEDIA.path}#app`;
  const appUrl = `${SITE_URL}${localizedPath(locale, GLOBEPEDIA.path)}`;
  const url = topic ? `${SITE_URL}${localizedPath(locale, topicPath(topic))}` : appUrl;
  const appName = locale === "ko" ? "글로브피디아" : "Globepedia";
  const breadcrumbItems = [
    { name: locale === "ko" ? "홈" : "Home", item: `${SITE_URL}${localizedPath(locale, "/")}` },
    { name: appName, item: appUrl },
    ...(topic ? [{ name: TOPICS[locale][topic].shortTitle, item: url }] : []),
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: copy.title,
        description: copy.description,
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
        ...(topic ? { about: { "@id": appId } } : { mainEntity: { "@id": appId } }),
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: breadcrumbItems.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          ...item,
        })),
      },
      ...(!topic ? [{
        "@type": "MobileApplication",
        "@id": appId,
        name: "Globepedia",
        alternateName: "글로브피디아",
        description: copy.description,
        url: appUrl,
        mainEntityOfPage: { "@id": `${url}#page` },
        applicationCategory: "EducationalApplication",
        operatingSystem: "iOS, Android",
        inLanguage: APP_LANGUAGE_CODES,
        image: `${SITE_URL}/globepedia/icon.webp`,
        screenshot: TOPIC_IDS.map((id) => `${SITE_URL}${screenPath(locale, TOPICS[locale][id].screen)}`),
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        installUrl: Object.values(GLOBEPEDIA.storeLinks[locale]),
        publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "grittyworld", url: SITE_URL },
      }] : []),
    ],
  };
}
