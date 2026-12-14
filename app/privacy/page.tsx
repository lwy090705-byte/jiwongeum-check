import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description:
    "지원금체크의 개인정보처리방침입니다. 수집하는 개인정보, 쿠키·광고(구글 애드센스) 사용, 제3자 제공 여부를 안내합니다.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="shell" style={{ padding: "34px 22px 70px", maxWidth: 820 }}>
      <nav style={{ fontSize: 12.5, color: "var(--color-muted)", marginBottom: 12 }}>
        <Link href="/">홈</Link> <span style={{ opacity: 0.5 }}>/</span> 개인정보처리방침
      </nav>
      <h1 style={{ fontSize: "clamp(26px, 4vw, 36px)", letterSpacing: "-0.04em", margin: "0 0 6px" }}>
        개인정보처리방침
      </h1>
      <p style={{ fontSize: 12.5, color: "var(--color-muted)", margin: "0 0 24px" }}>
        시행일: 2026년 12월 11일
      </p>

      <div className="prose">
        <h2>1. 수집하는 개인정보</h2>
        <p>
          지원금체크는 회원가입 기능이 없으며, 이름·주민등록번호·휴대폰번호·계좌번호 등 개인을 식별할 수 있는
          정보를 수집하거나 저장하지 않습니다. 지원금 체커에서 선택하는 나이대·가구 형태·일하는 형태·소득
          구간은 <strong>이용자의 브라우저 안에서만</strong> 계산에 사용되며 서버로 전송되지 않습니다.
        </p>

        <h2>2. 자동으로 생성되는 정보</h2>
        <p>
          사이트 운영 과정에서 접속 기록(IP 주소, 접속 시각, 브라우저 정보, 방문 페이지)이 호스팅 사업자인
          Vercel의 서버 로그에 남을 수 있습니다. 이는 보안·장애 대응 목적으로만 사용되며 개인을 식별하는
          데 이용하지 않습니다.
        </p>

        <h2>3. 쿠키 및 광고</h2>
        <p>
          본 사이트는 구글 애드센스(Google AdSense)를 통해 광고를 게재할 수 있습니다. 구글을 포함한 제3자
          광고 사업자는 쿠키를 사용해 이용자의 이전 방문 기록을 기반으로 광고를 표시할 수 있습니다. 구글의
          광고 쿠키 사용에 대한 자세한 내용과 맞춤 광고 비활성화 방법은 구글 광고 설정
          (https://www.google.com/settings/ads) 및 구글 개인정보처리방침에서 확인할 수 있습니다.
        </p>
        <p>
          이용자는 브라우저 설정에서 쿠키 저장을 거부할 수 있습니다. 다만 쿠키를 차단하면 일부 기능이나
          광고 표시가 달라질 수 있습니다.
        </p>

        <h2>4. 제3자 제공 및 위탁</h2>
        <p>
          지원금체크는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 사이트 내에서 정부24, 복지로, 홈택스
          등 외부 공식 사이트로 이동하는 링크를 제공하지만, 이동한 사이트의 개인정보 처리에는 해당 기관의
          방침이 적용됩니다.
        </p>

        <h2>5. 이용자의 권리</h2>
        <p>
          수집·보관하는 개인정보가 없으므로 열람·정정·삭제를 요청할 대상 정보가 존재하지 않습니다. 다만
          문의 과정에서 이메일로 자발적으로 제공한 내용은 문의 응대 목적으로만 사용하며, 목적 달성 후
          지체 없이 파기합니다.
        </p>

        <h2>6. 문의처</h2>
        <p>
          개인정보 관련 문의: <strong>lwy090705@gmail.com</strong>
        </p>

        <h2>7. 방침의 변경</h2>
        <p>
          법령 개정이나 서비스 변경에 따라 이 방침이 바뀔 수 있습니다. 변경 시 이 페이지에 시행일과 함께
          게시합니다.
        </p>
      </div>
    </article>
  );
}
