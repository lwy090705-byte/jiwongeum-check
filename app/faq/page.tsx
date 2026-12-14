import type { Metadata } from "next";
import Link from "next/link";
import { FAQ_GENERAL } from "@/lib/content";

export const metadata: Metadata = {
  title: "자주 묻는 질문 — 지원금 체커 이용 안내",
  description:
    "지원금체크의 진단 결과는 얼마나 정확한지, 개인정보를 저장하는지, 2027년 기준 금액은 어떻게 확인했는지 등 자주 묻는 질문을 정리했습니다.",
  alternates: { canonical: "/faq" },
};

const EXTRA = [
  {
    q: "체커에서 '조건 확인 필요'라고 나오는 건 무슨 뜻인가요?",
    a: "선택한 조건 중 일부만 맞는 제도입니다. 예를 들어 나이는 맞지만 소득 구간이 기준을 넘을 수 있는 경우입니다. 카드를 눌러 정확한 소득·재산 기준을 확인하고, 판단이 어려우면 담당 기관에 상담하는 편이 정확합니다.",
  },
  {
    q: "왜 같은 나이인데 중장년 제도가 안 나오나요?",
    a: "중장년 제도는 나이 외에 소득·재산·취업 상태 요건이 붙는 경우가 많습니다. 체커는 나이·가구·일하는 형태·소득 4가지만 보기 때문에, 요건이 더 세밀한 제도는 결과에 나오지 않거나 '조건 확인'으로 표시됩니다.",
  },
  {
    q: "소상공인인데 직장인 제도도 나오나요?",
    a: "일부 제도는 사업소득자도 대상입니다. 근로장려금은 사업소득이 있어도 신청할 수 있고, 국민내일배움카드도 자영업자가 발급받을 수 있습니다. 다만 전문직 사업자는 근로장려금 대상에서 제외됩니다.",
  },
  {
    q: "환급금 조회를 대신 해 줄 수 있나요?",
    a: "아니요. 모든 조회는 본인 인증이 필요해 본인만 할 수 있습니다. 이 사이트는 조회처와 방법을 안내하고, 해당 공식 사이트로 연결하는 역할까지만 합니다.",
  },
  {
    q: "광고가 붙어 있나요?",
    a: "사이트 운영을 위해 구글 애드센스 광고가 게재될 수 있습니다. 광고는 콘텐츠와 무관하며, 광고를 누르지 않아도 모든 정보를 볼 수 있습니다. 자세한 내용은 개인정보처리방침을 확인하세요.",
  },
  {
    q: "제도 정보가 바뀌면 업데이트되나요?",
    a: "주요 제도는 기준연도와 출처를 카드에 표시하고, 확인 가능한 범위에서 갱신합니다. 다만 모든 제도를 실시간으로 반영할 수는 없으므로, 신청 직전에는 공식 사이트 확인을 권합니다.",
  },
];

export default function FaqPage() {
  const all = [...FAQ_GENERAL, ...EXTRA];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: all.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <article className="shell" style={{ padding: "34px 22px 70px", maxWidth: 900 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav style={{ fontSize: 12.5, color: "var(--color-muted)", marginBottom: 12 }}>
        <Link href="/">홈</Link> <span style={{ opacity: 0.5 }}>/</span> 자주 묻는 질문
      </nav>
      <span className="kicker">FAQ</span>
      <h1 style={{ fontSize: "clamp(27px, 4.4vw, 38px)", letterSpacing: "-0.045em", margin: "0 0 12px" }}>
        자주 묻는 질문
      </h1>
      <p style={{ color: "var(--color-muted)", fontSize: 14.5, margin: "0 0 26px" }}>
        더 궁금한 점은 lwy090705@gmail.com으로 보내 주세요.
      </p>

      <div className="card faq" style={{ padding: "8px 22px" }}>
        {all.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>

      <div style={{ marginTop: 26, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link className="btn-jade" href="/#checker">
          지원금 진단하기
        </Link>
        <Link className="btn-jade" href="/guide/refund" style={{ background: "#0b4b63" }}>
          숨은 환급금 가이드
        </Link>
      </div>
    </article>
  );
}
