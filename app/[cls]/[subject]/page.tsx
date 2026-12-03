import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs, PdfLink } from "@/components/Chrome";
import { DoneMark, SubjectProgress } from "@/components/Progress";
import SubjectIcon from "@/components/SubjectIcon";
import { bookUrl } from "@/lib/books";
import { classes, getClass, getSubject, MEDIUM_EN, MEDIUM_TA } from "@/lib/catalog";
import { chapterHref, getChapters } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() {
  return classes.flatMap((c) => c.subjects.map((s) => ({ cls: c.id, subject: s.id })));
}

type Props = { params: Promise<{ cls: string; subject: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const c = getClass(p.cls);
  const s = getSubject(p.cls, p.subject);
  return c && s ? { title: `${s.ta} (${s.en}) · ${c.ta}` } : {};
}

export default async function SubjectPage({ params }: Props) {
  const p = await params;
  const c = getClass(p.cls);
  const s = getSubject(p.cls, p.subject);
  if (!c || !s) notFound();
  const chapters = getChapters(c.id, s.id);

  return (
    <div className={`hue-${s.hue}`}>
      <Crumbs items={[{ href: "/", text: "முகப்பு" }, { href: `/${c.id}/`, text: c.ta }, { text: s.ta }]} />
      <h1 className="subject-title">
        <span className="card-icon"><SubjectIcon id={s.id} /></span>
        <span>
          {s.ta} <span className="en" lang="en">{s.en}</span>
        </span>
      </h1>
      <p className="muted">
        {c.ta} · தமிழ் வழி · {chapters.filter((x) => !x.pending).length} பாடங்களுக்குக் குறிப்புகள்
        {s.alsoCovers && <> · {s.alsoCovers} பாடநூலுக்கும் பொருந்தும்</>}
      </p>
      <p className="subject-progress">
        <SubjectProgress ids={chapters.filter((x) => !x.pending).map(chapterHref)} />
      </p>
      <Link className="button subject-play-link" href={`/play/${c.id}/${s.id}/`}>✦ இப்பாடத்தில் விளையாடு · Practice</Link>

      {s.books.map((b) => {
        const list = chapters.filter((ch) => ch.book.key === b.key);
        const ta = bookUrl(c.id, b.key, MEDIUM_TA);
        const en = bookUrl(c.id, b.key, MEDIUM_EN);
        return (
          <section key={b.key} aria-labelledby={`book-${b.from}`}>
            <div className="section-head">
              <h2 id={`book-${b.from}`}>
                {b.labelTa} <span className="en" lang="en">{b.labelEn}</span>
              </h2>
              <span className="book-links">
                {ta && <PdfLink href={ta} className="chip">அரசுப் பாடநூல் PDF · தமிழ் (~{b.sizeMB} MB)</PdfLink>}
                {en && <PdfLink href={en} className="chip">English medium PDF</PdfLink>}
              </span>
            </div>
            <ol className="chapter-list">
              {list.map((ch) => {
                const inner = (
                  <>
                    <span className="chapter-num" aria-hidden="true">{ch.label === "செய்முறை" ? "செ" : ch.number}</span>
                    <span className="chapter-text">
                      <span className="chapter-title">
                        <span className="visually-hidden">{ch.label}: </span>
                        {ch.titleTa}
                      </span>
                      <span className="chapter-en" lang="en">{ch.titleEn}</span>
                      {!ch.pending && <DoneMark id={chapterHref(ch)} />}
                      {ch.pending && (
                        <span className="badge">விரைவில் (coming soon) · இப்போது பாடநூலில் படிக்க, PDF</span>
                      )}
                    </span>
                  </>
                );
                return (
                  <li key={ch.slug}>
                    {ch.pending ? (
                      ch.pdfUrl ? <PdfLink href={ch.pdfUrl} className="chapter pending">{inner}</PdfLink> : <span className="chapter pending">{inner}</span>
                    ) : (
                      <Link href={chapterHref(ch)} className="chapter" prefetch={false}>{inner}</Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
