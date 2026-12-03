import type { Metadata } from "next";
import Link from "next/link";
import { Crumbs } from "@/components/Chrome";
import { site } from "@/site.config";

export const metadata: Metadata = { title: "எங்களைப் பற்றி (About)" };

export default function About() {
  return (
    <>
      <Crumbs items={[{ href: "/", text: "முகப்பு" }, { text: "பற்றி" }]} />
      <div className="prose page">
        <h1>எங்களைப் பற்றி <span className="en" lang="en">About</span></h1>
        <p>
          <strong>{site.nameTa}</strong> என்பது தமிழ்நாடு அரசுப் பள்ளி மாணவர்களுக்கான இலவசக் கல்வித் தளம். இது ஒரு
          தொண்டு முயற்சி: விளம்பரம் இல்லை, கட்டணம் இல்லை, பதிவு தேவையில்லை.
        </p>
        <h2>குறிப்புகள் எங்கிருந்து?</h2>
        <ul>
          <li>அனைத்துக் குறிப்புகளும் தமிழ்நாடு மாநிலப் பாடத்திட்ட (சமச்சீர் கல்வி) அரசுப் பாடநூல்களை மட்டுமே அடிப்படையாகக் கொண்டவை.</li>
          <li>ஒவ்வொரு பாடத்திலும் அரசின் அதிகாரப்பூர்வ பாடநூல் PDF-க்கான இணைப்பு உள்ளது. ஐயம் இருந்தால் பாடநூலே இறுதியானது.</li>
          <li>
            <span className="check"><span className="check-label">பாடநூலில் சரிபார்க்கவும்</span></span> என்று குறிக்கப்பட்ட
            இடங்களில் பாடநூல் அச்சு அல்லது எங்கள் வாசிப்பு ஐயத்திற்குரியது; அங்கு பாடநூலைப் பார்க்கவும்.
          </li>
          <li>குறிப்புகள் பாடநூலுக்கு மாற்று அல்ல; மீள்பார்வைக்கு உதவும் துணை மட்டுமே.</li>
        </ul>
        <h2>தற்போதைய நிலை</h2>
        <p>
          இது முன்மாதிரிப் பதிப்பு. தற்போது 11-ஆம் வகுப்பு இயற்பியல், வேதியியல், கணிதவியல், தாவரவியல், விலங்கியல் (தமிழ் வழி)
          மட்டும் உள்ளன. 1 முதல் 12 வரை அனைத்து வகுப்புகளும், தமிழ் மற்றும் ஆங்கில வழியும் படிப்படியாகச் சேர்க்கப்படும்.
        </p>
        <h2>முக்கிய அறிவிப்பு</h2>
        <p>
          இது தமிழ்நாடு அரசின் அதிகாரப்பூர்வ இணையதளம் அல்ல. பாடநூல்களின் உரிமை தமிழ்நாடு அரசுக்கும் மாநிலக் கல்வியியல்
          ஆராய்ச்சி மற்றும் பயிற்சி நிறுவனத்திற்கும் (SCERT) உரியது.
        </p>
        <p lang="en">
          A free, charitable study site for Tamil Nadu government school students. Notes are based only on the official
          State Board textbooks, and every chapter links to the official textbook PDF. This is a prototype covering
          Class 11 science and maths in Tamil medium. It is not an official government site; textbook copyright
          belongs to the Government of Tamil Nadu / SCERT.
        </p>
        <p>
          பிழை கண்டால் <Link href="/contact/">தெரிவிக்கவும்</Link>.
        </p>
      </div>
    </>
  );
}
