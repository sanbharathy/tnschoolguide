import Link from "next/link";
import { site } from "@/site.config";
import FontSize from "./FontSize";
import ThemeToggle from "./ThemeToggle";

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">அ</span>
          <span className="brand-text">
            <span className="brand-ta">{site.nameTa}</span>
            <span className="brand-en" lang="en">{site.nameEn}</span>
          </span>
        </Link>
        <nav aria-label="முதன்மை (main)" className="main-nav">
          <Link href="/11/">வகுப்பு 11</Link>
          <Link href="/play/">விளையாடு ✦</Link>
          <Link href="/about/">பற்றி</Link>
          <Link href="/donate/" className="nav-give" aria-label="உதவுங்கள் (Donate)"><span>உதவுங்கள் </span>♥</Link>
          <FontSize />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          இக்குறிப்புகள் தமிழ்நாடு மாநிலப் பாடத்திட்ட (சமச்சீர் கல்வி) அரசுப் பாடநூல்களை அடிப்படையாகக் கொண்டவை.
          மாணவர்களுக்கு முற்றிலும் இலவசம்; விளம்பரம் இல்லை. <strong>இது அரசின் அதிகாரப்பூர்வ இணையதளம் அல்ல.</strong>
        </p>
        <p lang="en">
          Based on Tamil Nadu State Board textbooks. Free for students, no ads. Not an official government site.
        </p>
        <div className="powered">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${process.env.BASE_PATH || ""}/aazhli-trust.jpg`}
            alt="Aazhli Trust Educational"
            width={150}
            height={100}
            loading="lazy"
          />
          <p>
            <strong>Aazhli Trust</strong> ஆதரவில் இயங்கும் இணையதளம்.
            <span lang="en">This website is powered by Aazhli Trust.</span>
          </p>
        </div>
        <nav aria-label="அடிக்குறிப்பு (footer)" className="footer-nav">
          <Link href="/">முகப்பு</Link>
          <Link href="/about/">எங்களைப் பற்றி (About)</Link>
          <Link href="/donate/">உதவுங்கள் (Donate)</Link>
          <Link href="/contact/">தொடர்பு / திருத்தங்கள் (Contact)</Link>
          <a href={site.officialTextbookPortal} target="_blank" rel="noopener noreferrer">
            அரசுப் பாடநூல் தளம் (official textbooks)
          </a>
        </nav>
      </div>
    </footer>
  );
}

export function Crumbs({ items }: { items: { href?: string; text: string }[] }) {
  return (
    <nav aria-label="இருப்பிடம் (breadcrumb)" className="crumbs">
      <ol>
        {items.map((it, i) => (
          <li key={i}>{it.href ? <Link href={it.href}>{it.text}</Link> : <span aria-current="page">{it.text}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

export function PdfLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
