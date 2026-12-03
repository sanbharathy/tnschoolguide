import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs, PdfLink } from "@/components/Chrome";
import Flashcards from "@/components/Flashcards";
import NotesInteractions from "@/components/NotesInteractions";
import { MarkDone, RememberChapter } from "@/components/Progress";
import { classes, getClass, getSubject } from "@/lib/catalog";
import { chapterHref, getChapters } from "@/lib/content";
import { glossary, renderInline, renderNotes } from "@/lib/markdown";

export const dynamicParams = false;
export function generateStaticParams() {
  return classes.flatMap((c) =>
    c.subjects.flatMap((s) =>
      getChapters(c.id, s.id)
        .filter((ch) => !ch.pending)
        .map((ch) => ({ cls: c.id, subject: s.id, chapter: ch.slug })),
    ),
  );
}

type Props = { params: Promise<{ cls: string; subject: string; chapter: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const s = getSubject(p.cls, p.subject);
  const ch = s && getChapters(p.cls, p.subject).find((x) => x.slug === p.chapter);
  if (!s || !ch) return {};
  return {
    title: `${ch.titleTa} (${ch.titleEn}) · ${s.ta} ${p.cls}`,
    description: `${p.cls}-ஆம் வகுப்பு ${s.ta} ${ch.label}: ${ch.titleTa} (${ch.titleEn}). தமிழ்நாடு அரசுப் பாடநூலை அடிப்படையாகக் கொண்ட பாடக் குறிப்புகள்.`,
  };
}

export default async function ChapterPage({ params }: Props) {
  const p = await params;
  const c = getClass(p.cls);
  const s = getSubject(p.cls, p.subject);
  if (!c || !s) notFound();
  const all = getChapters(c.id, s.id);
  const ch = all.find((x) => x.slug === p.chapter && !x.pending);
  if (!ch) notFound();
  const written = all.filter((x) => !x.pending);
  const at = written.indexOf(ch);
  const prev = written[at - 1];
  const next = written[at + 1];
  const { html, sections, checkCount } = renderNotes(ch.body);
  const terms = glossary(ch.body);

  return (
    <div className={`hue-${s.hue}`}>
      <div className="read-bar" aria-hidden="true" />
      <NotesInteractions />
      <RememberChapter href={chapterHref(ch)} title={ch.titleTa} subject={s.ta} label={ch.label} hue={s.hue} />
      <Crumbs
        items={[
          { href: "/", text: "முகப்பு" },
          { href: `/${c.id}/`, text: c.ta },
          { href: `/${c.id}/${s.id}/`, text: s.ta },
          { text: ch.label },
        ]}
      />
      <div className="chapter-layout">
        <article>
          <header className="chapter-head">
            <p className="eyebrow">{s.ta} · {ch.label}</p>
            <h1>{ch.titleTa}</h1>
            {ch.titleEn && <p className="title-en" lang="en">{ch.titleEn}</p>}
            {ch.pdfUrl && (
              <p>
                <PdfLink href={ch.pdfUrl} className="button">
                  அரசுப் பாடநூலைத் திற <span lang="en">(Open official textbook)</span>
                </PdfLink>
                <span className="muted small">
                  {" "}PDF{ch.pdfPage ? `, பக்கம் ${ch.pdfPage}` : ""} · ~{ch.book.sizeMB} MB
                </span>
              </p>
            )}
            <Link href={`/play/${c.id}/${s.id}/?chapter=${encodeURIComponent(ch.slug)}`} className="chip">✦ இப்பாடத்தில் விளையாடு</Link>
            {ch.source && (
              <p className="muted small">
                மூலம்: <span dangerouslySetInnerHTML={{ __html: renderInline(ch.source) }} />
              </p>
            )}
            {checkCount > 0 && (
              <p className="check-summary">
                இப்பாடத்தில் {checkCount} {checkCount === 1 ? "இடம்" : "இடங்கள்"} <span className="check-label">பாடநூலில் சரிபார்க்கவும்</span> எனக்
                குறிக்கப்பட்டுள்ளது; அங்கு பாடநூலையே இறுதியாகக் கொள்ளவும்.{" "}
                <span lang="en">({checkCount} {checkCount === 1 ? "spot is" : "spots are"} marked to be checked against the textbook.)</span>
              </p>
            )}
            {(() => {
              const quick = sections.find((x) => x.title.includes("நினைவில் கொள்க"));
              const practice = sections.find((x) => x.title.includes("பயிற்சி"));
              if (!quick && !practice && terms.length < 4) return null;
              return (
                <nav className="study-ways" aria-label="படிக்கும் வழிகள் (ways to study)">
                  <span className="study-ways-label">நேரம் குறைவா?</span>
                  {quick && <a className="chip" href={`#${quick.id}`}>⏱ 5 நிமிட மீள்பார்வை</a>}
                  {practice && <a className="chip" href={`#${practice.id}`}>✍️ வினாக்கள்</a>}
                  {terms.length >= 4 && <a className="chip" href="#flashcards">🎴 சொல் அட்டைகள்</a>}
                </nav>
              );
            })()}
          </header>
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          {terms.length >= 4 && (
            <section className="play" id="flashcards" aria-labelledby="play-title">
              <h2 id="play-title">
                சொல் விளையாட்டு <span className="en" lang="en">Word cards</span>
              </h2>
              <Flashcards terms={terms} />
            </section>
          )}
          <MarkDone id={chapterHref(ch)} nextHref={next && chapterHref(next)} nextTitle={next?.titleTa} />
          <nav className="pager" aria-label="முந்தைய / அடுத்த பாடம்">
            {prev ? (
              <Link href={chapterHref(prev)} rel="prev" className="pager-link" prefetch={false}>
                <span className="pager-dir">← முந்தையது</span>
                <span>{prev.titleTa}</span>
              </Link>
            ) : <span />}
            {next ? (
              <Link href={chapterHref(next)} rel="next" className="pager-link next" prefetch={false}>
                <span className="pager-dir">அடுத்தது →</span>
                <span>{next.titleTa}</span>
              </Link>
            ) : <span />}
          </nav>
        </article>
        {sections.length > 0 && (
          <nav className="toc" aria-labelledby="toc-title">
            <h2 id="toc-title">உள்ளடக்கம் <span className="en" lang="en">Contents</span></h2>
            <ol>
              {sections.map((sec) => (
                <li key={sec.id}><a href={`#${sec.id}`}>{sec.title}</a></li>
              ))}
              {terms.length >= 4 && (
                <li><a href="#flashcards">சொல் விளையாட்டு 🎴</a></li>
              )}
            </ol>
          </nav>
        )}
      </div>
    </div>
  );
}
