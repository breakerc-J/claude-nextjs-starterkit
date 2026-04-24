import Link from "next/link";
import { Code2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-bold">
              <Code2 className="h-4 w-4" />
              <span>스타터킷</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Next.js v15 + TailwindCSS v4 + shadcn/ui 기반 웹 개발 스타터 킷
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold">리소스</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="https://nextjs.org/docs"
                  className="hover:text-foreground transition-colors"
                >
                  Next.js 문서
                </Link>
              </li>
              <li>
                <Link
                  href="https://ui.shadcn.com"
                  className="hover:text-foreground transition-colors"
                >
                  shadcn/ui
                </Link>
              </li>
              <li>
                <Link
                  href="https://tailwindcss.com"
                  className="hover:text-foreground transition-colors"
                >
                  TailwindCSS
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold">링크</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="https://github.com"
                  className="hover:text-foreground transition-colors"
                >
                  GitHub
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <Separator className="my-8" />
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} 스타터킷. MIT 라이선스.
        </p>
      </div>
    </footer>
  );
}
