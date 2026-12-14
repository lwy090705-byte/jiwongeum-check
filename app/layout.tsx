import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://jiwongeum-check.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "2027 정부지원금·숨은 환급금 체커 | 지원금체크",
    template: "%s | 지원금체크",
  },
  description:
    "나이·가구 형태·소득만 선택하면 2027년에 챙길 정부지원금과 숨은 환급금을 30초 만에 정리해 드립니다. 근로장려금, 청년월세, 청년미래적금, 국세·지방세 환급금, 휴면예금까지 공식 신청처 링크로 바로 연결.",
  keywords: [
    "2027 정부지원금",
    "정부지원금 조회",
    "숨은 환급금",
    "환급금 조회",
    "근로장려금",
    "자녀장려금",
    "청년월세 지원",
    "청년미래적금",
    "국세 환급금",
    "지방세 환급금",
    "휴면예금",
    "카드포인트 현금화",
    "기초연금",
    "소상공인 정책자금",
    "내가 받을 수 있는 지원금",
  ],
  applicationName: "지원금체크",
  authors: [{ name: "지원금체크" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    siteName: "지원금체크",
    title: "2027 정부지원금·숨은 환급금 체커 | 지원금체크",
    description:
      "30초 조건 진단으로 내가 받을 수 있는 정부지원금과 잊고 있던 환급금을 한 번에. 공식 신청처 링크만 연결했습니다.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "지원금체크 — 2027 정부지원금·숨은 환급금 체커",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "2027 정부지원금·숨은 환급금 체커",
    description: "나이·가구·소득만 고르면 받을 수 있는 지원금과 숨은 환급금을 정리해 드립니다.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  verification: {
    google: "7gbJU31IalRjKoasCauCZ1PNrxkvIF5_j7C6FMV9jw4",
  },
  other: {
    "google-adsense-account": "ca-pub-3800755907918334",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#073b31",
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "지원금체크",
    url: SITE_URL,
    inLanguage: "ko-KR",
    description:
      "2027 정부지원금·숨은 환급금을 조건 진단으로 찾아 주는 무료 정보 사이트. 공식 신청처 링크만 연결합니다.",
    publisher: { "@type": "Organization", name: "지원금체크", email: "lwy090705@gmail.com" },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "지원금체크 — 2027 정부지원금·숨은 환급금 체커",
    url: SITE_URL,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    inLanguage: "ko-KR",
    description:
      "나이·가구 형태·일하는 형태·소득 구간을 선택하면 받을 수 있는 정부지원금과 숨은 환급금을 추려 주는 무료 체커.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
    publisher: { "@type": "Organization", name: "지원금체크", email: "lwy090705@gmail.com" },
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
