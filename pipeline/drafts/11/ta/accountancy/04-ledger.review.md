# Review: 04-ledger.md

Status: AI draft — awaiting volunteer textbook check.
Source: Class_11_Accountancy_Tamil_Medium-2024_Edition.md, lines 2768–3614
Source SHA256: ac95c4ff071d8f21f7d04334eee017f94e0f5c3ef1b3f4afbc81f9261c630859
Models: {"_note": "Which OpenRouter model does which job. Change a name here and the tool uses it. Reader chosen 2026-12-03 after a 3-page comparison on Physics Vol I (deepseek read Tamil most accurately and is the cheapest). Writer and checker are not yet proven on Tamil.", "reader": "deepseek/deepseek-v4.1-flash", "readerFallback": "qwen/qwen4-max", "writer": "qwen/qwen4-max", "checker": "z-ai/glm-5.4", "readerCandidates": ["deepseek/deepseek-v4.1-flash", "qwen/qwen4-max", "qwen/qwen3.8-flash", "z-ai/glm-5.3-flash"]}
Cost this job: $0.2837

Format/script checks: passed.
Official PDF/page images: NOT checked; source line numbers are not PDF pages.
The source is a third-party extraction; licence is unverified. Never publish raw extracts.

```json
{
  "problems": [
    {
      "notes": "ரொக்க வரவுகள் பற்றுப் பக்கத்திலும், ரொக்கச் செலுத்துதல்கள் வரவுப் பக்கத்திலும் எதிர்க் கணக்கின் பெயருடன் பதியப்படும்",
      "source": "நேரடி எடுத்தெழுதுதல் பகுதியில் இச்சொல்லடுக்கு விதி வெளிப்படையாகக் கூறப்படவில்லை; எடுத்துக்காட்டு 5, 6 அட்டவணைகளில் மட்டும் காணப்படுகிறது",
      "why": "குறிப்புரை விதியாக மாற்றப்பட்டுள்ளது; மூல உரையில் நேரடியாக தரப்படவில்லை (எடுத்துக்காட்டுகளுடன் மட்டும் ஒத்துப்போகிறது)"
    },
    {
      "notes": "ரொக்கக் கணக்கு இருப்பு ரூ 39,900 பற்று (50,000 − 6,000 − 4,000 − 100)",
      "source": "மூல ரொக்கக் கணக்கு அட்டவணையில் காப்பீட்டு முனைமம் வரவு 1000 எனக் காட்டப்பட்டுள்ளது (நடவடிக்கையில் ₹100)",
      "why": "குறிப்பேட்டு நடவடிக்கையை அடிப்படையாகக் கொண்டு விடை தரப்பட்டுள்ளது; மூல அட்டவணையின் எண்ணுடன் (39,000) வேறுபடுகிறது — குறிப்புரையில் குறிப்பிட்டுள்ளபடி அதிகாரப்பூர்வ PDF உறுதிப்படுத்தல் தேவை"
    }
  ],
  "missingSections": [],
  "uncertainFormulas": [
    "எடுத்துக்காட்டு 1 — காப்பீட்டு முனைமம் ₹100 (நடவடிக்கை) vs 1000 (ரொக்கக் கணக்கு அட்டவணை); இருப்பு 39,900 அல்லது 39,000 — needs official PDF",
    "எடுத்துக்காட்டு 4 — விற்பனைக் கணக்கு பற்றுப் பக்க மொத்தம் அட்டவணையில் 15,000 / 35,000 என இரு வரிசைகளில் உள்ளது; மேலும் பெயரளவுக் கணக்குகளின் இருப்புகள் பிப்ரவரி 1 கொண்டுசெல்லப்பட்டதாகக் காட்டப்பட்டுள்ளது (மாணவர் குறிப்புடன் முரண்) — needs official PDF",
    "பகுதி எண்கள்: 'பேரேட்டுக் கணக்கின் படிவம்' (4.3?) மற்றும் 'பேரேட்டில் நேரடியாக எடுத்து எழுதுதல்' (4.5.2 என இரு பகுதிகள்) — needs official PDF"
  ],
  "adjudication": {
    "fixes": [
      {
        "before": "ரொக்கக் கணக்கு இருப்பு ரூ 39,900 பற்று (50,000 − 6,000 − 4,000 − 100) [சரிபார்க்க: அட்டவணையில் 1000 எனில் இருப்பு ரூ 39,000]",
        "after": "[சரிபார்க்க: ரொக்கக் கணக்கு இருப்பு — நடவடிக்கையில் ₹100, மூல அட்டவணையில் 1000; அதிகாரப்பூர்வ PDF உறுதிப்படுத்தல் தேவை]",
        "reason": "மூலத்தில் காப்பீட்டு முனைமம் ₹100 (நடவடிக்கை) மற்றும் 1000 (ரொக்கக் கணக்கு அட்டவணை) என முரண்படுகிறது; எனவே 39,900 என உறுதியாகக் கூற முடியாது."
      }
    ],
    "falseAlarms": [
      "ரொக்க வரவுகள் பற்றுப் பக்கத்திலும், ரொக்கச் செலுத்துதல்கள் வரவுப் பக்கத்திலும் எதிர்க் கணக்கின் பெயருடன் பதியப்படும் என்பது மூலத்தின் எடுத்துக்காட்டு 5, 6 அட்டவணைகளால் ஆதரிக்கப்படுகிறது; இது முரண்பாடு அல்ல."
    ],
    "unresolved": [
      "எடுத்துக்காட்டு 4 — விற்பனைக் கணக்கு பற்றுப் பக்க மொத்தம் அட்டவணையில் 15,000 / 35,000 என இரு வரிசைகளில் உள்ளது; மேலும் பெயரளவுக் கணக்குகளின் இருப்புகள் பிப்ரவரி 1 கொண்டுசெல்லப்பட்டதாகக் காட்டப்பட்டுள்ளது (மாணவர் குறிப்புடன் முரண்) — அதிகாரப்பூர்வ PDF தேவை.",
      "பகுதி எண்கள்: 'பேரேட்டுக் கணக்கின் படிவம்' (4.3?) மற்றும் 'பேரேட்டில் நேரடியாக எடுத்து எழுதுதல்' (4.5.2 என இரு பகுதிகள்) — அதிகாரப்பூர்வ PDF தேவை."
    ]
  },
  "postCorrectionStatus": "AI corrections only; official textbook review still required"
}
```

Volunteer: verify chapter boundaries, formulas, signs, numbers, units, terminology, all exercise answers and diagrams against the official textbook. Record reviewer/date and corrections before any promotion to content/. AI flags are hints, not proof.
