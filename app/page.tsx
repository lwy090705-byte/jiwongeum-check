import Link from "next/link";
import Checker from "@/components/checker";
import { CATEGORIES, PROGRAM_LIST, programsByCategory } from "@/lib/programs";
import { CALENDAR_2027, FAQ_GENERAL, REFUND_CHECKLIST } from "@/lib/content";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://jiwongeum-check.vercel.app";

const POPULAR = [
  "earned-income-tax-credit",
  "national-tax-refund",
  "youth-monthly-rent",
  "youth-future-savings",
  "unemployment-benefit",
  "basic-pension",
];

export default function HomePage() {
  const popular = POPULAR.map((s) => PROGRAM_LIST.find((p) => p.slug === s)!).filter(Boolean);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_GENERAL.slice(0, 8).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "2027 정부지원금·숨은 환급금 제도 목록",
    numberOfItems: PROGRAM_LIST.length,
    itemListElement: PROGRAM_LIST.slice(0, 30).map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: `${SITE_URL}/items/${p.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([faqJsonLd, itemListJsonLd]) }}
      />

      <section className="hero">
        <div className="shell inner hero-grid">
          <div>
            <span className="eyebrow">2027년 기준 · 공식 신청처만 연결</span>
            <h1>
              내가 받을 수 있는 돈,
              <br />
              2027년엔 <em>빠짐없이</em> 챙기세요
            </h1>
            <p className="lead">
              나이·가구 형태·일하는 형태·소득만 고르면, 정부지원금과 잊고 있던 숨은 환급금을 30초 만에
              정리해 드립니다. 신청은 각 기관 공식 사이트로 바로 연결됩니다.
            </p>
            <div className="hero-facts">
              <span>제도 {PROGRAM_LIST.length}개 정리</span>
              <span>공식 신청처 15곳</span>
              <span>회원가입 없음</span>
              <span>개인정보 저장 0</span>
            </div>
            <div className="hero-cta">
              <Link href="#checker" className="btn-primary">
                30초 만에 내 지원금 찾기 →
              </Link>
              <Link href="/guide/refund" className="btn-ghost">
                숨은 환급금 8종 보기
              </Link>
            </div>
          </div>
          <aside className="hero-panel" aria-label="연결된 공식 신청처">
            <h2>한 번에 확인하는 공식 창구</h2>
            <p>모두 실제 운영 중인 정부·공공기관 사이트입니다.</p>
            <ul>
              <li>정부24 보조금24 — 맞춤 혜택 조회</li>
              <li>복지로 — 복지급여 신청</li>
              <li>홈택스 — 국세 환급금·장려금</li>
              <li>위택스 — 지방세 미환급금</li>
              <li>고용24 — 구직급여·취업지원</li>
              <li>내계좌 한눈에 — 휴면예금</li>
            </ul>
            <p className="foot">금액·기간은 매년 바뀝니다. 신청 전 공식 사이트에서 최신 기준을 확인하세요.</p>
          </aside>
        </div>
      </section>

      <div className="shell checker-wrap">
        <Checker />
      </div>

      {/* 왜 지원금체크 */}
      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <span className="kicker">WHY</span>
              <h2>검색하다 지치는 지원금, 한 화면에</h2>
              <p>
                조건은 복잡하고 안내는 기관마다 흩어져 있습니다. 지원금체크는 전국 공통 제도만 골라
                사실 확인된 내용과 공식 링크로 정리했습니다.
              </p>
            </div>
          </div>
          <div className="cat-grid">
            <div className="card cat-card">
              <div className="icon">📌</div>
              <h3>공식 링크만 연결</h3>
              <p>정부24·복지로·홈택스·고용24·금융결제원 등 실제 운영 중인 공식 사이트로만 이동합니다.</p>
            </div>
            <div className="card cat-card">
              <div className="icon">🧮</div>
              <h3>조건 기반 진단</h3>
              <p>나이·가구·일하는 형태·소득 4가지만으로 대상이 될 가능성이 높은 제도를 추려 줍니다.</p>
            </div>
            <div className="card cat-card">
              <div className="icon">🔒</div>
              <h3>입력값 저장 없음</h3>
              <p>체커는 브라우저 안에서만 계산합니다. 이름·주민번호·계좌번호를 받지 않습니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 카테고리 */}
      <section className="section" style={{ paddingTop: 0 }} id="categories">
        <div className="shell">
          <div className="section-head">
            <div>
              <span className="kicker">CATEGORY</span>
              <h2>분야별로 찾아보기</h2>
              <p>급한 순서대로 보세요. 환급금은 신청이 아니라 '조회'라서 오늘 바로 확인할 수 있습니다.</p>
            </div>
            <Link className="text-link" href="/items">
              제도 전체 {PROGRAM_LIST.length}개 →
            </Link>
          </div>
          <div className="cat-grid">
            {(Object.keys(CATEGORIES) as (keyof typeof CATEGORIES)[]).map((key) => {
              const c = CATEGORIES[key];
              const items = programsByCategory(key);
              return (
                <Link key={key} href={`/items?cat=${key}`} className="card cat-card">
                  <div className="icon">{c.icon}</div>
                  <h3>{c.label}</h3>
                  <p>{c.desc}</p>
                  <span className="count">{items.length}개 제도 →</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 인기 제도 */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="section-head">
            <div>
              <span className="kicker">MOST SEARCHED</span>
              <h2>많이 찾는 제도</h2>
              <p>검색량이 많은 제도부터. 카드를 누르면 대상·금액·신청 시기를 자세히 볼 수 있습니다.</p>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
            {popular.map((p) => (
              <Link key={p.slug} href={`/items/${p.slug}`} className="card cat-card">
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 2 }}>
                  <span className="pill pill-cat">
                    {CATEGORIES[p.category].icon} {CATEGORIES[p.category].label}
                  </span>
                </div>
                <h3>{p.name}</h3>
                <p style={{ color: "#0b5c46", fontWeight: 700, fontSize: 13 }}>{p.amount}</p>
                <p>{p.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 숨은 환급금 */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="card" style={{ padding: 24 }}>
            <div className="section-head" style={{ marginBottom: 14 }}>
              <div>
                <span className="kicker">HIDDEN MONEY</span>
                <h2>신청하지 않아도, 찾아야 받는 돈</h2>
                <p>
                  환급금은 자동으로 입금되지 않습니다. 8가지를 순서대로 조회하면 30분 안에 정리됩니다.
                </p>
              </div>
              <Link className="text-link" href="/guide/refund">
                환급금 가이드 →
              </Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 8 }}>
              {REFUND_CHECKLIST.map((r, i) => (
                <Link
                  key={r.slug}
                  href={`/items/${r.slug}`}
                  style={{
                    display: "flex",
                    gap: 12,
                    alignItems: "flex-start",
                    padding: "12px 14px",
                    border: "1px solid var(--color-line)",
                    borderRadius: 12,
                    background: "#fbfcf9",
                  }}
                >
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 7,
                      background: "var(--color-jade-soft)",
                      color: "#0b5c46",
                      display: "grid",
                      placeItems: "center",
                      fontSize: 11,
                      fontWeight: 800,
                      flex: "none",
                      marginTop: 1,
                    }}
                  >
                    {i + 1}
                  </span>
                  <span>
                    <strong style={{ fontSize: 13.5, display: "block" }}>{r.name}</strong>
                    <span style={{ fontSize: 12, color: "var(--color-muted)" }}>
                      {r.where} · {r.note}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 캘린더 미리보기 */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="section-head">
            <div>
              <span className="kicker">2027 CALENDAR</span>
              <h2>놓치기 쉬운 신청 시기</h2>
              <p>신청 기간이 정해진 제도는 기간을 넘기면 그해에 받을 수 없습니다.</p>
            </div>
            <Link className="text-link" href="/guide/2027-calendar">
              2027 전체 캘린더 →
            </Link>
          </div>
          <div className="card" style={{ padding: "8px 22px" }}>
            {CALENDAR_2027.slice(0, 5).map((m) => (
              <div className="cal-row" key={m.month}>
                <div className="cal-month">{m.month}</div>
                <div className="cal-items">
                  {m.items.map((it) => (
                    <div key={it.name}>
                      {it.slug ? (
                        <Link href={`/items/${it.slug}`}>
                          <b>{it.name}</b>
                        </Link>
                      ) : (
                        <b>{it.name}</b>
                      )}
                      <span style={{ display: "block" }}>{it.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ paddingTop: 0 }} id="faq">
        <div className="shell">
          <div className="section-head">
            <div>
              <span className="kicker">FAQ</span>
              <h2>자주 묻는 질문</h2>
            </div>
            <Link className="text-link" href="/faq">
              전체 질문 보기 →
            </Link>
          </div>
          <div className="card faq" style={{ padding: "8px 22px" }}>
            {FAQ_GENERAL.slice(0, 6).map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 면책 */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="notice">
            <b>꼭 확인하세요.</b> 이 사이트는 정부·공공기관이 공개한 안내를 정리한 정보 제공 서비스이며,
            신청·심사·지급의 주체가 아닙니다. 제도별 금액·소득 기준·신청 기간은 매년 바뀌고, 2027년 시행
            예정 내용은 국회·정부 확정 절차에 따라 달라질 수 있습니다. 최종 조건은 각 항목에 연결된 공식
            사이트에서 확인하세요.
          </div>
        </div>
      </section>
    </>
  );
}
