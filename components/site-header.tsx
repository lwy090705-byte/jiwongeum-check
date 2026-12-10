import Link from "next/link";

const NAV = [
  { href: "/#checker", label: "지원금 체커" },
  { href: "/items", label: "제도 전체" },
  { href: "/guide/refund", label: "숨은 환급금" },
  { href: "/guide/2027-calendar", label: "신청 캘린더" },
  { href: "/faq", label: "FAQ" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell inner">
        <Link href="/" className="brand" aria-label="지원금체크 홈">
          <span className="brand-mark">지</span>
          <span className="brand-text">
            <span className="brand-name">지원금체크</span>
            <span className="brand-sub">2027 정부지원금·숨은 환급금</span>
          </span>
        </Link>
        <nav className="nav" aria-label="주요 메뉴">
          <Link href="/#checker" className="desktop-only">
            체커
          </Link>
          <Link href="/items" className="desktop-only">
            제도 전체
          </Link>
          <Link href="/guide/refund" className="desktop-only">
            숨은 환급금
          </Link>
          <Link href="/faq" className="desktop-only">
            FAQ
          </Link>
          <Link href="/#checker" className="nav-cta">
            30초 진단
          </Link>
        </nav>
      </div>
    </header>
  );
}
