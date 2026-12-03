# Review: 08-periodic-classification-of-elements.md

Status: AI draft — awaiting volunteer textbook check.
Source: Class_10_Science_Tamil_Medium-2024_Edition.md, lines 5565–6492
Source SHA256: 7c29105d63bc2ea5639cbafcdbfff6d417d14fcc57c3db8c71df51c5b1b4ba69
Models: {"_note": "Which OpenRouter model does which job. Change a name here and the tool uses it. Reader chosen 2026-12-03 after a 3-page comparison on Physics Vol I (deepseek read Tamil most accurately and is the cheapest). Writer and checker are not yet proven on Tamil.", "reader": "deepseek/deepseek-v4.1-flash", "readerFallback": "qwen/qwen4-max", "writer": "qwen/qwen4-max", "checker": "z-ai/glm-5.4", "readerCandidates": ["deepseek/deepseek-v4.1-flash", "qwen/qwen4-max", "qwen/qwen3.8-flash", "z-ai/glm-5.3-flash"]}
Cost this job: $0.4658

Format/script checks: passed.
Official PDF/page images: NOT checked; source line numbers are not PDF pages.
The source is a third-party extraction; licence is unverified. Never publish raw extracts.

```json
{
  "problems": [
    {
      "notes": "எடுத்துக்காட்டு 5 — வறுத்த தாது 24 kg எனில் கல்கரி 12 kg, சுண்ணாம்புக்கல் 3 kg",
      "source": "மூலத்தில் 8:4:1 விகிதம் மட்டுமே தரப்பட்டுள்ளது; 24 kg என்ற எடுத்துக்காட்டோ அதன் விடையோ இல்லை",
      "why": "குறிப்புகளில் உருவாக்கப்பட்ட புதிய எண் எடுத்துக்காட்டு; மூலத்தில் ஆதரவு இல்லை (விகிதம் மட்டுமே மூலத்தில் உள்ளது)"
    },
    {
      "notes": "ஏழாம் தொடர் ... மிக நீண்ட தொடர்",
      "source": "ஆறாம் தொடர் மட்டுமே 'மிக நீண்ட தொடராகும்' எனக் கூறப்பட்டுள்ளது; ஏழாம் தொடர் 'ஆறாம் தொடரைப் போல 32 தனிமங்கள்' என்றே விவரிக்கப்படுகிறது",
      "why": "மூலம் வழங்காத வகைப்பாட்டுப் பெயர் ஏழாம் தொடருக்குச் சேர்க்கப்பட்டது"
    }
  ],
  "missingSections": [],
  "uncertainFormulas": [
    "வெப்பநிலைகள் மூலத்தில் தெளிவற்ற எழுத்துருவில் உள்ளன: '1500C' (பேயர் முறை), '10000C' (அலுமினா உலர்த்தல்), '9000C–9500C' (ஹால் முறை), '6600C' (அலுமினிய உருகுநிலை), '8000C' (காற்றுடன் வினை), '13560C' (தாமிர உருகுநிலை), '15000C' (எரிநிலை மண்டலம்) — அதிகாரப்பூர்வ PDF தேவை",
    "பாக்சைட் வாய்ப்பாடு: மூல அட்டவணையில் 'Al2O2.H2O' எனவும் பின்னர் 'Al2O3.2H2O' எனவும் இரு விதமாக உள்ளது — அதிகாரப்பூர்வ PDF தேவை",
    "தாமிர/இரும்பு சமன்பாடுகளில் வினை அம்புக்குறிகள் மூல உரையில் விடுபட்டுள்ளன (எ.கா. 2 Cu2O + Cu2S → 6 Cu + SO2) — அதிகாரப்பூர்வ PDF தேவை"
  ],
  "adjudication": {
    "fixes": [
      {
        "before": "### எடுத்துக்காட்டு 5 — ஊது உலை விகிதம்\n\nவறுத்த தாது : கல்கரி : சுண்ணாம்புக்கல் = 8 : 4 : 1. வறுத்த தாது 24 kg எனில் மற்றவை எவ்வளவு?\nஒரு பங்கு = 24 ÷ 8 = 3 kg → கல்கரி = 4 × 3 = 12 kg; சுண்ணாம்புக்கல் = 1 × 3 = 3 kg.\n**விடை: கல்கரி 12 kg, சுண்ணாம்புக்கல் 3 kg**",
        "after": "### எடுத்துக்காட்டு 5 — ஊது உலை விகிதம்\n\n[சரிபார்க்க: மூலத்தில் 8:4:1 விகிதம் மட்டுமே உள்ளது; 24 kg எடுத்துக்காட்டு அல்லது விடை இல்லை]",
        "reason": "மூலத்தில் ஊது உலைக்கு 8:4:1 என்ற விகிதம் மட்டுமே உள்ளது; 24 kg எடுத்துக்காட்டும் அதன் விடையும் மூலத்தில் இல்லை."
      },
      {
        "before": "| 7 | 87 – 118 | 32 தனிமங்கள் | மிக நீண்ட தொடர் |",
        "after": "| 7 | 87 – 118 | 32 தனிமங்கள் | ஆறாம் தொடரைப் போல 32 தனிமங்கள் |",
        "reason": "மூலம் ஆறாம் தொடரை மட்டுமே 'மிக நீண்ட தொடர்' எனக் கூறுகிறது; ஏழாம் தொடரை 'ஆறாம் தொடரைப் போல, இதுவும் 32 தனிமங்கள் கொண்டது' என விவரிக்கிறது."
      }
    ],
    "falseAlarms": [],
    "unresolved": [
      "வெப்பநிலைகள் மூலத்தில் தெளிவற்ற எழுத்துருவில் உள்ளன: '1500C' (பேயர் முறை), '10000C' (அலுமினா உலர்த்தல்), '9000C–9500C' (ஹால் முறை), '6600C' (அலுமினிய உருகுநிலை), '8000C' (காற்றுடன் வினை), '13560C' (தாமிர உருகுநிலை), '15000C' (எரிநிலை மண்டலம்) — அதிகாரப்பூர்வ PDF தேவை",
      "பாக்சைட் வாய்ப்பாடு: மூல அட்டவணையில் 'Al2O2.H2O' எனவும் பின்னர் 'Al2O3.2H2O' எனவும் இரு விதமாக உள்ளது — அதிகாரப்பூர்வ PDF தேவை",
      "தாமிர/இரும்பு சமன்பாடுகளில் வினை அம்புக்குறிகள் மூல உரையில் விடுபட்டுள்ளன (எ.கா. 2 Cu2O + Cu2S → 6 Cu + SO2) — அதிகாரப்பூர்வ PDF தேவை"
    ]
  },
  "postCorrectionStatus": "AI corrections only; official textbook review still required"
}
```

Volunteer: verify chapter boundaries, formulas, signs, numbers, units, terminology, all exercise answers and diagrams against the official textbook. Record reviewer/date and corrections before any promotion to content/. AI flags are hints, not proof.
