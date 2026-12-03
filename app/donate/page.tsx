import type { Metadata } from "next";
import Link from "next/link";
import { Crumbs } from "@/components/Chrome";
import { donate, site } from "@/site.config";

export const metadata: Metadata = {
  title: "உதவுங்கள் (Donate)",
  description: "விளம்பரம் இல்லாத, இலவசக் கல்வித் தளம். அரசுப் பள்ளி மாணவர்களின் படிப்புக்குத் துணை நில்லுங்கள்.",
};

export default function Donate() {
  const qr = donate.qrImage ? `${process.env.BASE_PATH || ""}${donate.qrImage}` : "";
  return (
    <>
      <Crumbs items={[{ href: "/", text: "முகப்பு" }, { text: "உதவுங்கள்" }]} />
      <div className="prose page donate">
        <span className="eyebrow">விளம்பரம் இல்லை · கட்டணம் இல்லை</span>
        <h1>ஒரு மாணவரின் படிப்புக்குத் துணை நில்லுங்கள் <span className="en" lang="en">Donate</span></h1>

        <p className="lead">
          தேர்வுக்கு முந்தைய இரவு. கையில் ஒரு கைப்பேசி மட்டும். வழிகாட்டி நூல் வாங்க வீட்டில் பணம் இல்லை; தனிப்பயிற்சிக்கு
          வழியே இல்லை. தமிழ்நாட்டு அரசுப் பள்ளிகளில் இப்படிப் படிக்கும் பிள்ளைகள் ஏராளம்.
        </p>
        <p className="lead">
          அந்தப் பிள்ளை தன் பாடத்தைத் தன் மொழியில், இலவசமாக, எந்தத் தடையும் இல்லாமல் திருப்பிப் பார்க்க முடிய
          வேண்டும். அதற்காகவே இந்தத் தளம். <strong>அதைத் தொடர்ந்து நடத்த உங்கள் உதவி தேவை.</strong>
        </p>
        <p><a className="button" href="#give">நன்கொடை அளிக்க ♥</a></p>

        <h2>இதுவரை செய்தது</h2>
        <div className="ledger-totals four">
          <div><span>வெளியான பாடங்கள்</span><strong>65</strong></div>
          <div><span>சொல் அட்டைகள்</span><strong>2,104</strong></div>
          <div><span>உழைக்கும் குழு</span><strong>6 பேர்</strong></div>
          <div><span>மாணவர் செலுத்தும் கட்டணம்</span><strong>₹0</strong></div>
        </div>
        <p>
          11-ஆம் வகுப்பு இயற்பியல், வேதியியல், கணிதவியல், தாவரவியல், விலங்கியல்: ஐந்து பாடங்களும் தமிழில், அரசுப்
          பாடநூலை அடிப்படையாகக் கொண்டு, இன்றே <Link href="/11/">படிக்கக் கிடைக்கின்றன</Link>. நீங்களே திறந்து
          பாருங்கள்; எங்கள் வேலையே எங்கள் சான்று.
        </p>

        <h2>ஏன் உங்கள் உதவி?</h2>
        <ul>
          <li>
            <strong>விளம்பரம் வைக்க மாட்டோம்.</strong> படிக்கும் பிள்ளையின் கவனம் விற்பனைப் பொருள் அல்ல. விளம்பரம்
            வைத்தால் வருமானம் வரும்; ஆனால் பாடத்தின் நடுவே விளையாட்டு விளம்பரம் வரும். அது வேண்டாம்.
          </li>
          <li>
            <strong>மாணவரிடம் கட்டணம் கேட்க மாட்டோம்.</strong> பணம் இல்லாத பிள்ளைக்காகவே இந்தத் தளம். அவரிடமே பணம்
            கேட்டால் நோக்கமே தோற்றுவிடும்.
          </li>
          <li>
            <strong>அப்படியென்றால் மீதமிருக்கும் ஒரே வழி நீங்கள்தான்.</strong> படித்து முன்னேறியவர்கள், படிப்பின்
            மதிப்பை அறிந்தவர்கள்.
          </li>
        </ul>

        <h2>பின்னால் நடக்கும் வேலை <span className="en" lang="en">The work behind</span></h2>
        <ul>
          <li>
            <strong>மனித உழைப்பு.</strong> ஆறு பேர் கொண்ட குழு இந்தப் பணியில் உழைக்கிறது: பாடங்களைத் திட்டமிடுதல்,
            குறிப்புகளைப் பாடநூலோடு ஒப்பிட்டுச் சரிபார்த்தல், தளத்தை நடத்துதல்.
          </li>
          <li>
            <strong>செயற்கை நுண்ணறிவுக் (AI) கருவிகள்.</strong> பாடநூலைப் படித்து முதல் வரைவை எழுத Claude என்ற AI
            கருவியைப் பயன்படுத்துகிறோம். அது இலவசம் அல்ல; படிக்கும் ஒவ்வொரு பக்கத்துக்கும், எழுதும் ஒவ்வொரு
            பாடத்துக்கும் கட்டணம் உண்டு.
          </li>
          <li>
            <strong>இன்னும் நிறைய மீதம்.</strong> 1 முதல் 12 வரை மற்ற எல்லா வகுப்புகளும், தமிழ் மற்றும் ஆங்கில வழியும்
            காத்திருக்கின்றன. எவ்வளவு விரைவில் அவை வரும் என்பதை உங்கள் உதவியே தீர்மானிக்கும்.
          </li>
        </ul>

        <h2>உங்கள் நன்கொடை என்ன செய்யும்?</h2>
        <ul>
          <li>இன்னொரு வகுப்பின் பாடங்கள் தமிழில் வெளிவரும்.</li>
          <li>இன்னொரு பாடம் பாடநூலோடு ஒப்பிட்டுச் சரிபார்க்கப்படும்.</li>
          <li>தளம் விளம்பரம் இல்லாமல், எல்லோருக்கும் இலவசமாகவே தொடரும்.</li>
        </ul>
        <p>
          ஒரு வழிகாட்டி நூல் ஒரு மாணவருக்கு மட்டும் பயன்படும். இங்கே தயாராகும் ஒரு பாடம், அதைத் திறக்கும் ஒவ்வொரு
          மாணவருக்கும், ஆண்டுதோறும் பயன்படும்.
        </p>

        <h2>நாங்கள் யார்?</h2>
        <p>
          இந்தத் தளத்தை <strong>{site.trustName}</strong> என்ற கல்வி அறக்கட்டளை நடத்துகிறது. அறக்கட்டளை புதிதாகத்
          தொடங்கப்பட்டது; பெரிய அமைப்போ, பெரிய நிதியோ இல்லை. இருப்பது ஒரு தெளிவான நோக்கம் மட்டும்: பணம் இல்லை
          என்பதற்காக எந்தப் பிள்ளையின் படிப்பும் நின்றுவிடக் கூடாது.
        </p>

        <h2 id="give">நன்கொடை அளிக்க <span className="en" lang="en">Give</span></h2>
        <div className="give">
          {qr ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="give-qr" src={qr} alt="நன்கொடைக்கான UPI QR குறியீடு" width={500} height={694} />
          ) : (
            <div className="give-qr give-soon">QR குறியீடு விரைவில்<span lang="en">QR code coming soon</span></div>
          )}
          <div>
            <p>எந்த UPI செயலியிலும் (GPay, PhonePe, Paytm) இந்த QR-ஐ ஸ்கேன் செய்யலாம். எவ்வளவு சிறிய தொகையும் உதவும்.</p>
            <p>
              பணம் அனுப்பும் முன், செயலியில் பெறுநர் பெயர் <strong>{donate.payeeName}</strong> என்று காட்டுகிறதா என்று
              சரிபார்க்கவும்.
            </p>
            {donate.upiId && (
              <>
                <p>
                  UPI ID: <strong className="upi-id">{donate.upiId}</strong>
                </p>
                <p className="upi-open">
                  <a
                    className="button"
                    href={`upi://pay?pa=${donate.upiId}&pn=${encodeURIComponent(donate.payeeName)}&cu=INR`}
                  >
                    UPI செயலியில் திற
                  </a>
                  <span>இதே கைப்பேசியில் படிக்கிறீர்களா? இந்தப் பொத்தானைத் தட்டுங்கள்.</span>
                </p>
              </>
            )}
          </div>
        </div>

        <h2>பணம் இல்லாமலும் உதவலாம்</h2>
        <ul>
          <li>இந்தத் தளத்தை ஒரு மாணவருக்கோ ஆசிரியருக்கோ பகிருங்கள்.</li>
          <li>குறிப்புகளில் பிழை கண்டால் <Link href="/contact/">தெரிவியுங்கள்</Link>.</li>
        </ul>
        <p><strong>மாணவர்களே:</strong> நீங்கள் பணம் தர வேண்டாம். படியுங்கள்; அதுவே போதும்.</p>

        <p lang="en">
          Many government school students in Tamil Nadu study with only a phone, without money for guide books or
          tuition. This site gives them their lessons in Tamil, free, with no ads and no sign-up. It is run by{" "}
          {site.trustName}, a newly started educational trust, with a team of six and a paid AI tool (Claude) that
          drafts notes from the official textbooks. We will not show ads and will not charge students, so the site
          depends on people like you. Before paying, check that your UPI app shows the payee as {donate.payeeName}.
        </p>
      </div>
    </>
  );
}
