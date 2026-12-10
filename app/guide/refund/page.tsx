import type { Metadata } from "next";
import Link from "next/link";
import { PROGRAM_LIST } from "@/lib/programs";
import { REFUND_CHECKLIST } from "@/lib/content";

export const metadata: Metadata = {
  title: "숨은 환급금 8종 찾는 순서 — 국세·지방세·휴면예금·보험금",
  description:
    "신청하지 않으면 받을 수 없는 숨은 환급금 8가지를 조회 순서대로 정리했습니다. 국세·지방세 미환급금, 건강보험 환급금, 휴면예금, 잠자는 보험금, 카드포인트, 미환급 통신비, 경정청구까지.",
  alternates: { canonical: "/guide/refund" },
};

export default function RefundGuidePage() {
  const items = REFUND_CHECKLIST.map((r) => ({
    ...r,
    program: PROGRAM_LIST.find((p) => p.slug === r.slug)!,
  }));

  return (
    <article className="shell" style={{ padding: "34px 22px 70px", maxWidth: 900 }}>
      <nav style={{ fontSize: 12.5, color: "var(--color-muted)", marginBottom: 12 }}>
        <Link href="/">홈</Link> <span style={{ opacity: 0.5 }}>/</span> 숨은 환급금 가이드
      </nav>
      <span className="kicker">HIDDEN MONEY GUIDE</span>
      <h1 style={{ fontSize: "clamp(27px, 4.4vw, 40px)", letterSpacing: "-0.045em", margin: "0 0 14px" }}>
        숨은 환급금 8종,<br />찾는 순서대로 정리했습니다
      </h1>
      <p style={{ fontSize: 16, color: "var(--color-ink-soft)", lineHeight: 1.8 }}>
        정부가 내 돈을 갖고 있는 경우는 생각보다 많습니다. 그런데 대부분은 <strong>자동으로 입금되지
        않습니다.</strong> 계좌를 등록해야 하고, 신청해야 하고, 소멸시효 5년을 넘기면 청구권이 사라집니다.
        아래 8가지는 준비물이 거의 같아서, 한 번 앉아서 30분이면 전부 조회할 수 있습니다.
      </p>

      <div className="notice" style={{ margin: "22px 0" }}>
        <b>준비물은 딱 두 가지.</b> 본인 인증 수단(휴대폰·공동인증서·간편인증)과 입금받을 <b>본인 명의
        계좌</b>입니다. 이름·주민등록번호·계좌번호를 이 사이트에 입력할 필요는 없습니다. 모두 공식 사이트에서
        직접 인증합니다.
      </div>

      <div style={{ display: "grid", gap: 12, marginTop: 26 }}>
        {items.map((it, i) => (
          <div className="card" key={it.slug} style={{ padding: 20 }}>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 10,
                  background: "var(--color-forest)",
                  color: "#f2cf87",
                  display: "grid",
                  placeItems: "center",
                  fontWeight: 800,
                  fontSize: 13,
                  flex: "none",
                }}
              >
                {i + 1}
              </span>
              <div style={{ minWidth: 0 }}>
                <h2 style={{ fontSize: 17, margin: "2px 0 4px", letterSpacing: "-0.03em" }}>
                  {it.name}
                </h2>
                <p style={{ margin: "0 0 8px", fontSize: 13, color: "var(--color-muted)" }}>
                  조회처: <strong style={{ color: "var(--color-ink-soft)" }}>{it.where}</strong> · {it.note}
                </p>
                <p style={{ margin: "0 0 12px", fontSize: 13.5, color: "var(--color-ink-soft)", lineHeight: 1.75 }}>
                  {it.program.summary} {it.program.benefit[0]}
                </p>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <Link className="text-link" href={`/items/${it.slug}`}>
                    대상·방법 자세히 →
                  </Link>
                  <a
                    className="text-link"
                    href={it.program.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--color-muted)" }}
                  >
                    {it.where} 바로가기 ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="prose" style={{ marginTop: 34 }}>
        <h2>순서를 이렇게 잡으세요</h2>
        <p>
          첫째, <strong>국세·지방세</strong>를 먼저 봅니다. 액수가 크고 조회가 가장 간단합니다. 둘째,{" "}
          <strong>건강보험·휴면예금·보험금</strong>을 봅니다. 병원비를 많이 낸 해가 있다면 본인부담상한액
          환급금이 특히 큽니다. 셋째, <strong>카드포인트·통신비</strong> 같은 소액 항목을 정리합니다. 금액은
          작지만 여러 건이 쌓이면 제법 됩니다.
        </p>
        <h2>사칭 사이트를 조심하세요</h2>
        <p>
          "숨은 환급금 조회"를 내세우며 개인정보나 수수료를 요구하는 사이트가 있습니다. 정부·공공기관 조회는
          모두 무료이고, 공식 주소는 <strong>gov.kr, hometax.go.kr, wetax.go.kr, bokjiro.go.kr,
          payinfo.or.kr, fine.fss.or.kr, cardpoint.or.kr, nhis.or.kr</strong> 등입니다. 검색 광고를 보고
          들어갔다면 주소창을 한 번 더 확인하세요.
        </p>
        <h2>소멸시효를 확인하세요</h2>
        <p>
          국세 환급금은 5년, 보험금 청구권은 3년, 은행 예금은 5~10년 등 권리마다 시효가 다릅니다. 시효가
          지나면 청구가 거절될 수 있으므로, 오래된 직장·거래 은행·해지한 보험이 있다면 지금 확인하는 편이
          좋습니다. 다만 제도별 세부 기준은 바뀔 수 있어 각 공식 사이트의 안내를 우선하세요.
        </p>
      </div>

      <div style={{ marginTop: 30 }}>
        <Link className="btn-jade" href="/#checker" style={{ display: "inline-flex" }}>
          30초 진단으로 내 지원금도 확인하기
        </Link>
      </div>
    </article>
  );
}
