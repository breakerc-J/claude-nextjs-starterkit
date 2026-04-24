// 네비게이션 아이템 타입
export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

// 사이트 설정 타입
export type SiteConfig = {
  name: string;
  description: string;
  url: string;
  links?: {
    github?: string;
    twitter?: string;
    email?: string;
  };
};

// 기능 카드 타입
export type FeatureCard = {
  icon: React.ReactNode;
  title: string;
  description: string;
  href?: string;
};
