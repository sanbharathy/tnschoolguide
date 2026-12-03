# Review: 01-laws-of-motion.md

Status: AI draft — awaiting volunteer textbook check.
Source: Class_10_Science_Tamil_Medium-2024_Edition.md, lines 49–889
Source SHA256: 7c29105d63bc2ea5639cbafcdbfff6d417d14fcc57c3db8c71df51c5b1b4ba69
Models: {"_note": "Which OpenRouter model does which job. Change a name here and the tool uses it. Reader chosen 2026-12-03 after a 3-page comparison on Physics Vol I (deepseek read Tamil most accurately and is the cheapest). Writer and checker are not yet proven on Tamil.", "reader": "deepseek/deepseek-v4.1-flash", "readerFallback": "qwen/qwen4-max", "writer": "qwen/qwen4-max", "checker": "z-ai/glm-5.4", "readerCandidates": ["deepseek/deepseek-v4.1-flash", "qwen/qwen4-max", "qwen/qwen3.8-flash", "z-ai/glm-5.3-flash"]}
Cost this job: $0.2728

Format/script checks: passed.
Official PDF/page images: NOT checked; source line numbers are not PDF pages.
The source is a third-party extraction; licence is unverified. Never publish raw extracts.

```json
{
  "problems": [
    {
      "notes": "எடையின்மை (Weightlessness)",
      "source": "இது \"எடையில்லாநிலை\" (Weightlessness) என அழைக்கப்படுகிறது",
      "why": "நூலின் சொல் 'எடையில்லாநிலை'; குறிப்புகளில் 'எடையின்மை' என மாற்றப்பட்டுள்ளது — பொருள் சரியே, ஆனால் சொல்லாட்சி வேறுபடுகிறது"
    },
    {
      "notes": "சுழல் அச்சு ... (எ.கா. கதவின் கீல்)",
      "source": "கதவில் உள்ள நிலையான இணைப்பு அச்சு, 'சுழல் அச்சு' என்றழைக்கப்படும்",
      "why": "'கீல்' என்ற சொல் நூலின் தீர்வு எடுத்துக்காட்டு 2-இல் மட்டுமே வருகிறது; வரையறைப் பகுதியில் 'இணைப்பு அச்சு (Hinges)' என உள்ளது — சிறிய கலவை, பொருள் தவறில்லை"
    }
  ],
  "missingSections": [],
  "uncertainFormulas": [
    "சமன்பாடு 1.11 (F = GMm/R²) உரையில் விடுபட்டுள்ளது — அதிகாரப்பூர்வ PDF தேவை",
    "சமன்பாடு 1.13 (g = GM/R²) உரையில் முழுமையாக இல்லை; 1.14 எண் ஒதுக்கீடு உறுதி செய்யப்பட வேண்டும்",
    "அட்டவணை 1.1 முதல் வரியின் தொகுபயன் சமன்பாடு உரையில் விடுபட்டுள்ளது",
    "எடுத்துக்காட்டு 3-இல் 'g′ = GMm/(R′+h)²' என நிறை m உடன் உள்ளது — அலகுப் பொருத்தம் PDF-இல் சரிபார்க்கவும்",
    "நிலவின் g = 1.625 'மீட்டர்வினாடி அடுக்கு 2' — s⁻² என உறுதி செய்யப்பட வேண்டும்",
    "1 டைன் வரையறையில் '1 சென்டிமீட்டர் அடுக்கு மைனஸ் 2' — வினாடி கூறு விடுபட்டுள்ளது"
  ],
  "adjudication": {
    "fixes": [],
    "falseAlarms": [
      "எடையின்மை vs எடையில்லாநிலை: source uses எடையில்லாநிலை, draft uses எடையின்மை; meaning is the same, so this is harmless terminology paraphrase, not a factual contradiction.",
      "சுழல் அச்சு example கீல்: source mentions hinges/கீல் in the door context and in a model problem, so the glossary example is supported and not a contradiction."
    ],
    "unresolved": [
      "Equation 1.11 (F = GMm/R²) is missing in the source; draft already has a [சரிபார்க்க] marker — needs official PDF.",
      "Equation 1.13 (g = GM/R²) and equation 1.14 numbering are uncertain in the source; draft already has a [சரிபார்க்க] marker — needs official PDF.",
      "Table 1.1 first-row resultant-force equation is missing in the source; draft already has a [சரிபார்க்க] marker — needs official PDF.",
      "Example 3 g′ = GMm/(R′+h)² mass m/unit consistency is uncertain in the source; draft already has a [சரிபார்க்க] marker — needs official PDF.",
      "Moon g = 1.625 m s⁻² exponent/unit is uncertain in the source; draft already has a [சரிபார்க்க] marker — needs official PDF.",
      "1 dyne definition missing the 'per second' component in the source; draft already has a [சரிபார்க்க] marker — needs official PDF."
    ]
  },
  "postCorrectionStatus": "AI corrections only; official textbook review still required"
}
```

Volunteer: verify chapter boundaries, formulas, signs, numbers, units, terminology, all exercise answers and diagrams against the official textbook. Record reviewer/date and corrections before any promotion to content/. AI flags are hints, not proof.
