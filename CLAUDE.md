# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

Next.js 16 기반 최신 웹 개발 스타터 킷으로, 현대적인 기술 스택을 제공합니다.

**중요**: 이는 Next.js 16 - 기존 Next.js와 다른 Breaking Changes가 있습니다. 코드 작성 전 `node_modules/next/dist/docs/`의 관련 가이드를 읽으세요.

## 핵심 기술 스택

- **Framework**: Next.js 16.2.4 (App Router, Server Components, Turbopack)
- **Frontend**: React 19, TypeScript 5
- **Styling**: Tailwind CSS v4 (CSS-first, @theme 블록 사용)
- **UI Components**: shadcn/ui (Radix UI 기반, 접근성 우수)
- **Icons**: Lucide React
- **Theme**: next-themes (다크/라이트 모드 자동 지원)
- **Other**: @base-ui/react, class-variance-authority, clsx, tailwind-merge

## 프로젝트 구조

```
.
├── app/                 # Next.js App Router
│   ├── page.tsx        # 홈 페이지
│   ├── layout.tsx      # 루트 레이아웃 (ThemeProvider, TooltipProvider 포함)
│   └── globals.css     # Tailwind v4 설정 (@theme 블록으로 디자인 토큰 정의)
├── components/
│   ├── layout/         # 레이아웃 컴포넌트 (header, footer)
│   ├── ui/             # shadcn/ui 기반 UI 컴포넌트
│   └── theme-toggle.tsx # 다크모드 토글 버튼
├── hooks/              # 커스텀 React hooks (use-mobile.ts)
├── lib/                # 유틸리티 함수 (cn() - 클래스 병합)
├── types/              # TypeScript 타입 정의
├── public/             # 정적 자산
└── [Config files]      # next.config.ts, tsconfig.json, etc.
```

## 주요 개발 명령어

```bash
# 개발 서버 시작 (localhost:3000)
npm run dev

# 프로덕션 빌드
npm run build

# 빌드된 앱 실행
npm run start

# ESLint 검사
npm run lint
```

## Tailwind CSS v4 설정 특이사항

- **설정 파일 불필요**: `tailwind.config.js` 파일이 없습니다
- **@theme 블록**: `app/globals.css`의 `@theme inline` 블록에서 디자인 토큰 정의
- **CSS Variables**: oklch 색상 포맷 사용, CSS 커스텀 프로퍼티로 다크모드 지원
- **Import 순서**: 
  1. `@import "tailwindcss";` (필수)
  2. 애니메이션/컴포넌트 라이브러리
  3. shadcn 스타일

## 다크모드 구현

- **Library**: next-themes
- **Provider**: `app/layout.tsx`의 `ThemeProvider`에서 관리
- **Toggle**: `components/theme-toggle.tsx` 컴포넌트
- **CSS Variables**: `:root`와 `.dark` 클래스에서 oklch 색상 정의
- **App Router**: `suppressHydrationWarning` 속성 포함

## TypeScript 설정

- Path alias: `@/*` → root 디렉토리
- Strict mode 활성화
- JSX: `react-jsx` (자동 import)
- Module resolution: bundler

## 컴포넌트 개발 가이드

### UI 컴포넌트 생성
- `components/ui/` 폴더에 shadcn 스타일로 생성
- CVA (class-variance-authority)로 Props 기반 스타일 관리
- `cn()` 유틸로 클래스 병합 (Tailwind 충돌 방지)

### 레이아웃 컴포넌트
- `components/layout/`에 헤더, 푸터 등 공통 레이아웃 배치
- 루트 레이아웃에서 `TooltipProvider`와 `ThemeProvider`로 감싸기

### 클라이언트/서버 컴포넌트
- 기본은 Server Component (RSC)
- 인터랙티브 필요 시 `"use client"` 지시자 추가 (예: ThemeToggle)

## ESLint 규칙

- Next.js core-web-vitals 규칙 적용
- TypeScript strict 지원
- `.next/`, `out/`, `build/` 폴더 제외

## 자주 사용되는 패턴

### Tailwind 클래스 병합
```typescript
import { cn } from "@/lib/utils"

export function Component() {
  return <div className={cn("base-class", condition && "extra-class")} />
}
```

### 다크모드 지원
```tsx
// globals.css에서 CSS Variables 자동 전환
// className에서 dark: prefix 사용
<div className="bg-white dark:bg-black" />
```

### Icon 사용 (Lucide React)
```tsx
import { Moon, Sun } from "lucide-react"

export function MyIcon() {
  return <Sun className="h-4 w-4" />
}
```

## 참고: Breaking Changes

Next.js 16의 주요 변경사항:
- App Router 필수 (Pages Router 제거)
- Server Components가 기본값
- Turbopack으로 개선된 빌드 성능
- 새로운 API들의 이름/동작 변경

**`node_modules/next/dist/docs/`에서 최신 API 문서 확인 필수**
