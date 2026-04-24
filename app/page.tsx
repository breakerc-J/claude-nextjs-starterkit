import Link from "next/link";
import { ArrowRight, Blocks, Palette, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: Zap,
    title: "Next.js v15",
    description: "App Router, Turbopack, Server Components, React 19 지원",
  },
  {
    icon: Palette,
    title: "TailwindCSS v4",
    description: "CSS-first 설정, @theme 블록, tailwind.config.js 불필요",
  },
  {
    icon: Blocks,
    title: "shadcn/ui",
    description: "접근성 높은 Radix UI 기반 컴포넌트, 다크모드 지원",
  },
];

const techStack = [
  "Next.js v15",
  "TypeScript",
  "TailwindCSS v4",
  "shadcn/ui",
  "Lucide React",
  "next-themes",
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 히어로 섹션 */}
      <section className="flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
        <Badge variant="secondary" className="text-xs">
          Next.js v15 + TailwindCSS v4
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          빠르게 시작하는
          <br />
          <span className="text-muted-foreground">웹 개발 스타터 킷</span>
        </h1>
        <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
          Next.js v15, TailwindCSS v4, shadcn/ui를 기반으로 한 현대적인
          웹 개발 환경을 즉시 시작하세요.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="#components" className="inline-flex items-center justify-center">
            <Button size="lg">
              시작하기 <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center">
            <Button size="lg" variant="outline">
              GitHub 보기
            </Button>
          </Link>
        </div>
      </section>

      {/* 기술 스택 배지 */}
      <section className="border-y border-border bg-muted/30 px-4 py-8">
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2">
          {techStack.map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
        </div>
      </section>

      {/* 기능 카드 섹션 */}
      <section className="mx-auto w-full max-w-6xl px-4 py-20">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight">주요 기능</h2>
          <p className="mt-3 text-muted-foreground">
            최신 기술 스택으로 구성된 프로덕션 레디 스타터 킷
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="transition-shadow hover:shadow-md">
              <CardHeader>
                <feature.icon className="mb-2 h-8 w-8 text-primary" />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="#docs" className="inline-flex items-center text-primary hover:underline">
                  자세히 보기 <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className="border-t border-border bg-muted/50 px-4 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">지금 시작하세요</h2>
          <p className="mt-4 text-muted-foreground">
            이 스타터 킷으로 비즈니스 로직에 집중하고 설정은 우리에게 맡기세요.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row justify-center">
            <Link href="https://github.com" className="inline-flex items-center justify-center">
              <Button size="lg">저장소 클론하기</Button>
            </Link>
            <Link href="https://nextjs.org/docs" className="inline-flex items-center justify-center">
              <Button size="lg" variant="outline">문서 읽기</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
