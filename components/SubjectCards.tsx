import Link from "next/link";
import type { SchoolClass } from "@/lib/catalog";
import { getChapters } from "@/lib/content";

export default function SubjectCards({ cls }: { cls: SchoolClass }) {
  return (
    <ul className="cards">
      {cls.subjects.map((s) => {
        const chapters = getChapters(cls.id, s.id);
        const ready = chapters.filter((c) => !c.pending).length;
        const soon = chapters.length - ready;
        return (
          <li key={s.id}>
            <Link href={`/${cls.id}/${s.id}/`} className={`card hue-${s.hue}`}>
              <span className="card-title">{s.ta}</span>
              <span className="card-sub" lang="en">{s.en}</span>
              <span className="card-meta">
                {ready} பாடங்கள்{soon > 0 && ` · ${soon} விரைவில்`}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
