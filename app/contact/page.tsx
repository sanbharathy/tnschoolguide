import type { Metadata } from "next";
import { Crumbs } from "@/components/Chrome";
import { site } from "@/site.config";

export const metadata: Metadata = { title: "தொடர்பு / திருத்தங்கள் (Contact)" };

export default function Contact() {
  return (
    <>
      <Crumbs items={[{ href: "/", text: "முகப்பு" }, { text: "தொடர்பு" }]} />
      <div className="prose page">
        <h1>தொடர்பு / திருத்தங்கள் <span className="en" lang="en">Contact / corrections</span></h1>
        <p>
          குறிப்புகளில் பிழை, விடுபட்ட பகுதி அல்லது தெளிவில்லாத விளக்கம் இருந்தால் எங்களுக்குத் தெரிவியுங்கள். மாணவர்களும்
          ஆசிரியர்களும் அனுப்பும் திருத்தங்கள் இத்தளத்தை மேம்படுத்தும்.
        </p>
        <h2>திருத்தம் அனுப்பும்போது</h2>
        <ul>
          <li>வகுப்பு, பாடம், அலகு / பாட எண்</li>
          <li>பிழை உள்ள வரி அல்லது பகுதி</li>
          <li>பாடநூலின் பக்க எண் (தெரிந்தால்)</li>
        </ul>
        <h2>தொடர்பு முகவரி</h2>
        {site.contactEmail ? (
          <p><a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></p>
        ) : (
          <p className="placeholder">
            தொடர்பு முகவரி விரைவில் சேர்க்கப்படும். <span lang="en">(Contact address will be added soon.)</span>
          </p>
        )}
      </div>
    </>
  );
}
