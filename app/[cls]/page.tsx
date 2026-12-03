import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs, PdfLink } from "@/components/Chrome";
import Search from "@/components/Search";
import SubjectCards from "@/components/SubjectCards";
import { MEDIUM_NAME_TA, otherBooks, SUBJECT_TA, type BookEntry } from "@/lib/books";
import { classes, getClass } from "@/lib/catalog";
import { searchIndex } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() {
  return classes.map((c) => ({ cls: c.id }));
}

type Props = { params: Promise<{ cls: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getClass((await params).cls);
  return c ? { title: `${c.ta} (${c.en})` } : {};
}

function BookRow({ e, coveredBy }: { e: BookEntry; coveredBy?: string }) {
  return (
    <li className="book-row">
      <span className="book-name">
        {SUBJECT_TA[e.key] && <span>{SUBJECT_TA[e.key]} </span>}
        <span className={SUBJECT_TA[e.key] ? "en" : undefined} lang="en">{e.key}</span>
        <span className="badge">{coveredBy ?? "குறிப்புகள் விரைவில் · notes coming"}</span>
      </span>
      <span className="book-links">
        {e.links.map((l) => (
          <PdfLink key={l.medium} href={l.url} className="chip">
            {MEDIUM_NAME_TA[l.mediumName] ?? l.mediumName} PDF
          </PdfLink>
        ))}
      </span>
    </li>
  );
}

export default async function ClassPage({ params }: Props) {
  const c = getClass((await params).cls);
  if (!c) notFound();
  const { main, otherMediums } = otherBooks(c.id);
  const covered = new Map(c.subjects.filter((s) => s.alsoCovers).map((s) => [s.alsoCovers!, s]));

  return (
    <>
      <Crumbs items={[{ href: "/", text: "முகப்பு" }, { text: c.ta }]} />
      <h1>
        {c.ta} <span className="en" lang="en">{c.en}</span>
      </h1>

      <Search items={searchIndex().filter((i) => i.cls === c.id)} />

      <section aria-labelledby="with-notes">
        <h2 id="with-notes">
          குறிப்புகள் உள்ள பாடங்கள் <span className="en" lang="en">Subjects with notes</span>
        </h2>
        <SubjectCards cls={c} />
      </section>

      <section aria-labelledby="other-books">
        <h2 id="other-books">
          பிற பாடநூல்கள் <span className="en" lang="en">Other textbooks</span>
        </h2>
        <p className="muted">
          இப்பாடங்களுக்குக் குறிப்புகள் இன்னும் தயாராகவில்லை. அரசின் அதிகாரப்பூர்வ பாடநூல் PDF-களை இங்கிருந்து திறக்கலாம்.{" "}
          <span lang="en">(Notes are not ready yet; the links open the official textbook PDFs. Files are large.)</span>
        </p>
        <ul className="book-list">
          {main.map((e) => {
            const s = covered.get(e.key);
            return <BookRow key={e.key} e={e} coveredBy={s ? `${s.ta} குறிப்புகளைப் பார்க்க` : undefined} />;
          })}
        </ul>
        {otherMediums.length > 0 && (
          <details className="more">
            <summary>
              பிற மொழி வழிப் பாடநூல்கள் <span lang="en">(Telugu, Malayalam, Urdu medium textbooks)</span>
            </summary>
            <ul className="book-list">
              {otherMediums.map((e) => <BookRow key={e.key} e={e} />)}
            </ul>
          </details>
        )}
      </section>
    </>
  );
}
