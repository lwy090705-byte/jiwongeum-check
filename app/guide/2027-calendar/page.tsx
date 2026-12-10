import type { Metadata } from "next";
import Link from "next/link";
import { CALENDAR_2027 } from "@/lib/content";

export const metadata: Metadata = {
  title: "2027 정부지원금 신청 캘린더 — 월별 신청 시기 총정리",
  description:
    "2027년 정부지원금·환급금 신청 시기를 월별로 정리했습니다. 근로·자녀장려금, 청년미래적금 3차 모집, 청년월세, 청년내일저축계좌, 에너지바우처, 소상공인 정책자금까지.",
  alternates: { canonical: "/guide/2027-calendar" },
};

export default function CalendarPage() {
  return (
    <article className="shell" style={{ padding: "34px 22px 70px", maxWidth: 900 }}>
      <nav style={{ fontSize: 12.5, color: "var(--color-muted)", marginBottom: 12 }}>
        <Link href="/">홈</Link> <span style={{ opacity: 0.5 }}>/</span> 2027 신청 캘린더
      </nav>
      <span className="kicker">2027 CALENDAR</span>
      <h1 style={{ fontSize: "clamp(27px, 4.4vw, 40px)", letterSpacing: "-0.045em", margin: "0 0 14px" }}>
        2027년, 언제 무엇을 신청할까
      </h1>
      <p style={{ fontSize: 15.5, color: "var(--color-ink-soft)", lineHeight: 1.8 }}>
        지원금은 대부분 <strong>신청 기간이 정해져 있습니다.</strong> 기간을 넘기면 그해에는 받을 수 없거나
        감액됩니다. 아래 일정은 2025~2026년에 공표된 제도 일정을 기준으로 2027년에 옮겨 정리한 것입니다.
        정확한 날짜는 해마다 공고로 확정되므로, 신청 전 공식 사이트에서 다시 확인하세요.
      </p>

      <div className="notice" style={{ margin: "22px 0" }}>
        <b>2027년의 큰 변화.</b> 근로장려금은 2027년 귀속분부터 최대 지급액과 소득요건이 확대되는 세법개정안이
        추진 중이고, 청년미래적금은 1분기 3차 모집부터 일반형 소득요건 폐지·우대형 기여금 15% 상향이 예정되어
        있습니다. 두 가지 모두 확정 공고를 확인해야 합니다.
      </div>

      <div className="card" style={{ padding: "10px 22px" }}>
        {CALENDAR_2027.map((m) => (
          <div className="cal-row" key={m.month}>
            <div className="cal-month">{m.month}</div>
            <div className="cal-items">
              {m.items.map((it) => (
                <div key={it.name} style={{ paddingBottom: 4 }}>
                  {it.slug ? (
                    <Link href={`/items/${it.slug}`} style={{ color: "var(--color-forest)" }}>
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

      <div className="prose" style={{ marginTop: 32 }}>
        <h2>한 해에 꼭 기억할 네 날짜</h2>
        <p>
          <strong>5월 1일~6월 1일</strong>은 근로·자녀장려금 정기신청입니다. 1년에 한 번뿐인 정기 창구이고,
          놓치면 12월 1일까지 기한 후 신청(95% 지급)만 남습니다. <strong>6월 15일</strong>은 에너지바우처
          신청 시작일로, 수급 가구는 직접 신청해야 합니다. <strong>9월 1일~15일</strong>은 근로장려금
          하반기분 신청, <strong>12월 31일</strong>은 에너지바우처 신청 마감입니다.
        </p>
        <h2>신청 기간이 없는 제도도 있습니다</h2>
        <p>
          국세·지방세 환급금, 휴면예금, 보험금, 카드포인트, 기초연금, 주거급여, 소상공인 정책자금(예산 범위
          내)은 연중 상시입니다. 다만 정책자금은 예산이 소진되면 마감되고, 기초연금은 만 65세 생일 이후에만
          신청할 수 있습니다.
        </p>
        <h2>해마다 바뀌는 것</h2>
        <p>
          기준 중위소득, 최저임금, 지급 상한액은 매년 고시로 바뀝니다. 이 사이트의 금액은 카드에 표시된
          기준연도 금액이므로, 2027년 신청 시점에는 달라져 있을 수 있습니다. 금액이 결정적인 판단 기준이
          된다면 공식 사이트의 최신 고시를 확인하세요.
        </p>
      </div>

      <div style={{ marginTop: 28, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link className="btn-jade" href="/#checker">
          내 조건으로 지원금 찾기
        </Link>
        <Link className="btn-jade" href="/items" style={{ background: "#0b4b63" }}>
          제도 전체 보기
        </Link>
      </div>
    </article>
  );
}
