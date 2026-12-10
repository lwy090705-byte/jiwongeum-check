import type { Metadata } from "next";
import { Suspense } from "react";
import ItemBrowser from "@/components/item-browser";
import { PROGRAM_LIST } from "@/lib/programs";

export const metadata: Metadata = {
  title: "제도 전체 목록 — 정부지원금·환급금 30개 한눈에",
  description:
    "2027년에 챙길 정부지원금과 숨은 환급금 30개를 분야별로 정리했습니다. 근로장려금, 청년월세, 청년미래적금, 국세·지방세 환급금, 휴면예금, 소상공인 정책자금까지.",
  alternates: { canonical: "/items" },
};

export default function ItemsPage() {
  return (
    <div className="shell" style={{ padding: "34px 22px 60px" }}>
      <span className="kicker">ALL PROGRAMS</span>
      <h1 style={{ fontSize: "clamp(26px, 4vw, 36px)", letterSpacing: "-0.04em", margin: "0 0 10px" }}>
        제도 전체 {PROGRAM_LIST.length}개
      </h1>
      <p style={{ color: "var(--color-muted)", fontSize: 14, margin: "0 0 24px", maxWidth: 720 }}>
        나이·소득·상황에 맞는 제도를 찾아보세요. 각 카드에서 대상, 지원 금액, 신청 시기, 공식 신청처를
        확인할 수 있습니다. 금액과 기준은 매년 바뀌므로 신청 전 공식 사이트에서 최신 내용을 확인하세요.
      </p>
      <Suspense fallback={<p style={{ fontSize: 13, color: "var(--color-muted)" }}>목록을 불러오는 중…</p>}>
        <ItemBrowser />
      </Suspense>
    </div>
  );
}
