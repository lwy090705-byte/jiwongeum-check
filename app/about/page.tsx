import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "사이트 소개 — 누가, 무엇을 기준으로 정리했나",
  description:
    "지원금체크는 정부·공공기관이 공개한 안내를 바탕으로 정부지원금과 숨은 환급금을 정리하는 정보 사이트입니다. 편집 원칙과 문의처를 안내합니다.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <article className="shell" style={{ padding: "34px 22px 70px", maxWidth: 820 }}>
      <nav style={{ fontSize: 12.5, color: "var(--color-muted)", marginBottom: 12 }}>
        <Link href="/">홈</Link> <span style={{ opacity: 0.5 }}>/</span> 사이트 소개
      </nav>
      <span className="kicker">ABOUT</span>
      <h1 style={{ fontSize: "clamp(27px, 4.4vw, 38px)", letterSpacing: "-0.045em", margin: "0 0 14px" }}>
        지원금체크를 만든 이유
      </h1>

      <div className="prose">
        <p>
          정부지원금은 매년 수백 개가 새로 생기고 없어집니다. 그런데 정작 필요한 사람은 자기에게 어떤 제도가
          해당하는지 알기 어렵습니다. 기관마다 안내 방식이 다르고, 검색하면 광고와 오래된 글이 먼저 나옵니다.
          지원금체크는 <strong>조건을 몇 개 고르면 내가 챙길 수 있는 돈이 한눈에 보이는 화면</strong>을 만들기
          위해 시작했습니다.
        </p>

        <h2>편집 원칙</h2>
        <ul>
          <li>
            <strong>공식 출처만.</strong> 정부24, 복지로, 국세청 홈택스, 위택스, 고용24, 서민금융진흥원,
            국민건강보험공단, 금융결제원, 여신금융협회, 소상공인시장진흥공단 등 실제 운영 중인 공식 사이트만
            연결합니다.
          </li>
          <li>
            <strong>기준일을 밝힙니다.</strong> 제도마다 금액·기준을 확인한 시점을 함께 적습니다. 2027년 시행
            예정인 개정안은 '개정안'이라고 따로 표시해, 확정된 제도와 구분합니다.
          </li>
          <li>
            <strong>과장하지 않습니다.</strong> "무조건 받을 수 있다", "최대 1,000만 원" 같은 표현으로
            기대를 부풀리지 않습니다. 조건과 한계를 같이 적습니다.
          </li>
          <li>
            <strong>개인정보를 받지 않습니다.</strong> 체커는 브라우저 안에서만 계산하고, 이름·주민등록번호·
            계좌번호를 요구하지 않습니다.
          </li>
        </ul>

        <h2>할 수 없는 일</h2>
        <p>
          지원금체크는 신청·심사·지급의 주체가 아닙니다. 신청을 대행하지 않고, 수급 여부를 확정해 드리지도
          않습니다. 제도 내용은 공식 안내를 정리한 것이며, 최종 판단은 담당 기관이 합니다. 법률·세무·재무
          자문이 필요한 사안은 전문가 상담을 권합니다.
        </p>

        <h2>문의</h2>
        <p>
          정보가 틀렸거나 추가했으면 하는 제도가 있으면 <strong>lwy090705@gmail.com</strong>으로 알려 주세요.
          가능하면 공식 출처 링크를 함께 보내 주시면 확인이 빠릅니다.
        </p>
      </div>

      <div style={{ marginTop: 26, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link className="btn-jade" href="/#checker">
          지원금 진단하기
        </Link>
        <Link className="btn-jade" href="/items" style={{ background: "#0b4b63" }}>
          제도 전체 보기
        </Link>
      </div>
    </article>
  );
}
