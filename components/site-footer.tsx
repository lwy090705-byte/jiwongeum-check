import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="top">
          <div className="brand">
            <span className="brand-mark">지</span>
            <span className="brand-text">
              <span className="brand-name">지원금체크</span>
              <span className="brand-sub">2027 정부지원금·숨은 환급금 체커</span>
            </span>
          </div>
          <nav className="footer-links" aria-label="바닥글 메뉴">
            <Link href="/items">제도 전체</Link>
            <Link href="/guide/refund">숨은 환급금 찾기</Link>
            <Link href="/guide/2027-calendar">2027 신청 캘린더</Link>
            <Link href="/faq">자주 묻는 질문</Link>
            <Link href="/about">사이트 소개</Link>
            <Link href="/privacy">개인정보처리방침</Link>
            <Link href="/terms">이용약관</Link>
          </nav>
        </div>
        <p className="footer-note">
          지원금체크는 정부·공공기관이 공개한 안내를 정리해 보여 주는 정보 제공 사이트입니다. 신청·심사·지급의
          주체가 아니며, 제도 내용과 금액·기간은 매년 바뀔 수 있습니다. 최종 조건과 신청은 각 항목에 연결된
          공식 사이트에서 확인하세요. 문의: lwy090705@gmail.com
        </p>
        <p className="footer-note" style={{ marginTop: 8 }}>
          © {new Date().getFullYear()} 지원금체크. 본 사이트의 콘텐츠는 참고용이며 법적·재무적 조언이 아닙니다.
        </p>
      </div>
    </footer>
  );
}
