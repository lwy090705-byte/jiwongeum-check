import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, PROGRAM_LIST, getProgram } from "@/lib/programs";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://jiwongeum-check.vercel.app";

export function generateStaticParams() {
  return PROGRAM_LIST.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProgram(slug);
  if (!p) return { title: "제도를 찾을 수 없습니다" };
  const title = `${p.name} — 대상·금액·신청 방법`;
  const description = `${p.summary} ${p.amount}. ${p.who} 대상. 신청 시기와 공식 신청처를 정리했습니다.`;
  return {
    title,
    description,
    alternates: { canonical: `/items/${p.slug}` },
    openGraph: { title, description, url: `${SITE_URL}/items/${p.slug}`, type: "article" },
  };
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProgram(slug);
  if (!p) notFound();

  const cat = CATEGORIES[p.category];
  const related = PROGRAM_LIST.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 3);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div style={{ background: "linear-gradient(160deg,#073b31,#0a3346)", color: "#f3f0e6" }}>
        <div className="shell" style={{ padding: "26px 22px 34px" }}>
          <nav style={{ fontSize: 12.5, color: "rgba(243,240,230,.65)", marginBottom: 14 }}>
            <Link href="/">홈</Link> <span style={{ opacity: 0.5 }}>/</span>{" "}
            <Link href={`/items?cat=${p.category}`}>{cat.label}</Link>{" "}
            <span style={{ opacity: 0.5 }}>/</span> <span>{p.name}</span>
          </nav>
          <span
            className="eyebrow"
            style={{ background: "rgba(255,255,255,.08)", borderColor: "rgba(240,217,168,.28)" }}
          >
            {cat.icon} {cat.label}
          </span>
          <h1 style={{ fontSize: "clamp(26px, 4vw, 40px)", letterSpacing: "-0.045em", margin: "14px 0 8px" }}>
            {p.name}
          </h1>
          <p style={{ margin: 0, fontSize: 17, fontWeight: 800, color: "#f2cf87" }}>{p.amount}</p>
          <p style={{ margin: "10px 0 0", fontSize: 14, color: "rgba(243,240,230,.8)", maxWidth: 720 }}>
            {p.summary}
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
            <a className="btn-primary" href={p.link.url} target="_blank" rel="noopener noreferrer">
              {p.link.label}에서 확인하기 ↗
            </a>
            <Link className="btn-ghost" href="/#checker">
              내 조건으로 진단하기
            </Link>
          </div>
          <p style={{ margin: "14px 0 0", fontSize: 11.5, color: "rgba(243,240,230,.55)" }}>
            기준: {p.basis} · 금액·기간은 바뀔 수 있어 공식 사이트 확인이 필요합니다.
          </p>
        </div>
      </div>

      <div className="shell" style={{ padding: "30px 22px 64px", display: "grid", gap: 28 }}>
        <div className="card" style={{ padding: 22 }}>
          <h2 style={{ fontSize: 17, margin: "0 0 14px", letterSpacing: "-0.03em" }}>한눈에 보기</h2>
          <div className="scroll-x">
            <table className="tbl">
              <tbody>
                <tr>
                  <th style={{ width: 110 }}>대상</th>
                  <td>{p.who}</td>
                </tr>
                <tr>
                  <th>지원 내용</th>
                  <td>{p.amount}</td>
                </tr>
                <tr>
                  <th>신청 시기</th>
                  <td>{p.timing}</td>
                </tr>
                <tr>
                  <th>신청 방법</th>
                  <td>{p.method[0]}</td>
                </tr>
                <tr>
                  <th>공식 신청처</th>
                  <td>
                    <a
                      href={p.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--color-jade)", fontWeight: 700, textDecoration: "underline" }}
                    >
                      {p.link.label} ↗
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="prose">
          {p.guide.map((g) => (
            <section key={g.h}>
              <h2>{g.h}</h2>
              <p>{g.p}</p>
            </section>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          <div className="card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: 16, margin: "0 0 10px", letterSpacing: "-0.03em" }}>지원 대상</h2>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.75, color: "var(--color-ink-soft)" }}>
              {p.target.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: 16, margin: "0 0 10px", letterSpacing: "-0.03em" }}>지원 내용</h2>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.75, color: "var(--color-ink-soft)" }}>
              {p.benefit.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: 16, margin: "0 0 10px", letterSpacing: "-0.03em" }}>신청 방법</h2>
            <ol style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.75, color: "var(--color-ink-soft)" }}>
              {p.method.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ol>
          </div>
          {p.documents && p.documents.length > 0 && (
            <div className="card" style={{ padding: 20 }}>
              <h2 style={{ fontSize: 16, margin: "0 0 10px", letterSpacing: "-0.03em" }}>준비 서류</h2>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.75, color: "var(--color-ink-soft)" }}>
                {p.documents.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="notice">
          <b>주의사항</b>
          <ul style={{ margin: "8px 0 0", paddingLeft: 18 }}>
            {p.cautions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 style={{ fontSize: 20, letterSpacing: "-0.035em", margin: "0 0 10px" }}>자주 묻는 질문</h2>
          <div className="card faq" style={{ padding: "6px 20px" }}>
            {p.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 22, background: "linear-gradient(160deg,#0a2621,#0a3346)", color: "#f0eee4" }}>
          <h2 style={{ fontSize: 18, margin: "0 0 6px", letterSpacing: "-0.03em" }}>
            신청은 공식 사이트에서
          </h2>
          <p style={{ margin: "0 0 14px", fontSize: 13.5, color: "rgba(240,238,228,.75)" }}>
            지원금체크는 신청을 대신하지 않습니다. 아래 공식 사이트에서 최신 기준을 확인하고 접수하세요.
          </p>
          <a className="btn-primary" href={p.link.url} target="_blank" rel="noopener noreferrer">
            {p.link.label} 바로가기 ↗
          </a>
        </div>

        {related.length > 0 && (
          <div>
            <h2 style={{ fontSize: 18, letterSpacing: "-0.03em", margin: "0 0 10px" }}>
              함께 보면 좋은 {cat.label}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px,1fr))", gap: 10 }}>
              {related.map((r) => (
                <Link key={r.slug} href={`/items/${r.slug}`} className="card cat-card" style={{ padding: 16 }}>
                  <h3 style={{ fontSize: 14.5 }}>{r.name}</h3>
                  <p style={{ color: "#0b5c46", fontWeight: 700, fontSize: 12.5 }}>{r.amount}</p>
                  <p>{r.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
