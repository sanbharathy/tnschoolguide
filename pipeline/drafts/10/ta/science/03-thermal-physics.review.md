# Review: 03-thermal-physics.md

Status: AI draft — awaiting volunteer textbook check.
Source: Class_10_Science_Tamil_Medium-2024_Edition.md, lines 1759–2264
Source SHA256: 7c29105d63bc2ea5639cbafcdbfff6d417d14fcc57c3db8c71df51c5b1b4ba69
Models: {"_note": "Which OpenRouter model does which job. Change a name here and the tool uses it. Reader chosen 2026-12-03 after a 3-page comparison on Physics Vol I (deepseek read Tamil most accurately and is the cheapest). Writer and checker are not yet proven on Tamil.", "reader": "deepseek/deepseek-v4.1-flash", "readerFallback": "qwen/qwen4-max", "writer": "qwen/qwen4-max", "checker": "z-ai/glm-5.4", "readerCandidates": ["deepseek/deepseek-v4.1-flash", "qwen/qwen4-max", "qwen/qwen3.8-flash", "z-ai/glm-5.3-flash"]}
Cost this job: $0.2165

Format/script checks: passed.
Official PDF/page images: NOT checked; source line numbers are not PDF pages.
The source is a third-party extraction; licence is unverified. Never publish raw extracts.

```json
{
  "problems": [
    {
      "notes": "எடுத்துக்காட்டு 3 – செல்சியஸிலிருந்து கெல்வின் மாற்றம் ... 27 °C ... விடை: 300 K",
      "source": "பாடத்தில் இத்தகைய எடுத்துக்காட்டு இல்லை; இரண்டு தீர்க்கப்பட்ட எடுத்துக்காட்டுகள் மட்டுமே (திரவ விரிவு, பாயில் விதி) உள்ளன",
      "why": "பாடப்பகுதியில் இல்லாத புதிய எடுத்துக்காட்டு சேர்க்கப்பட்டுள்ளது; விடை பாடநூலால் ஆதரிக்கப்படவில்லை"
    },
    {
      "notes": "எடுத்துக்காட்டு 4 ... α_V = 0.05 / (0.25 × 50) = 0.004 K⁻¹ ... விடை: α_V = 4 × 10⁻³ K⁻¹",
      "source": "பயிற்சி 7.2-ல் இத்தரவுகள் வினாவாக மட்டுமே உள்ளன; பாடநூலில் விடை தரப்படவில்லை",
      "why": "பயிற்சி வினாவின் தரவுகளைத் தீர்க்கப்பட்ட எடுத்துக்காட்டாக மாற்றி, பாடநூலில் இல்லாத விடையை உறுதியாகத் தருகிறது"
    },
    {
      "notes": "இறுதி வடிவம் (பாடத்தில் தரப்பட்டது): P × V = R × T",
      "source": "பாடத்தில் 'P பெருக்கல் V சமக்கோடு R பெருக்கல் T' என உள்ளது; முந்தைய படியில் PV = μ N_A k_B T என்பதால் μ காரணி தேவைப்படலாம்",
      "why": "சமன்பாட்டில் μ விடுபட்டிருப்பது பாடநூல் அசல் பக்கத்துடன் உறுதிப்படுத்தப்பட வேண்டும்; குறிப்பு இருந்தாலும் இறுதி வடிவம் தெளிவற்றது"
    },
    {
      "notes": "K = (F + 460) × 5/9",
      "source": "'K சமக்கோடு (F கூட்டல் 460) பெருக்கல் 5ன் கீழ் 9' என உரையில் உள்ளது",
      "why": "இது இயற்பியல் ரீதியாகச் சரியான நிலையான மாற்று அல்ல; அசல் பக்கப் படத்தில் சரியாக அச்சிடப்பட்டுள்ளதா என உறுதிப்படுத்த வேண்டும்"
    }
  ],
  "missingSections": [],
  "uncertainFormulas": [
    "ஃபாரன்ஹீட்–கெல்வின் மாற்றுச் சமன்பாடு (F+460)×5/9 — அசல் PDF பக்கத்தில் சரிபார்க்கவும்",
    "நல்லியல்பு வாயுச் சமன்பாட்டின் இறுதி வடிவம் PV = RT அல்லது PV = μRT — அசல் PDF-ல் சரிபார்க்கவும்",
    "0 K = −273 °C (273 / 273.15 / 273.16) — அசல் PDF-ல் சரிபார்க்கவும்"
  ],
  "adjudication": {
    "fixes": [
      {
        "before": "### எடுத்துக்காட்டு 3 – செல்சியஸிலிருந்து கெல்வின் மாற்றம் (முறை விளக்கம்)\n\nபாடத்தில் தரப்பட்ட தொடர்பு K = C + 273 ஐப் பயன்படுத்தி 27 °C-ஐ கெல்வினில் எழுதுக.\n\n- K = 27 + 273 = 300 K\n\n**விடை: 300 K** [சரிபார்க்க: பாடத்தில் 273 என உள்ளது; 273.15 பயன்பாடு அசல் பக்கத்துடன் ஒப்பிடவும்]",
        "after": "[சரிபார்க்க: இத்தகைய தீர்க்கப்பட்ட எடுத்துக்காட்டு பாடநூலில் இல்லை; 27 °C மாற்றம் பாடநூலில் தரப்படவில்லை]",
        "reason": "SOURCE-ல் 27 °C-ஐ கெல்வினாக மாற்றும் தீர்க்கப்பட்ட எடுத்துக்காட்டு இல்லை; DRAFT இல்லாத எடுத்துக்காட்டைச் சேர்த்துள்ளது."
      },
      {
        "before": "### எடுத்துக்காட்டு 4 – பரும வெப்ப விரிவு குணகம் காணும் முறை\n\nΔV / V₀ = α_V × ΔT என்ற தொடர்பிலிருந்து α_V = ΔV / (V₀ × ΔT).\nகொடுக்கப்பட்ட மதிப்புகள்: V₀ = 0.25 m³, இறுதி பருமன் = 0.3 m³, ΔT = 50 K (பயிற்சி கணக்கு 7.2-ன் தரவுகள்).\n\n- ΔV = 0.3 − 0.25 = 0.05 m³\n- α_V = 0.05 / (0.25 × 50) = 0.004 K⁻¹\n\n**விடை: α_V = 4 × 10⁻³ K⁻¹** [சரிபார்க்க: இத்தரவுகள் பயிற்சிப் பிரிவிலிருந்து எடுக்கப்பட்டவை; அசல் பக்கத்தில் அலகுகள்/மதிப்புகள் சரிபார்க்கவும். பாடநூல் விடைக்குறிப்பு இல்லை]",
        "after": "[சரிபார்க்க: இத்தகைய தீர்க்கப்பட்ட எடுத்துக்காட்டு பாடநூலில் இல்லை; பயிற்சி 7.2-ன் விடை தரப்படவில்லை]",
        "reason": "SOURCE-ல் பயிற்சி 7.2 வினாவாக மட்டுமே உள்ளது; அதற்கான விடை/தீர்க்கப்பட்ட எடுத்துக்காட்டு தரப்படவில்லை."
      }
    ],
    "falseAlarms": [
      "நல்லியல்பு வாயுச் சமன்பாட்டின் இறுதி வடிவம் PV = RT: SOURCE-ல் 'P பெருக்கல் V சமக்கோடு R பெருக்கல் T' என வெளிப்படையாக உள்ளது; DRAFT அதை ஒத்துள்ளது. μ குறித்த [சரிபார்க்க] குறிப்பு மட்டுமே.",
      "K = (F + 460) × 5/9: SOURCE-ல் 'K சமக்கோடு (F கூட்டல் 460) பெருக்கல் 5ன் கீழ் 9' என உள்ளது; DRAFT அதை ஒத்துள்ளது.",
      "0 K = −273 °C: SOURCE-ல் '0 கெல்வின் சமக்கோடு மைனஸ் 273 டிகிரி செல்சியஸ்' என உள்ளது; DRAFT அதை ஒத்துள்ளது."
    ],
    "unresolved": []
  },
  "postCorrectionStatus": "AI corrections only; official textbook review still required"
}
```

Volunteer: verify chapter boundaries, formulas, signs, numbers, units, terminology, all exercise answers and diagrams against the official textbook. Record reviewer/date and corrections before any promotion to content/. AI flags are hints, not proof.
