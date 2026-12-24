---
name: grittyworld
colors:
  studio-surface: "#F9FAF7"
  ink: "#1B2731"
  muted: "#435363"
  rule: "#CBD4D7"
  studio-accent: "#006F74"
  globepedia-cover: "#DCEAF6"
  globepedia-dark: "#0D141D"
  globepedia-panel: "#142331"
  globepedia-accent: "#B9D7EB"
typography:
  headline:
    fontFamily: "Wanted Sans"
    fontWeight: 700
  body:
    fontFamily: "system-ui"
    fontSize: 1rem
    lineHeight: 1.7
rounded:
  work-card: 1.5rem
  store-link: 0.65rem
---

## Overview

그릿한세상은 한국의 독립 개발 스튜디오다. 홈페이지에서 공개된 앱과 게임을 찾아 상세 소개나 스토어로 이동할 수 있어야 한다.

## Colors

스튜디오 홈은 밝은 바탕과 짙은 글자를 사용한다. 앱·게임별 카드 색은 해당 작품의 실제 이미지와 맞춘다. 글로브피디아 상세는 별자리 화면의 짙은 남색과 밝은 지도 화면을 참고한다.

## Typography

제목은 Wanted Sans Bold, 본문은 플랫폼 기본 글꼴을 사용한다. 한글은 읽기 좋은 어절 단위로 줄을 나누고 영어는 문장형 제목을 사용한다.

## Layout

홈의 소개는 짧게 구성해 첫 화면에서 실제 작품을 발견할 수 있게 한다. 작품 목록은 공개된 항목을 앱과 게임으로 분류하고, 상세 소개는 작품의 성격에 맞춰 배치한다. 최근 소식은 버전과 변경 내용을 읽기 좋은 목록으로 제공한다.

## Voice & Content Strategy

- 실제로 제공하는 기능과 사용자가 할 수 있는 행동을 소개한다.
- 한영 문장은 같은 정보를 전달하되 각 언어에 맞게 자연스럽게 작성한다.
- 출시 기록에 없는 기능, 성과, 수상 이력, 개발 일화, 사용자 후기 등을 만들지 않는다.
- 제품 소개와 다운로드, 개인정보처리방침, 문의 경로를 쉽게 찾을 수 있게 한다.
- 설명이 반복되면 한곳에 두고, 제목은 해당 영역의 내용을 바로 알려준다.

## Components

디자인 토큰의 구현은 `app/globals.css`, 스튜디오·작품 목록은 `app/studio.css`, 글로브피디아 상세와 기능별 소개는 `app/globepedia.css`에서 관리한다. 제품 문구와 출시 소식은 `app/site-copy.ts`, 글로브피디아 기능별 콘텐츠는 `app/globepedia-discovery.ts`를 참고한다.

## Do's and Don'ts

- 실제 출시 버전의 앱 화면과 승인된 게임 화면을 사용한다.
- 카드, 구분선, 색은 작품과 정보를 구분하는 역할을 할 때 사용한다.
- 상투적인 홍보 문구, 반복되는 브랜드 철학, 내용과 무관한 그라데이션이나 배지를 피한다.
- 한영 페이지를 각각 PC·태블릿·좁은 휴대전화에서 확인한다.

참고: [Frontend design](https://github.com/anthropics/skills/tree/main/skills/frontend-design), [Impeccable](https://github.com/pbakaus/impeccable), [DESIGN.md](https://github.com/google-labs-code/design.md), [NN/g 웹 글쓰기](https://www.nngroup.com/articles/genai-write-for-the-web/).
