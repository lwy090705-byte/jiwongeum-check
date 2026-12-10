"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { CATEGORIES, PROGRAM_LIST, type CategoryKey } from "@/lib/programs";

const ORDER: CategoryKey[] = ["refund", "youth", "work", "biz", "housing", "family"];

export default function ItemBrowser() {
  const params = useSearchParams();
  const initial = params.get("cat") as CategoryKey | null;
  const [cat, setCat] = useState<CategoryKey | "all">(
    initial && ORDER.includes(initial) ? initial : "all",
  );
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const base = cat === "all" ? PROGRAM_LIST : PROGRAM_LIST.filter((p) => p.category === cat);
    const key = q.trim().toLowerCase();
    if (!key) return base;
    return base.filter(
      (p) =>
        p.name.toLowerCase().includes(key) ||
        p.summary.toLowerCase().includes(key) ||
        p.who.toLowerCase().includes(key) ||
        p.amount.toLowerCase().includes(key),
    );
  }, [cat, q]);

  return (
    <div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
        <button
          type="button"
          className="choice"
          style={{ padding: "8px 12px" }}
          aria-pressed={cat === "all"}
          onClick={() => setCat("all")}
        >
          <strong style={{ fontSize: 12.5 }}>전체 {PROGRAM_LIST.length}</strong>
        </button>
        {ORDER.map((key) => (
          <button
            key={key}
            type="button"
            className="choice"
            style={{ padding: "8px 12px" }}
            aria-pressed={cat === key}
            onClick={() => setCat(key)}
          >
            <strong style={{ fontSize: 12.5 }}>
              {CATEGORIES[key].icon} {CATEGORIES[key].label}
            </strong>
          </button>
        ))}
      </div>

      <label style={{ display: "block", marginBottom: 18 }}>
        <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
          제도 검색
        </span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="제도 이름·키워드로 검색 (예: 월세, 환급, 장려금)"
          style={{
            width: "100%",
            border: "1px solid var(--color-line)",
            borderRadius: 12,
            padding: "12px 14px",
            fontSize: 14,
            fontFamily: "inherit",
            background: "#fff",
          }}
        />
      </label>

      <p style={{ fontSize: 12.5, color: "var(--color-muted)", margin: "0 0 12px" }}>
        {list.length}개 제도 · 금액과 기준은 각 상세 페이지에서 확인하세요.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 10 }}>
        {list.map((p) => (
          <Link key={p.slug} href={`/items/${p.slug}`} className="card cat-card" style={{ padding: 16 }}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <span className="pill pill-cat">
                {CATEGORIES[p.category].icon} {CATEGORIES[p.category].label}
              </span>
            </div>
            <h3>{p.name}</h3>
            <p style={{ color: "#0b5c46", fontWeight: 700, fontSize: 12.5 }}>{p.amount}</p>
            <p>{p.summary}</p>
            <span className="count">{p.who} →</span>
          </Link>
        ))}
      </div>

      {list.length === 0 && (
        <div className="notice" style={{ marginTop: 8 }}>
          검색 결과가 없습니다. 다른 키워드로 찾아보거나 카테고리를 선택해 보세요.
        </div>
      )}
    </div>
  );
}
