"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  AGE_OPTIONS,
  CATEGORIES,
  HOUSE_OPTIONS,
  INCOME_OPTIONS,
  PROGRAM_LIST,
  WORK_OPTIONS,
  answerLabels,
  matchPrograms,
  type Answers,
} from "@/lib/programs";

type Option = { key: string; label: string; sub: string };

const STEPS: {
  field: keyof Answers;
  title: string;
  desc: string;
  options: Option[];
  cols?: string;
}[] = [
  {
    field: "age",
    title: "나이를 알려 주세요",
    desc: "만 나이 기준입니다. 청년·중장년·어르신 제도가 여기서 갈립니다.",
    options: AGE_OPTIONS,
  },
  {
    field: "house",
    title: "가구 형태는 어떤가요?",
    desc: "배우자·자녀·부모님과 함께 사는지에 따라 대상이 달라집니다.",
    options: HOUSE_OPTIONS,
  },
  {
    field: "work",
    title: "지금 무엇을 하고 있나요?",
    desc: "일하는 형태에 따라 근로·구직·사업 지원이 나뉩니다.",
    options: WORK_OPTIONS,
    cols: "cols-5",
  },
  {
    field: "income",
    title: "연 소득은 어느 정도인가요?",
    desc: "본인 기준 대략적인 금액입니다. 모르면 '건너뛰기'를 눌러도 됩니다.",
    options: INCOME_OPTIONS,
    cols: "cols-5",
  },
];

const REGIONS = ["서울", "경기·인천", "광역시·세종", "그 외 지역"];

export default function Checker() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);

  const results = useMemo(() => matchPrograms(answers), [answers]);
  const always = useMemo(() => PROGRAM_LIST.filter((p) => p.tags.always), []);
  const high = results.filter((r) => r.level === "high");
  const mid = results.filter((r) => r.level === "mid");

  const current = STEPS[step];

  useEffect(() => {
    if (done) {
      document.getElementById("checker-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [done]);

  function pick(value: string) {
    const next: Answers = { ...answers, [current.field]: value as never };
    setAnswers(next);
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      setDone(true);
    }
  }

  function skip() {
    if (step < STEPS.length - 1) setStep(step + 1);
    else setDone(true);
  }

  function restart() {
    setAnswers({});
    setStep(0);
    setDone(false);
  }

  async function copyResult() {
    const lines = [
      "지원금체크 30초 진단 결과",
      answerLabels(answers).join(" · "),
      "",
      ...results.map((r) => `- ${r.program.name}: ${r.program.amount}`),
      "",
      "https://jiwongeum-check.vercel.app",
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  if (done) {
    return (
      <div className="checker" id="checker-result">
        <div className="result-head">
          <div>
            <p className="result-count">
              조건에 맞는 제도 <b>{results.length}</b>개
            </p>
            <p className="result-summary">
              {answerLabels(answers).join(" · ") || "조건 미선택"} 기준입니다. 신청 전 공식 사이트에서 최신
              기준을 확인하세요.
            </p>
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <button className="chip-btn" onClick={copyResult} type="button">
              {copied ? "복사됨 ✓" : "결과 복사"}
            </button>
            <button className="chip-btn" onClick={restart} type="button">
              조건 다시 선택
            </button>
          </div>
        </div>

        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "12px 0 0" }}>
          <span className="pill pill-high">가능성 높음 {high.length}</span>
          <span className="pill pill-mid">조건 확인 필요 {mid.length}</span>
          <span className="pill pill-cat">누구나 환급금 {always.length}</span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(268px, 1fr))",
            gap: 10,
            marginTop: 16,
          }}
        >
          {results.map((r) => (
            <ProgramMini
              key={r.program.slug}
              slug={r.program.slug}
              name={r.program.name}
              category={r.program.category}
              amount={r.program.amount}
              who={r.program.who}
              summary={r.program.summary}
              url={r.program.link.url}
              level={r.level}
            />
          ))}
        </div>

        {results.length === 0 && (
          <div className="notice" style={{ marginTop: 16 }}>
            <b>선택한 조건에 바로 맞는 제도가 없습니다.</b> 아래 '누구나 확인하는 숨은 환급금'은 소득·나이와
            상관없이 조회할 수 있고, 정부24 보조금24에서 내 조건 전체를 한 번 더 확인해 보세요.
          </div>
        )}

        <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid var(--color-line)" }}>
          <p style={{ margin: "0 0 10px", fontSize: 13.5, fontWeight: 800 }}>
            💰 나이·소득과 상관없이 지금 조회할 수 있는 돈
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: 8,
            }}
          >
            {always.map((p) => (
              <Link key={p.slug} href={`/items/${p.slug}`} className="pcard" style={{ padding: "11px 13px" }}>
                <p className="pcard-name" style={{ fontSize: 13.5 }}>
                  {p.name}
                </p>
                <p className="pcard-summary" style={{ marginTop: 2 }}>
                  {p.amount}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="checker-nav" style={{ marginTop: 18 }}>
          <a
            className="text-link"
            href="https://www.gov.kr/portal/rcvfvrSvc/main"
            target="_blank"
            rel="noopener noreferrer"
          >
            정부24 보조금24에서 내 혜택 전체 조회 ↗
          </a>
          <button className="btn-jade" onClick={restart} type="button">
            다시 진단하기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checker" id="checker">
      <div className="checker-head">
        <div className="step-dots" aria-hidden="true">
          {STEPS.map((s, i) => (
            <i key={s.field} className={i <= step ? "on" : ""} />
          ))}
        </div>
        <span style={{ fontSize: 12, fontWeight: 700, color: "var(--color-muted)" }}>
          {step + 1} / {STEPS.length} 단계
        </span>
      </div>

      <h2 className="step-title">{current.title}</h2>
      <p className="step-desc">{current.desc}</p>

      <div className={`choice-grid ${current.cols ?? ""}`} role="group" aria-label={current.title}>
        {current.options.map((o) => (
          <button
            key={o.label}
            type="button"
            className="choice"
            aria-pressed={answers[current.field] === o.key}
            onClick={() => pick(o.key)}
          >
            <strong>{o.label}</strong>
            <small>{o.sub}</small>
          </button>
        ))}
      </div>

      {step === 3 && (
        <div style={{ marginTop: 14 }}>
          <p style={{ margin: "0 0 8px", fontSize: 12.5, fontWeight: 700, color: "var(--color-muted)" }}>
            거주 지역 (선택 · 지자체 사업 안내에 사용)
          </p>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {REGIONS.map((r) => (
              <button
                key={r}
                type="button"
                className="choice"
                style={{ padding: "8px 12px" }}
                aria-pressed={answers.region === r}
                onClick={() => setAnswers({ ...answers, region: r })}
              >
                <strong style={{ fontSize: 12.5 }}>{r}</strong>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="checker-nav">
        {step > 0 ? (
          <button className="link-btn" onClick={() => setStep(step - 1)} type="button">
            ← 이전
          </button>
        ) : (
          <span />
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button className="link-btn" onClick={skip} type="button">
            건너뛰기
          </button>
          <button
            className="btn-jade"
            type="button"
            onClick={() => (step < STEPS.length - 1 ? setStep(step + 1) : setDone(true))}
          >
            {step < STEPS.length - 1 ? "다음" : "결과 보기"}
          </button>
        </div>
      </div>
    </div>
  );
}

function ProgramMini(props: {
  slug: string;
  name: string;
  category: keyof typeof CATEGORIES;
  amount: string;
  who: string;
  summary: string;
  url: string;
  level: "high" | "mid";
}) {
  return (
    <div className="pcard">
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6, flexWrap: "wrap" }}>
        <span className="pill pill-cat">
          {CATEGORIES[props.category].icon} {CATEGORIES[props.category].label}
        </span>
        <span className={`pill ${props.level === "high" ? "pill-high" : "pill-mid"}`}>
          {props.level === "high" ? "가능성 높음" : "조건 확인"}
        </span>
      </div>
      <p className="pcard-name">{props.name}</p>
      <p className="pcard-amount">{props.amount}</p>
      <p className="pcard-summary">{props.summary}</p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 9, gap: 8 }}>
        <Link className="text-link" href={`/items/${props.slug}`}>
          자세히 보기 →
        </Link>
        <a
          className="text-link"
          href={props.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--color-muted)" }}
        >
          공식 신청처 ↗
        </a>
      </div>
    </div>
  );
}
