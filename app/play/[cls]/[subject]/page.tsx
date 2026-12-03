import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import QuizPlayer from "@/components/QuizPlayer";
import { getQuizBank, playSubjects } from "@/lib/quizzes";
import { Crumbs, PdfLink } from "@/components/Chrome";
import "../../play.css";

export const dynamicParams = false;
export function generateStaticParams() { return playSubjects.map((s) => ({ cls: s.cls, subject: s.subject })); }
type Props = { params: Promise<{ cls: string; subject: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const s = playSubjects.find((s) => s.cls === p.cls && s.subject === p.subject);
  return s ? { title: `${s.cls} · ${s.ta} · பயிற்சி விளையாட்டு` } : {};
}
export default async function SubjectPlay({ params }: Props) {
  const p = await params;
  const s = playSubjects.find((s) => s.cls === p.cls && s.subject === p.subject);
  if (!s) notFound();
  const bank = getQuizBank(s.cls, s.subject);
  return <div className={`play-page hue-${s.subject}`}>
    <Crumbs items={[{ href: "/", text: "முகப்பு" }, { href: `/play/?class=${s.cls}`, text: "படித்து விளையாடு" }, { text: `${s.cls} · ${s.ta}` }]} />
    <div className="play-subject-heading"><p className="eyebrow">வகுப்பு {s.cls} · {s.en}</p><h1>{s.ta}<span className="play-heading-star" aria-hidden="true">✦</span></h1></div>
    {bank?.questions.length ? <>
      {bank.reviewStatus === "ai-checked" && <p className="check-summary">உள்ளூர் முன்னோட்டம்: AI சரிபார்த்த வரைவு. தன்னார்வலர் பாடநூலோடு இன்னும் சரிபார்க்கவில்லை; வெளியிடத் தயாராகவில்லை.</p>}
      <QuizPlayer key={bank.id} bank={bank} />
    </> : <section className="play-empty">
      <span className="play-empty-symbol" aria-hidden="true">✎</span><h2>கேள்விகள் தயாராகின்றன</h2>
      <p>இப்பாடத்திற்கான வினாக்கள் பாடநூலோடு சரிபார்க்கப்பட்டதும் இங்கே விளையாடலாம். அதுவரை அரசுப் பாடநூலில் பயிற்சி செய்யலாம்.</p>
      <p lang="en">Questions for this subject are being prepared and checked.</p>
      <Link href="/play/" className="button">இப்போது விளையாடக்கூடிய பாடங்கள் →</Link>
    </section>}
    {s.officialBooks.length > 0 && <section className="play-books"><h2>பாடநூலோடு படி <span className="en">Official textbooks</span></h2>
      <div className="play-source-links">{s.officialBooks.map((b) => <PdfLink key={b.url} href={b.url} className="chip">{b.label} ↗</PdfLink>)}</div>
    </section>}
  </div>;
}
