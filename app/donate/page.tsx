import type { Metadata } from "next";
import Link from "next/link";
import { Crumbs } from "@/components/Chrome";
import { donate, site } from "@/site.config";

export const metadata: Metadata = {
  title: "உதவுங்கள் (Donate)",
  description: "விளம்பரம் இல்லாத, இலவசக் கல்வித் தளத்தை நடத்த உதவுங்கள். வரவு செலவு இங்கேயே வெளியிடப்படும்.",
};

const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");
const sum = (rows: { amount: number }[]) => rows.reduce((t, r) => t + r.amount, 0);

function Rows({ rows, empty }: { rows: { when: string; what: string; amount: number }[]; empty: string }) {
  if (rows.length === 0) return <p className="ledger-empty">{empty}</p>;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>மாதம்</th><th>விவரம்</th><th>தொகை</th></tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}><td>{r.when}</td><td>{r.what}</td><td>{rupees(r.amount)}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Donate() {
  const qr = donate.qrImage ? `${process.env.BASE_PATH || ""}${donate.qrImage}` : "";
  const got = sum(donate.received);
  const used = sum(donate.spent);
  return (
    <>
      <Crumbs items={[{ href: "/", text: "முகப்பு" }, { text: "உதவுங்கள்" }]} />
      <div className="prose page donate">
        <span className="eyebrow">விளம்பரம் இல்லை · கட்டணம் இல்லை</span>
        <h1>இந்தத் தளத்தை நடத்த உதவுங்கள் <span className="en" lang="en">Donate</span></h1>

        <p className="lead">
          அரசுப் பள்ளியில் படிக்கும் ஒரு மாணவருக்கு, வழிகாட்டி நூல் வாங்குவதே ஒரு செலவு. அந்தச் செலவு இல்லாமல்,
          கைப்பேசியிலேயே தன் பாடத்தைத் தமிழில் திருப்பிப் பார்க்க முடிய வேண்டும். அதற்காகவே இந்தத் தளம்.
        </p>

        <h2>ஏன் உதவி கேட்கிறோம்?</h2>
        <ul>
          <li><strong>விளம்பரம் இல்லை.</strong> படிக்கும் பிள்ளையின் கவனத்தை விற்று வருமானம் பார்க்க விரும்பவில்லை.</li>
          <li><strong>கட்டணம் இல்லை, பதிவு இல்லை.</strong> மாணவர்களிடம் ஒரு ரூபாயும் கேட்பதில்லை; இனியும் கேட்க மாட்டோம்.</li>
          <li>
            <strong>ஆனால் செலவு உண்டு.</strong> ஒவ்வொரு பாடத்தையும் அரசுப் பாடநூலிலிருந்து படித்து, குறிப்பாக எழுதி,
            பாடநூலோடு ஒப்பிட்டுச் சரிபார்க்க வேண்டும்.
          </li>
        </ul>

        <h2>பின்னால் நடக்கும் வேலை <span className="en" lang="en">The work behind</span></h2>
        <div className="ledger-totals">
          <div><span>இந்தப் பணியில் உழைப்பவர்கள்</span><strong>6 பேர்</strong></div>
          <div><span>இதுவரை வெளியான பாடங்கள்</span><strong>65</strong></div>
        </div>
        <ul>
          <li>
            <strong>மனித உழைப்பு.</strong> ஆறு பேர் கொண்ட குழு இந்தப் பணியில் உழைக்கிறது: பாடங்களைத் திட்டமிடுதல்,
            குறிப்புகளைப் பாடநூலோடு ஒப்பிட்டுச் சரிபார்த்தல், தளத்தை நடத்துதல்.
          </li>
          <li>
            <strong>செயற்கை நுண்ணறிவுக் (AI) கருவிகள்.</strong> பாடநூலைப் படித்து முதல் வரைவை எழுத Claude என்ற AI
            கருவியைப் பயன்படுத்துகிறோம். அது இலவசம் அல்ல; படிக்கும் ஒவ்வொரு பக்கத்துக்கும், எழுதும் ஒவ்வொரு
            பாடத்துக்கும் கட்டணம் உண்டு. வகுப்புகள் கூடக்கூட இந்தச் செலவும் கூடும்.
          </li>
          <li>AI தவறு செய்யலாம். அதனால் ஐயமுள்ள இடங்கள் பாடத்திலேயே குறிக்கப்படுகின்றன; பிழை தெரிந்தால் திருத்துகிறோம்.</li>
        </ul>

        <h2>இதுவரை செய்தது, இனி செய்ய வேண்டியது</h2>
        <ul>
          <li>முடிந்தது: 11-ஆம் வகுப்பு இயற்பியல், வேதியியல், கணிதவியல், தாவரவியல், விலங்கியல் (தமிழ் வழி), 65 பாடங்கள்.</li>
          <li>மீதம்: 1 முதல் 12 வரை மற்ற எல்லா வகுப்புகளும், தமிழ் மற்றும் ஆங்கில வழியும்.</li>
          <li>ஒவ்வொரு பாடமும் சரிபார்த்த பிறகே வெளியிடப்படும்; அதனால் வேகத்தைச் செலவே தீர்மானிக்கிறது.</li>
        </ul>

        <h2>நாங்கள் யார்?</h2>
        <p>
          இந்தத் தளத்தை <strong>{site.trustName}</strong> என்ற கல்வி அறக்கட்டளை நடத்துகிறது. அறக்கட்டளை புதிதாகத்
          தொடங்கப்பட்டது; பெரிய அமைப்போ, பெரிய நிதியோ இல்லை. அதனால்தான் மறைக்காமல் சொல்கிறோம்: எங்களை நம்ப
          வேண்டுமென்றால், கணக்கைப் பார்த்து நம்புங்கள்.
        </p>

        <h2>உங்கள் பணம் எங்கே போகும்?</h2>
        <ul>
          <li>புதிய வகுப்புகளுக்கும் பாடங்களுக்கும் குறிப்புகள் தயாரிக்க, சரிபார்க்க.</li>
          <li>AI கருவிக் கட்டணம், இணைய முகவரி போன்ற தொழில்நுட்பச் செலவுகளுக்கு.</li>
          <li>இந்தப் பணியில் உழைக்கும் குழுவின் உழைப்புக்கு.</li>
          <li>விளம்பரத்துக்கோ, மாணவர் தகவல் சேகரிப்புக்கோ ஒரு ரூபாயும் செலவாகாது.</li>
        </ul>

        <h2>வரவு செலவுக் கணக்கு <span className="en" lang="en">Open accounts</span></h2>
        <p>வந்த ஒவ்வொரு ரூபாயும், செலவான ஒவ்வொரு ரூபாயும் இந்தப் பக்கத்திலேயே வெளியிடப்படும்.</p>
        <div className="ledger-totals">
          <div><span>இதுவரை வந்த நன்கொடை</span><strong>{rupees(got)}</strong></div>
          <div><span>இதுவரை ஆன செலவு</span><strong>{rupees(used)}</strong></div>
        </div>
        <h3>செலவு</h3>
        <Rows rows={donate.spent} empty="இதுவரை செலவு இல்லை." />
        <h3>வரவு</h3>
        <Rows rows={donate.received} empty="இதுவரை நன்கொடை எதுவும் வரவில்லை. முதல் நன்கொடை உங்களுடையதாக இருக்கலாம்." />
        <p className="ledger-date">கணக்கு கடைசியாகப் புதுப்பிக்கப்பட்ட நாள்: {donate.updated}</p>

        <h2 id="give">நன்கொடை அளிக்க <span className="en" lang="en">Give</span></h2>
        <div className="give">
          {qr ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="give-qr" src={qr} alt="நன்கொடைக்கான UPI QR குறியீடு" width={240} height={240} />
          ) : (
            <div className="give-qr give-soon">QR குறியீடு விரைவில்<span lang="en">QR code coming soon</span></div>
          )}
          <div>
            <p>எந்த UPI செயலியிலும் (GPay, PhonePe, Paytm) இந்த QR-ஐ ஸ்கேன் செய்யலாம். எவ்வளவு சிறிய தொகையும் உதவும்.</p>
            <p>
              பணம் அனுப்பும் முன், செயலியில் பெறுநர் பெயர் <strong>{donate.payeeName}</strong> என்று காட்டுகிறதா என்று
              சரிபார்க்கவும்.
              {donate.upiId && <> UPI ID: <strong>{donate.upiId}</strong></>}
            </p>
          </div>
        </div>

        <h2>பணம் இல்லாமலும் உதவலாம்</h2>
        <ul>
          <li>இந்தத் தளத்தை ஒரு மாணவருக்கோ ஆசிரியருக்கோ பகிருங்கள்.</li>
          <li>குறிப்புகளில் பிழை கண்டால் <Link href="/contact/">தெரிவியுங்கள்</Link>.</li>
        </ul>
        <p><strong>மாணவர்களே:</strong> நீங்கள் பணம் தர வேண்டாம். படியுங்கள்; அதுவே போதும்.</p>

        <p lang="en">
          This site is free for every government school student, with no ads and no sign-up. It is run by{" "}
          {site.trustName}, a newly started educational trust. A team of six people works on it, and the AI tool (Claude) used to read the textbooks and draft the notes is
          paid for by usage. Most classes are still to be done. Every rupee received and spent is
          published on this page. Before paying, check that your UPI app shows the payee as {donate.payeeName}.
        </p>
      </div>
    </>
  );
}
