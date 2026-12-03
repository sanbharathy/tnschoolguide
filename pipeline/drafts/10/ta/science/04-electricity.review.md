# Review: 04-electricity.md

Status: AI draft — awaiting volunteer textbook check.
Source: Class_10_Science_Tamil_Medium-2024_Edition.md, lines 2265–3124
Source SHA256: 7c29105d63bc2ea5639cbafcdbfff6d417d14fcc57c3db8c71df51c5b1b4ba69
Models: {"_note": "Which OpenRouter model does which job. Change a name here and the tool uses it. Reader chosen 2026-12-03 after a 3-page comparison on Physics Vol I (deepseek read Tamil most accurately and is the cheapest). Writer and checker are not yet proven on Tamil.", "reader": "deepseek/deepseek-v4.1-flash", "readerFallback": "qwen/qwen4-max", "writer": "qwen/qwen4-max", "checker": "z-ai/glm-5.4", "readerCandidates": ["deepseek/deepseek-v4.1-flash", "qwen/qwen4-max", "qwen/qwen3.8-flash", "z-ai/glm-5.3-flash"]}
Cost this job: $0.4305

Format/script checks: passed.
Official PDF/page images: NOT checked; source line numbers are not PDF pages.
The source is a third-party extraction; licence is unverified. Never publish raw extracts.

```json
{
  "problems": [
    {
      "notes": "மாறுதிசை மின்னோட்டம் | Alternating current | திசை மாறிப் பாயும் மின்னோட்டம்",
      "source": "மூலம் மாறுதிசை மின்னோட்டத்தை வீட்டு விநியோகமாக மட்டும் குறிப்பிடுகிறது; 'திசை மாறிப் பாயும்' என்ற வரையறை எங்கும் தரப்படவில்லை",
      "why": "கலைச்சொல் விளக்கம் மூலத்தில் ஆதரவில்லாத கூடுதல் வரையறை"
    },
    {
      "notes": "மின்சுற்று உடைப்பி ... சுற்றிலும் கம்பிச்சுருள்",
      "source": "இந்த சாவியைச்சுற்றி சிறிய கம்பிச்சுருள் சுற்றியிருக்கும்",
      "why": "சற்று தெளிவற்ற பதிவு; சாவியைச் சுற்றி கம்பிச்சுருள் இருப்பதே சரி"
    },
    {
      "notes": "அட்டவணை 4.2 – தாமிரம் 1.62 × 10⁻¹¹, நிக்கல் 6.84 × 10⁻¹¹, குரோமியம் 12.9 × 10⁻¹¹",
      "source": "மூல உரையிலும் 'பத்தின் அடுக்கு மைனஸ் 11' எனவே உள்ளது",
      "why": "மூலத்துடன் ஒத்துப்போகிறது; ஆனால் அடுக்கு மதிப்பு நியமத்திற்கு மாறாக (தாமிரம் ~10⁻⁸) உள்ளதால் அதிகாரப்பூர்வ PDF-இல் உறுதிப்படுத்த வேண்டும்"
    }
  ],
  "missingSections": [],
  "uncertainFormulas": [
    "அட்டவணை 4.2 மின்தடை எண் அடுக்கு மதிப்புகள் (10⁻¹¹ vs 10⁻⁸) — அதிகாரப்பூர்வ PDF தேவை",
    "சமன்பாடு 4.12-இல் 'RS = R1 + R2 + R' என்ற முழுமையற்ற உறுப்பு — அதிகாரப்பூர்வ PDF தேவை",
    "சமன்பாடு 4.18-க்குப் பின் 'Rp = nன் கீழ் R' என்ற தலைகீழு வடிவம் (R/n) — அதிகாரப்பூர்வ PDF தேவை",
    "படம் 4.3/4.2 மற்றும் படம் 4.1.1/4.11 பட எண் முரண்பாடுகள் — அதிகாரப்பூர்வ PDF தேவை"
  ],
  "adjudication": {
    "fixes": [
      {
        "before": "| மாறுதிசை மின்னோட்டம் | Alternating current | திசை மாறிப் பாயும் மின்னோட்டம்; வீட்டு விநியோகம் 220 V |",
        "after": "| மாறுதிசை மின்னோட்டம் | Alternating current | [சரிபார்க்க: மாறுதிசை மின்னோட்டத்தின் வரையறை மூலத்தில் தரப்படவில்லை]; வீட்டு விநியோகம் 220 V |",
        "reason": "மூலம் மாறுதிசை மின்னோட்டத்தை வீட்டு விநியோகமாக மட்டும் குறிப்பிடுகிறது; 'திசை மாறிப் பாயும்' என்ற வரையறை மூலத்தில் இல்லை."
      }
    ],
    "falseAlarms": [
      "MCB பற்றிய 'சுற்றிலும் கம்பிச்சுருள்' என்பது சாவியைச் சுற்றி என்பதைக் குறிக்கும் சற்று தெளிவற்ற பதிவே; மூலத்துடன் நேரடி முரண்பாடு இல்லை."
    ],
    "unresolved": [
      "அட்டவணை 4.2 மின்தடை எண் அடுக்கு மதிப்புகள் (10⁻¹¹ vs 10⁻⁸) — அதிகாரப்பூர்வ PDF தேவை",
      "சமன்பாடு 4.12-இல் 'RS = R1 + R2 + R' என்ற முழுமையற்ற உறுப்பு — அதிகாரப்பூர்வ PDF தேவை",
      "சமன்பாடு 4.18-க்குப் பின் 'Rp = nன் கீழ் R' என்ற தலைகீழ் வடிவம் (R/n) — அதிகாரப்பூர்வ PDF தேவை",
      "படம் 4.3/4.2 மற்றும் படம் 4.1.1/4.11 பட எண் முரண்பாடுகள் — அதிகாரப்பூர்வ PDF தேவை"
    ]
  },
  "postCorrectionStatus": "AI corrections only; official textbook review still required"
}
```

Volunteer: verify chapter boundaries, formulas, signs, numbers, units, terminology, all exercise answers and diagrams against the official textbook. Record reviewer/date and corrections before any promotion to content/. AI flags are hints, not proof.
