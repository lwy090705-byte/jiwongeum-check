import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "이용약관",
  description:
    "지원금체크 이용약관입니다. 정보 제공 서비스의 성격, 책임의 한계, 콘텐츠 이용 조건을 안내합니다.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="shell" style={{ padding: "34px 22px 70px", maxWidth: 820 }}>
      <nav style={{ fontSize: 12.5, color: "var(--color-muted)", marginBottom: 12 }}>
        <Link href="/">홈</Link> <span style={{ opacity: 0.5 }}>/</span> 이용약관
      </nav>
      <h1 style={{ fontSize: "clamp(26px, 4vw, 36px)", letterSpacing: "-0.04em", margin: "0 0 6px" }}>
        이용약관
      </h1>
      <p style={{ fontSize: 12.5, color: "var(--color-muted)", margin: "0 0 24px" }}>
        시행일: 2026년 12월 11일
      </p>

      <div className="prose">
        <h2>제1조 (목적)</h2>
        <p>
          이 약관은 지원금체크(이하 "사이트")가 제공하는 정부지원금·환급금 정보 및 조건 진단 서비스의 이용
          조건과 책임 사항을 정합니다.
        </p>

        <h2>제2조 (서비스의 성격)</h2>
        <p>
          사이트는 정부·공공기관이 공개한 자료를 정리해 제공하는 <strong>정보 제공 서비스</strong>입니다.
          신청·심사·지급의 주체가 아니며, 신청 대행이나 수급 자격의 확정 판단을 제공하지 않습니다.
        </p>

        <h2>제3조 (정보의 정확성)</h2>
        <p>
          사이트는 공식 자료를 기준으로 정보를 작성하고 기준일을 표시합니다. 다만 제도 내용·금액·신청 기간은
          법령과 고시에 따라 수시로 변경되며, 사이트가 모든 변경을 실시간으로 반영한다고 보장하지 않습니다.
          이용자는 신청 전 반드시 연결된 공식 사이트에서 최신 내용을 확인해야 합니다.
        </p>

        <h2>제4조 (책임의 한계)</h2>
        <p>
          사이트는 제공한 정보의 이용으로 발생한 신청 탈락, 지급 거절, 금전적 손실 등에 대해 법령이 허용하는
          범위에서 책임을 지지 않습니다. 진단 결과는 참고 자료이며, 최종 판단과 신청은 이용자 본인의 책임으로
          이루어집니다.
        </p>

        <h2>제5조 (지식재산권)</h2>
        <p>
          사이트가 작성한 설명과 편집물의 저작권은 사이트에 있습니다. 출처를 밝히지 않은 무단 복제·재배포,
          자동 수집 프로그램을 통한 대량 추출은 금지됩니다. 연결된 공식 사이트의 콘텐츠는 각 기관의 정책을
          따릅니다.
        </p>

        <h2>제6조 (광고)</h2>
        <p>
          사이트는 운영 비용을 위해 제3자 광고를 게재할 수 있습니다. 광고 내용은 사이트의 의견과 무관하며,
          광고를 통한 거래의 책임은 광고주와 이용자에게 있습니다.
        </p>

        <h2>제7조 (약관의 변경)</h2>
        <p>
          사이트는 필요에 따라 약관을 변경할 수 있으며, 변경된 약관은 이 페이지에 게시한 때부터 적용됩니다.
        </p>

        <h2>제8조 (문의)</h2>
        <p>
          서비스 관련 문의: <strong>lwy090705@gmail.com</strong>
        </p>
      </div>
    </article>
  );
}
