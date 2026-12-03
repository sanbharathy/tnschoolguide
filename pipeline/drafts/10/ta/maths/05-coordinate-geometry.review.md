# Review: 05-coordinate-geometry.md

Status: AI draft — awaiting volunteer textbook check.
Source: Class_10_Mathematics_Tamil_Medium-2025_Edition.md, lines 8383–9971
Source SHA256: ff2a476e33622f9c174c50e2f9517dc65dd7a6367a5f695c64c09d5a04057f3a
Models: {"_note": "Which OpenRouter model does which job. Change a name here and the tool uses it. Reader chosen 2026-12-03 after a 3-page comparison on Physics Vol I (deepseek read Tamil most accurately and is the cheapest). Writer and checker are not yet proven on Tamil.", "reader": "deepseek/deepseek-v4.1-flash", "readerFallback": "qwen/qwen4-max", "writer": "qwen/qwen4-max", "checker": "z-ai/glm-5.4", "readerCandidates": ["deepseek/deepseek-v4.1-flash", "qwen/qwen4-max", "qwen/qwen3.8-flash", "z-ai/glm-5.3-flash"]}
Cost this job: $0.3429

Format/script checks: passed.
Official PDF/page images: NOT checked; source line numbers are not PDF pages.
The source is a third-party extraction; licence is unverified. Never publish raw extracts.

```json
{
  "problems": [
    {
      "notes": "எடுத்துக்காட்டு 5.9 (i) ... m = 1/3",
      "source": "தீர்வில் (i)-ன் சாய்வுக் கணக்கு உரையில் விடுபட்டுள்ளது (புள்ளிகள் (-6,1), (-3,2) மட்டுமே தரப்பட்டுள்ளன)",
      "why": "விடை குறிப்புகளில் தரப்பட்டுள்ளது; மூலத்தின் தீர்வுப் பகுதி காலியாக உள்ளதால் இது குறிப்புகளின் சொந்த கணக்கீடு (சரியானது எனினும் மூல ஆதரவு இல்லை)"
    },
    {
      "notes": "குறுக்குச் சாலையின் சமன்பாடு 4x − 3y + 18 = 0",
      "source": "எடுத்துக்காட்டு 5.29 தீர்வில் இறுதிச் சமன்பாடு உரையில் விடுபட்டுள்ளது",
      "why": "சமன்பாடு குறிப்புகளால் வழிநிறுவப்பட்டது; மூலத்தில் நேரடியாக இல்லை (கணித ரீதியாக மூலத் தரவுகளுடன் ஒத்துப்போகிறது)"
    },
    {
      "notes": "எடுத்துக்காட்டு 5.28 ... விடை: x/3 + y/4 = 1",
      "source": "மூலத்தில் a = 3, b = 4 என மட்டுமே தரப்பட்டுள்ளது; இறுதி வெட்டுத்துண்டு வடிவச் சமன்பாடு விடுபட்டுள்ளது",
      "why": "இறுதிச் சமன்பாடு குறிப்புகளின் சொந்தச் சேர்க்கை"
    }
  ],
  "missingSections": [],
  "uncertainFormulas": [
    "இரு புள்ளிகளுக்கு இடைப்பட்ட தொலைவு d",
    "நடுப்புள்ளி M",
    "உட்புற/வெளிப்புறப் பிரிவுச்சூத்திரப் புள்ளி",
    "நடுக்கோட்டு மையம் G",
    "முக்கோணப் பரப்புக் கோவை (½|x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)|)",
    "நாற்கரப் பரப்புக் கோவை",
    "ஒரு கோடமை நிபந்தனையின் இரண்டாவது மாற்றுக் கோவை",
    "சாய்வு m = (y₂−y₁)/(x₂−x₁)",
    "புள்ளி–சாய்வு வடிவம் y−y₁ = m(x−x₁)",
    "இரு புள்ளி வடிவம்",
    "வெட்டுத்துண்டு வடிவம் x/a + y/b = 1",
    "ax+by+c=0-ன் சாய்வு −a/b மற்றும் y-வெட்டுத்துண்டு −c/b",
    "செல்சியஸ்–பாரன்ஹீட் மாற்றச் சூத்திரம் (எ.கா. 5.20 குறிப்பு)",
    "எடுத்துக்காட்டு 5.19, 5.21, 5.23, 5.26, 5.27, 5.30–5.33, 5.35, 5.36-இல் விடுபட்ட சமன்பாடுகள்/பின்னங்கள்"
  ],
  "adjudication": {
    "fixes": [],
    "falseAlarms": [
      "எடுத்துக்காட்டு 5.9 (i): மூலத்தில் (-6,1), (-3,2) என்ற புள்ளிகள் தரப்பட்டுள்ளன; சாய்வு வரையறை m = tan θ மற்றும் இரு புள்ளிகள் வழியான சாய்வு கருத்து மூலத்தில் உள்ளது. எனவே m = 1/3 என்பது மூலத் தரவுகளிலிருந்து நேரடியாகக் கணக்கிடப்படும் விடை; இது ஆதாரமற்ற கூற்று அல்ல.",
      "எடுத்துக்காட்டு 5.29: மூலத்தில் M(7,7), A(3,10), MA-க்குச் செங்குத்தான குறுக்குச் சாலை என்ற தரவுகள் உள்ளன. MA-யின் சாய்வு −3/4 என்பதிலிருந்து குறுக்குச் சாலையின் சாய்வு 4/3; A(3,10) வழிச் செல்லும் கோட்டின் சமன்பாடு 4x − 3y + 18 = 0 என்பது மூலத் தரவுகளிலிருந்து பெறப்படும். எனவே இது ஆதாரமற்ற கூற்று அல்ல.",
      "எடுத்துக்காட்டு 5.28: மூலத்தில் a = 3, b = 4 என வெட்டுத்துண்டுகள் கணக்கிடப்பட்டுள்ளன; வெட்டுத்துண்டு வடிவம் x/a + y/b = 1 மூலத்தின் 5.5.7 பகுதியில் உள்ளது. எனவே x/3 + y/4 = 1 என்பது மூலத்திலிருந்து நேரடியாகப் பெறப்படும் விடை; இது ஆதாரமற்ற கூற்று அல்ல."
    ],
    "unresolved": []
  },
  "postCorrectionStatus": "AI corrections only; official textbook review still required"
}
```

Volunteer: verify chapter boundaries, formulas, signs, numbers, units, terminology, all exercise answers and diagrams against the official textbook. Record reviewer/date and corrections before any promotion to content/. AI flags are hints, not proof.
