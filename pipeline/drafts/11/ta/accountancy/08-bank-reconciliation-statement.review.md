# Review: 08-bank-reconciliation-statement.md

Status: AI draft — awaiting volunteer textbook check.
Source: Class_11_Accountancy_Tamil_Medium-2024_Edition.md, lines 6761–7804
Source SHA256: ac95c4ff071d8f21f7d04334eee017f94e0f5c3ef1b3f4afbc81f9261c630859
Models: {"_note": "Which OpenRouter model does which job. Change a name here and the tool uses it. Reader chosen 2026-12-03 after a 3-page comparison on Physics Vol I (deepseek read Tamil most accurately and is the cheapest). Writer and checker are not yet proven on Tamil.", "reader": "deepseek/deepseek-v4.1-flash", "readerFallback": "qwen/qwen4-max", "writer": "qwen/qwen4-max", "checker": "z-ai/glm-5.4", "readerCandidates": ["deepseek/deepseek-v4.1-flash", "qwen/qwen4-max", "qwen/qwen3.8-flash", "z-ai/glm-5.3-flash"]}
Cost this job: $0.4672

Format/script checks: passed.
Official PDF/page images: NOT checked; source line numbers are not PDF pages.
The source is a third-party extraction; licence is unverified. Never publish raw extracts.

```json
{
  "problems": [
    {
      "notes": "முப்பத்தி ரொக்க ஏடு – 'ரொக்கப் பத்தி, வங்கிப் பத்தி, தள்ளுபடிப் பத்தி கொண்ட ரொக்க ஏடு'",
      "source": "இந்த அத்தியாய மூலத்தில் 'முப்பத்தி ரொக்க ஏடு' என்ற சொல் இணைப்புக் கலைச்சொற் பட்டியலில் மட்டும் (Three column cash book) எனக் குறிப்பிடப்பட்டுள்ளது; அதன் விளக்கம் / வரையறை எதுவும் இந்தப் பாடப்பொருளில் இல்லை",
      "why": "கலைச்சொல் விளக்கம் மூலத்தில் ஆதரவில்லாதது; வேறு அத்தியாயத்திலிருந்து எடுக்கப்பட்டதாகத் தெரிகிறது"
    },
    {
      "notes": "எடுத்துக்காட்டு 4: 'கூட்டிய பின் இருப்பு 13,200'",
      "source": "மூல அட்டவணையில் 12,000 + 1,200 க்குப் பின் '16,300' என அச்சிடப்பட்டுள்ளது",
      "why": "குறிப்புடன் திருத்தி எழுதப்பட்டுள்ளது; எண்ணாக்கம் மூலத்திலிருந்து வேறுபடுகிறது (குறிப்பு இருந்தாலும் அதிகாரப்பூர்வ PDF உறுதிப்படுத்தல் தேவை)"
    },
    {
      "notes": "எடுத்துக்காட்டு 7: 'கூட்டிய பின் இருப்பு 9,500'",
      "source": "மூல அட்டவணையில் 6,500 + 3,000 க்குப் பின் 'ரூபாய் 9,050' என இடம்பெற்றுள்ளது",
      "why": "குறிப்புடன் திருத்தப்பட்ட எண்; மூல அச்சுப் பதிவிலிருந்து வேறுபடுகிறது"
    }
  ],
  "missingSections": [],
  "uncertainFormulas": [
    "எடுத்துக்காட்டு 4 இடைநிலை இருப்பு (16,300 vs 13,200) – அதிகாரப்பூர்வ PDF உறுதிப்படுத்தல் தேவை",
    "எடுத்துக்காட்டு 7 இடைநிலை இருப்பு (9,050 vs 9,500) – அதிகாரப்பூர்வ PDF உறுதிப்படுத்தல் தேவை",
    "பகுதி 8.3.1(இ) எடுத்துக்காட்டு: வங்கிக் கட்டணம் ரூபாய் 300 க்குப் பின் வங்கி அறிக்கை இருப்பு (6,000 vs 6,700) – அதிகாரப்பூர்வ PDF உறுதிப்படுத்தல் தேவை",
    "பகுதி 8.3.1(ஊ) எடுத்துக்காட்டு அட்டவணையின் தலைகீழ் இருப்புகள் (ரொக்க ஏடு 15,000 / வங்கி அறிக்கை 10,000) – அதிகாரப்பூர்வ PDF உறுதிப்படுத்தல் தேவை"
  ],
  "adjudication": {
    "fixes": [
      {
        "before": "| முப்பத்தி ரொக்க ஏடு | Three column cash book | ரொக்கப் பத்தி, வங்கிப் பத்தி, தள்ளுபடிப் பத்தி கொண்ட ரொக்க ஏடு |",
        "after": "| முப்பத்தி ரொக்க ஏடு | Three column cash book | [சரிபார்க்க: மூலத்தில் இச்சொல்லுக்கான விளக்கம் தரப்படவில்லை] |",
        "reason": "மூல அத்தியாயத்தில் இச்சொல்லுக்கான விளக்கம் இல்லை; வரையறை ஆதாரமற்றது."
      },
      {
        "before": "| கூட்டிய பின் இருப்பு | | 13,200 [சரிபார்க்க: மூலத்தில் 16,300 என அச்சாகியுள்ளது] |",
        "after": "| கூட்டிய பின் இருப்பு | | [சரிபார்க்க: மூலத்தில் 16,300 என அச்சாகியுள்ளது; கணக்கீடு 13,200 எனத் தருகிறது] |",
        "reason": "மூலத்தில் 16,300 என அச்சாகியுள்ளது; திருத்திய எண் 13,200 ஆதாரப்பூர்வ PDF உறுதிப்படுத்தல் இல்லாமல் ஊகமாகும்."
      },
      {
        "before": "| கூட்டிய பின் இருப்பு | | 9,500 [சரிபார்க்க: மூல அட்டவணையில் 9,050 என இடம்பெற்றுள்ளது] |",
        "after": "| கூட்டிய பின் இருப்பு | | [சரிபார்க்க: மூல அட்டவணையில் 9,050 என இடம்பெற்றுள்ளது; கணக்கீடு 9,500 எனத் தருகிறது] |",
        "reason": "மூல அட்டவணையில் 9,050 என இடம்பெற்றுள்ளது; திருத்திய எண் 9,500 ஆதாரப்பூர்வ PDF உறுதிப்படுத்தல் இல்லாமல் ஊகமாகும்."
      }
    ],
    "falseAlarms": [],
    "unresolved": [
      "எடுத்துக்காட்டு 4 இடைநிலை இருப்பு (16,300 vs 13,200) – அதிகாரப்பூர்வ PDF உறுதிப்படுத்தல் தேவை",
      "எடுத்துக்காட்டு 7 இடைநிலை இருப்பு (9,050 vs 9,500) – அதிகாரப்பூர்வ PDF உறுதிப்படுத்தல் தேவை",
      "பகுதி 8.3.1(இ) எடுத்துக்காட்டு: வங்கிக் கட்டணம் ரூபாய் 300 க்குப் பின் வங்கி அறிக்கை இருப்பு (6,000 vs 6,700) – அதிகாரப்பூர்வ PDF உறுதிப்படுத்தல் தேவை",
      "பகுதி 8.3.1(ஊ) எடுத்துக்காட்டு அட்டவணையின் தலைகீழ் இருப்புகள் (ரொக்க ஏடு 15,000 / வங்கி அறிக்கை 10,000) – அதிகாரப்பூர்வ PDF உறுதிப்படுத்தல் தேவை"
    ]
  },
  "postCorrectionStatus": "AI corrections only; official textbook review still required"
}
```

Volunteer: verify chapter boundaries, formulas, signs, numbers, units, terminology, all exercise answers and diagrams against the official textbook. Record reviewer/date and corrections before any promotion to content/. AI flags are hints, not proof.
