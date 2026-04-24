import Link from "next/link";
import { Code2 } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "홈", href: "/" },
  { label: "문서", href: "#docs" },
  { label: "컴포넌트", href: "#components" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* 로고 */}
        <Link href="/" className="flex items-center gap-2 font-bold text-foreground">
          <Code2 className="h-5 w-5 text-primary" />
          <span>스타터킷</span>
        </Link>

        {/* 네비게이션 (데스크탑) */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* 우측 액션 */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="https://github.com" target="_blank" rel="noreferrer" className="hidden sm:inline-flex">
            <Button size="sm">
              GitHub
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
