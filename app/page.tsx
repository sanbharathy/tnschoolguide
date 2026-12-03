import Link from "next/link";
import Search from "@/components/Search";
import SubjectCards from "@/components/SubjectCards";
import { allClassIds, classes, getClass } from "@/lib/catalog";
import { searchIndex } from "@/lib/content";
import { site } from "@/site.config";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>{site.nameTa}</h1>
        <p className="lead">{site.taglineTa}.</p>
        <p className="lead-en" lang="en">{site.taglineEn}.</p>
      </section>

      <Search items={searchIndex()} />

      {classes.map((c) => (
        <section key={c.id} aria-labelledby={`class-${c.id}`}>
          <div className="section-head">
            <h2 id={`class-${c.id}`}>
              {c.ta} <span className="en" lang="en">{c.en}</span>
            </h2>
            <Link href={`/${c.id}/`}>அனைத்துப் பாடநூல்களும் →</Link>
          </div>
          <SubjectCards cls={c} />
        </section>
      ))}

      <section aria-labelledby="all-classes">
        <h2 id="all-classes">
          வகுப்புகள் <span className="en" lang="en">Classes</span>
        </h2>
        <ul className="class-grid">
          {allClassIds.map((id) =>
            getClass(id) ? (
              <li key={id}><Link href={`/${id}/`} className="class-pill live">{id}</Link></li>
            ) : (
              <li key={id}><span className="class-pill" aria-label={`வகுப்பு ${id}: விரைவில்`}>{id}</span></li>
            ),
          )}
        </ul>
        <p className="muted">
          தற்போது 11-ஆம் வகுப்பு மட்டும். பிற வகுப்புகளும் ஆங்கில வழியும் படிப்படியாகச் சேர்க்கப்படும்.{" "}
          <span lang="en">(Class 11 only for now; other classes and English medium will follow.)</span>
        </p>
      </section>
    </>
  );
}
