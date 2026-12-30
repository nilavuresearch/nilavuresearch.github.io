export type LangCode = "en" | "ta" | "hi";

export type NodeStatus = "verified" | "assumption" | "contested" | "failed" | "open";

export type NodeLayer =
  | "Goal"
  | "Constraint"
  | "Assumption"
  | "Claim"
  | "Verifier"
  | "Output";

export interface ProofNode {
  id: string;
  code: string;
  layer: NodeLayer;
  status: NodeStatus;
  title: string;
  summary: string;
  method: string;
  provenance: string;
  blindSpot: string;
  dependsOn: string[];
  metric?: string;
}

export const LANG_LABELS: Record<
  LangCode,
  {
    name: string;
    native: string;
    verified: string;
    assumption: string;
    contested: string;
    failed: string;
    open: string;
    goalLabel: string;
    constraintLabel: string;
    claimLabel: string;
    verifierLabel: string;
    outputLabel: string;
  }
> = {
  en: {
    name: "English",
    native: "EN",
    verified: "Verified",
    assumption: "Assumption",
    contested: "Contested",
    failed: "Failed Check",
    open: "Open Question",
    goalLabel: "Goal",
    constraintLabel: "Constraint",
    claimLabel: "Claim",
    verifierLabel: "Verifier",
    outputLabel: "Output",
  },
  ta: {
    name: "Tamil",
    native: "தமிழ்",
    verified: "சரிபார்க்கப்பட்டது",
    assumption: "அனுமானம்",
    contested: "எதிர்க்கருத்து",
    failed: "தோல்வி",
    open: "திறந்த கேள்வி",
    goalLabel: "இலக்கு",
    constraintLabel: "கட்டுப்பாடு",
    claimLabel: "கூற்று",
    verifierLabel: "சரிபார்ப்பான்",
    outputLabel: "வெளியீடு",
  },
  hi: {
    name: "Hindi",
    native: "हिन्दी",
    verified: "सत्यापित",
    assumption: "मान्यता",
    contested: "विवादित",
    failed: "जाँच असफल",
    open: "खुला प्रश्न",
    goalLabel: "लक्ष्य",
    constraintLabel: "सीमा",
    claimLabel: "दावा",
    verifierLabel: "सत्यापक",
    outputLabel: "परिणाम",
  },
};

export function translateLayer(layer: NodeLayer, lang: LangCode): string {
  const t = LANG_LABELS[lang];
  switch (layer) {
    case "Goal":
      return t.goalLabel;
    case "Constraint":
      return t.constraintLabel;
    case "Assumption":
      return t.assumption;
    case "Claim":
      return t.claimLabel;
    case "Verifier":
      return t.verifierLabel;
    case "Output":
      return t.outputLabel;
  }
}

export function translateStatus(status: NodeStatus, lang: LangCode): string {
  return LANG_LABELS[lang][status];
}

/* ============================================================================
   WORKSPACE 1: Compute & Budget Proof (Deterministic Math Verifier)
   ============================================================================ */
export interface ComputeParams {
  gpuCount: number;
  rateInrPerHour: number;
  hours: number;
  budgetInr: number;
  paramsMillions: number;
  tokensBillions: number;
}

export const COMPUTE_PRESETS: { id: string; label: string; gpuCount: number; rate: number; note: string }[] = [
  { id: "l4", label: "1× L4", gpuCount: 1, rate: 44.86, note: "IndiaAI Portal published rate (Mar 2026)" },
  { id: "avg", label: "4× Avg Pool", gpuCount: 4, rate: 65, note: "IndiaAI Mission published avg ~₹65/GPU-hr" },
  { id: "h100", label: "8× H100", gpuCount: 8, rate: 153, note: "₹1,224/hr total for 8× H100 (portal list)" },
];

export const DEFAULT_COMPUTE_A: ComputeParams = {
  gpuCount: 1,
  rateInrPerHour: 44.86,
  hours: 80,
  budgetInr: 15000,
  paramsMillions: 120,
  tokensBillions: 2.5,
};

export const DEFAULT_COMPUTE_B: ComputeParams = {
  gpuCount: 8,
  rateInrPerHour: 153,
  hours: 60,
  budgetInr: 25000,
  paramsMillions: 350,
  tokensBillions: 4.0,
};

export function evaluateComputeGraph(p: ComputeParams, lang: LangCode): ProofNode[] {
  const gpuHours = p.gpuCount * p.hours;
  const totalCost = gpuHours * p.rateInrPerHour;
  const budgetRatio = p.budgetInr > 0 ? totalCost / p.budgetInr : Infinity;
  const chinchillaTargetB = (p.paramsMillions * 20) / 1000;
  const tokenRatio = chinchillaTargetB > 0 ? p.tokensBillions / chinchillaTargetB : 0;
  const costPerBillionTokens = p.tokensBillions > 0 ? totalCost / p.tokensBillions : 0;
  const withinBudget = totalCost <= p.budgetInr;
  const wellTrained = tokenRatio >= 0.85;
  const overTrained = tokenRatio >= 1.5;

  const fmt = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

  const titles: Record<LangCode, Record<string, [string, string]>> = {
    en: {
      c1: [
        "Run a disciplined from-scratch experiment",
        "Check whether the planned run fits both budget and compute-optimal token rules before spending a rupee.",
      ],
      c2: [
        `Compute Spend: ${fmt(totalCost)}`,
        `${p.gpuCount} GPU × ${p.hours} hrs × ₹${p.rateInrPerHour}/hr = ${gpuHours.toLocaleString("en-IN")} GPU-hours.`,
      ],
      c3: [
        withinBudget ? "Budget Constraint Passed" : "Budget Overrun Detected",
        withinBudget
          ? `${fmt(p.budgetInr - totalCost)} headroom remains (${Math.round(budgetRatio * 100)}% of ${fmt(p.budgetInr)} cap).`
          : `Exceeds cap by ${fmt(totalCost - p.budgetInr)} (${Math.round(budgetRatio * 100)}% of ${fmt(p.budgetInr)}). Reduce hours, GPUs, or switch tier.`,
      ],
      c4: [
        `Token Ratio: ${tokenRatio.toFixed(2)}× optimal`,
        `${p.paramsMillions}M params needs ~${chinchillaTargetB.toFixed(1)}B tokens under the 20 tokens/param rule of thumb. You budgeted ${p.tokensBillions.toFixed(1)}B.`,
      ],
      c5: [
        "Unit Economics & Throughput Assumption",
        `Implied cost is ${fmt(costPerBillionTokens)} per 1B tokens. Assumes real utilization matches rated hours without restart waste.`,
      ],
      c6: [
        withinBudget && wellTrained
          ? "Ready to Run Baseline Ablation"
          : !withinBudget
            ? "Do Not Launch — Re-scope Run"
            : "Launch Only as Micro-Test (Under-trained)",
        withinBudget && wellTrained
          ? `Feasible zero-debt run${overTrained ? " with strong over-training headroom for inference efficiency" : " within compute-optimal bounds"}.`
          : !withinBudget
            ? "Strict zero-debt check blocked this configuration. Lower duration or model size first."
            : "Fits budget, but token count is below Chinchilla 20× rule. Expect higher loss per parameter.",
      ],
    },
    ta: {
      c1: [
        "கட்டுப்பாடான அடிப்படை சோதனையை இயக்கு",
        "செலவு செய்வதற்கு முன் பட்ஜெட் மற்றும் டோக்கன் விகிதம் இரண்டையும் சரிபார்க்கவும்.",
      ],
      c2: [
        `மொத்த செலவு: ${fmt(totalCost)}`,
        `${p.gpuCount} GPU × ${p.hours} மணி × ₹${p.rateInrPerHour}/மணி = ${gpuHours.toLocaleString("en-IN")} GPU-மணிநேரம்.`,
      ],
      c3: [
        withinBudget ? "பட்ஜெட் வரம்பிற்குள் உள்ளது" : "பட்ஜெட் மீறல் கண்டறியப்பட்டது",
        withinBudget
          ? `${fmt(p.budgetInr - totalCost)} மீதி உள்ளது (${Math.round(budgetRatio * 100)}%).`
          : `வரம்பை விட ${fmt(totalCost - p.budgetInr)} அதிகம். மணிநேரத்தை குறைக்கவும்.`,
      ],
      c4: [
        `டோக்கன் விகிதம்: ${tokenRatio.toFixed(2)}× உகந்தது`,
        `${p.paramsMillions}M அளவிற்கு ~${chinchillaTargetB.toFixed(1)}B டோக்கன்கள் தேவை. திட்டம்: ${p.tokensBillions.toFixed(1)}B.`,
      ],
      c5: [
        "செயல்திறன் அனுமானம்",
        `1B டோக்கன்களுக்கான செலவு ${fmt(costPerBillionTokens)}. தோல்வி/மறுதொடக்கம் இன்றி இயங்கும் என அனுமானம்.`,
      ],
      c6: [
        withinBudget && wellTrained
          ? "சோதனையை தொடங்க தயார்"
          : !withinBudget
            ? "தொடங்க வேண்டாம் — மறுவடிவமைக்கவும்"
            : "சிறிய சோதனையாக மட்டும் இயக்கவும்",
        withinBudget && wellTrained
          ? "பூஜ்ஜிய-கடன் விதியும் பயிற்சி விகிதமும் பூர்த்தியாகின்றன."
          : !withinBudget
            ? "கடன் இல்லா விதிப்படி இந்த உள்ளமைவு தடுக்கப்பட்டுள்ளது."
            : "பட்ஜெட் சரி, ஆனால் டோக்கன் எண்ணிக்கை குறைவாக உள்ளது.",
      ],
    },
    hi: {
      c1: [
        "अनुशासित बेसलाइन प्रयोग चलाएँ",
        "खर्च करने से पहले बजट और टोकन अनुपात दोनों की गणनात्मक जाँच करें।",
      ],
      c2: [
        `कुल लागत: ${fmt(totalCost)}`,
        `${p.gpuCount} GPU × ${p.hours} घंटे × ₹${p.rateInrPerHour}/घंटा = ${gpuHours.toLocaleString("en-IN")} GPU-घंटे।`,
      ],
      c3: [
        withinBudget ? "बजट सीमा सुरक्षित है" : "बजट सीमा पार हो गई",
        withinBudget
          ? `${fmt(p.budgetInr - totalCost)} शेष (${Math.round(budgetRatio * 100)}%)।`
          : `सीमा से ${fmt(totalCost - p.budgetInr)} अधिक। घंटे या GPU कम करें।`,
      ],
      c4: [
        `टोकन अनुपात: ${tokenRatio.toFixed(2)}× इष्टतम`,
        `${p.paramsMillions}M पैरामीटर के लिए ~${chinchillaTargetB.toFixed(1)}B टोकन आवश्यक। योजना: ${p.tokensBillions.toFixed(1)}B।`,
      ],
      c5: [
        "लागत और थ्रूपुट मान्यता",
        `प्रति 1B टोकन अनुमानित लागत ${fmt(costPerBillionTokens)}। बिना क्रैश-रीस्टार्ट बर्बादी की मान्यता।`,
      ],
      c6: [
        withinBudget && wellTrained
          ? "बेसलाइन प्रयोग के लिए तैयार"
          : !withinBudget
            ? "लॉन्च न करें — फिर से सेट करें"
            : "केवल छोटे टेस्ट के रूप में चलाएँ",
        withinBudget && wellTrained
          ? "शून्य-ऋण सीमा और टोकन अनुपात दोनों संतुष्ट हैं।"
          : !withinBudget
            ? "कठोर बजट जाँच ने इस विन्यास को रोका है।"
            : "बजट ठीक है, पर टोकन संख्या 20× नियम से कम है।",
      ],
    },
  };

  const tr = titles[lang];

  return [
    {
      id: "c1",
      code: "N0",
      layer: "Goal",
      status: "verified",
      title: tr.c1[0],
      summary: tr.c1[1],
      method: "User-defined experiment target",
      provenance: "Local ProofSpace parameters",
      blindSpot: "Does not yet model storage, egress, or evaluation CPU costs.",
      dependsOn: [],
    },
    {
      id: "c2",
      code: "N1",
      layer: "Claim",
      status: "verified",
      title: tr.c2[0],
      summary: tr.c2[1],
      method: "Exact arithmetic (gpus × hours × rate)",
      provenance: "Published IndiaAI Portal rate reference (Mar 2026) or custom input",
      blindSpot: "Portal rates exclude applicable taxes and vary by cluster vendor & availability.",
      dependsOn: ["c1"],
      metric: `${gpuHours} GPU-hrs`,
    },
    {
      id: "c3",
      code: "V1",
      layer: "Verifier",
      status: withinBudget ? "verified" : "failed",
      title: tr.c3[0],
      summary: tr.c3[1],
      method: "Deterministic rule: totalCost <= budgetCap",
      provenance: "Exact numeric comparison",
      blindSpot: "Passing the cap assumes you reserved a 15–20% contingency buffer for failed runs.",
      dependsOn: ["c2"],
      metric: `${Math.round(budgetRatio * 100)}% cap`,
    },
    {
      id: "c4",
      code: "V2",
      layer: "Verifier",
      status: wellTrained ? "verified" : "contested",
      title: tr.c4[0],
      summary: tr.c4[1],
      method: "Chinchilla scaling heuristic (tokens ≈ 20 × params)",
      provenance: "Hoffmann et al. (2022) heuristic rule",
      blindSpot: "Rule assumes dense causal transformer; JEPA/concept losses shift optimal ratios.",
      dependsOn: ["c1"],
      metric: `${tokenRatio.toFixed(2)}×`,
    },
    {
      id: "c5",
      code: "A1",
      layer: "Assumption",
      status: "assumption",
      title: tr.c5[0],
      summary: tr.c5[1],
      method: "Unverified hardware efficiency assumption",
      provenance: "Needs empirical MFU measurement",
      blindSpot: "If actual MFU is 30% instead of 50%, real token cost rises ~67% immediately.",
      dependsOn: ["c2", "c4"],
      metric: `${fmt(costPerBillionTokens)}/B`,
    },
    {
      id: "c6",
      code: "OUT",
      layer: "Output",
      status: withinBudget && wellTrained ? "verified" : !withinBudget ? "failed" : "contested",
      title: tr.c6[0],
      summary: tr.c6[1],
      method: "Conjunction gate: V1 AND V2",
      provenance: "Derived from V1, V2, and Assumption A1",
      blindSpot: "Final decision remains contingent on verifying A1 (real throughput) in a 10-minute smoke test.",
      dependsOn: ["c3", "c4", "c5"],
    },
  ];
}

/* ============================================================================
   WORKSPACE 2: Claim & Assumption Audit (Anti-Sycophancy Critic)
   ============================================================================ */
export interface AuditAssumptions {
  hasHundredMillionFunding: boolean;
  hasPrivateUserTurnMoat: boolean;
  domainIsVerifiable: boolean;
  indicSovereignFocus: boolean;
  challengeTriggered: boolean;
}

export const DEFAULT_AUDIT: AuditAssumptions = {
  hasHundredMillionFunding: false,
  hasPrivateUserTurnMoat: false,
  domainIsVerifiable: true,
  indicSovereignFocus: true,
  challengeTriggered: false,
};

export function evaluateAuditGraph(a: AuditAssumptions, lang: LangCode): ProofNode[] {
  const chatbotViable = a.hasHundredMillionFunding && a.hasPrivateUserTurnMoat;
  const wedgeStrong = a.domainIsVerifiable && !chatbotViable;

  const txt = {
    en: {
      goal: "Decide what product surface Nilavu should build first",
      goalSum: "Compare building a generic chatbot vs. a verifiable concept workspace under realistic constraints.",
      p1: a.hasHundredMillionFunding ? "Massive VC compute cluster available" : "Zero-debt independent compute budget",
      p2: a.hasPrivateUserTurnMoat ? "Billions of proprietary chat turns" : "No proprietary chat-log moat",
      p3: a.domainIsVerifiable ? "Target tasks admit deterministic checks" : "Target tasks are purely subjective taste",
      p4: a.indicSovereignFocus ? "Multilingual Indic concepts matter" : "English-only generic audience",
      criticTitle: a.challengeTriggered
        ? "Anti-Sycophancy Challenge Active"
        : "Click 'Challenge Me' to test blind spots",
      criticSum: a.challengeTriggered
        ? chatbotViable
          ? "Even WITH capital, a generic chat box still loses trust on sycophancy & hallucination. Users still need verifiable output."
          : a.domainIsVerifiable
            ? "Pushback: ProofSpace faces UX friction vs. typing in a blank chat box. Without 1-click templates, everyday users bounce."
            : "Pushback: If your target domain is purely subjective (like creative writing), deterministic RLVR verifiers cannot score quality cleanly."
        : "Chatbots agree with your premise by default. Trigger the critic to inject concrete structural counterexamples.",
      outTitle: chatbotViable
        ? "General Chat Possible — Still Risky"
        : wedgeStrong
          ? "Build ProofSpace + Open Verifiers (Winner)"
          : "Re-scope Target Domain First",
      outSum: chatbotViable
        ? "You checked both capital and user-turn moats. Even then, pairing chat with verifiable graphs differentiates sharply."
        : wedgeStrong
          ? "Without mega-funding or private chat logs, entering the chatbot race loses. A verifiable concept canvas + open RLVR suites wins on trust, legality, and zero-debt leverage."
          : "If tasks are not checkable and compute is constrained, narrow to a testable sub-domain (math, code, logic, rules) before training.",
    },
    ta: {
      goal: "நிலவு முதலில் உருவாக்க வேண்டிய தயாரிப்பை தீர்மானிக்கவும்",
      goalSum: "சாதாரண சாட்பாட் vs சரிபார்க்கக்கூடிய கருத்து தளம் (ProofSpace) ஒப்பீடு.",
      p1: a.hasHundredMillionFunding ? "பெரிய VC கணினி வளம் உள்ளது" : "கடன் இல்லா சுயாதீன பட்ஜெட்",
      p2: a.hasPrivateUserTurnMoat ? "கோடிக்கணக்கான தனியார் உரையாடல் தரவு உள்ளது" : "தனியார் சாட் தரவு இல்லை",
      p3: a.domainIsVerifiable ? "முடிவுகளை துல்லியமாக சரிபார்க்க முடியும்" : "முடிவுகள் முழுக்க விருப்பம் சார்ந்தவை",
      p4: a.indicSovereignFocus ? "தமிழ்/இந்திய மொழிகள் முக்கியம்" : "ஆங்கிலம் மட்டும்",
      criticTitle: a.challengeTriggered
        ? "எதிர்க்கருத்து ஆய்வு இயக்கப்பட்டது"
        : "குறைபாடுகளை சோதிக்க 'Challenge Me' அழுத்தவும்",
      criticSum: a.challengeTriggered
        ? chatbotViable
          ? "பெரிய மூலதனம் இருந்தாலும், சாதாரண சாட்பாட் தவறான ஒப்புதல் மற்றும் கற்பனை பதில்களால் நம்பிக்கையை இழக்கிறது. சரிபார்க்கக்கூடிய வெளியீடு அவசியம்."
          : a.domainIsVerifiable
            ? "எச்சரிக்கை: ProofSpace எளிமையாக இல்லாவிட்டால் பயனர்கள் மீண்டும் சாட்பாட்டிற்கு செல்வார்கள். 1-கிளிக் வார்ப்புருக்கள் அவசியம்."
            : "எச்சரிக்கை: இலக்கு துறை முழுக்க விருப்பம் சார்ந்ததாக இருந்தால், துல்லியமான RLVR சரிபார்ப்பான்களால் தரத்தை அளக்க முடியாது."
        : "சாட்பாட்கள் பொதுவாக உங்களிடம் ஒப்புக்கொள்ளும். உண்மையான குறைகளைக் காண எதிர்க்கருத்து ஆய்வை இயக்கவும்.",
      outTitle: chatbotViable
        ? "பொது சாட்பாட் சாத்தியம் — ஆனாலும் ஆபத்து"
        : wedgeStrong
          ? "ProofSpace + திறந்த சரிபார்ப்பான்கள் உருவாக்கவும்"
          : "முதலில் இலக்கு துறையைச் சுருக்கவும்",
      outSum: chatbotViable
        ? "மூலதனமும் உரையாடல் தரவும் இருப்பினும், சரிபார்க்கக்கூடிய வரைபடங்களுடன் இணைத்தால்தான் தனித்து நிற்க முடியும்."
        : wedgeStrong
          ? "பெரிய மூலதனம் இல்லாததால் சாட்பாட் போட்டி தோற்கும். சரிபார்க்கக்கூடிய ProofSpace மட்டுமே நம்பிக்கையால் வெல்லும்."
          : "சரிபார்க்க முடியாத துறைகளில் பயிற்சி செய்யும் முன், கணிதம்/குறியீடு/விதிகளை முதலில் தேர்ந்தெடுக்கவும்.",
    },
    hi: {
      goal: "तय करें कि नीलवु पहले क्या उत्पाद बनाए",
      goalSum: "सामान्य चैटबॉट बनाम सत्यापित कॉन्सेप्ट कैनवास (ProofSpace) की तुलना।",
      p1: a.hasHundredMillionFunding ? "विशाल VC कंप्यूट बजट उपलब्ध" : "शून्य-ऋण स्वतंत्र कंप्यूट बजट",
      p2: a.hasPrivateUserTurnMoat ? "निजी चैट-लॉग डेटा उपलब्ध" : "कोई निजी चैट-डेटा मोट नहीं",
      p3: a.domainIsVerifiable ? "लक्ष्य कार्य जाँच-योग्य हैं" : "लक्ष्य कार्य केवल व्यक्तिपरक हैं",
      p4: a.indicSovereignFocus ? "भारतीय बहुभाषी अवधारणाएँ महत्वपूर्ण" : "केवल अंग्रेज़ी दर्शक",
      criticTitle: a.challengeTriggered
        ? "एंटी-सिकोफैंसी चुनौती सक्रिय"
        : "कमज़ोरियाँ देखने के लिए 'Challenge Me' दबाएँ",
      criticSum: a.challengeTriggered
        ? chatbotViable
          ? "पर्याप्त पूँजी के बावजूद सामान्य चैटबॉट हाँ-में-हाँ मिलाने और गलत दावों के कारण भरोसा खोते हैं। सत्यापित परिणाम ज़रूरी हैं।"
          : a.domainIsVerifiable
            ? "चेतावनी: बिना 1-क्लिक टेम्पलेट के ProofSpace सामान्य चैट से कठिन लग सकता है। उपयोगिता सबसे पहले रखें।"
            : "चेतावनी: यदि कार्य पूरी तरह व्यक्तिपरक हैं, तो निश्चित RLVR सत्यापक गुणवत्ता को सही ढंग से नहीं आँक सकते।"
        : "चैटबॉट अक्सर आपकी हर बात से सहमत हो जाते हैं। वास्तविक विपरीत तर्क देखने के लिए इसे चलाएँ।",
      outTitle: chatbotViable
        ? "चैटबॉट संभव — फिर भी जोखिम भरा"
        : wedgeStrong
          ? "ProofSpace + ओपन वेरिफ़ायर बनाएँ"
          : "पहले लक्ष्य क्षेत्र सीमित करें",
      outSum: chatbotViable
        ? "पूँजी और डेटा होने पर भी, सत्यापित कॉन्सेप्ट ग्राफ़ के बिना अलग पहचान बनाना कठिन है।"
        : wedgeStrong
          ? "बिना अरबों के बजट के चैटबॉट रेस हार जाती है। सत्यापित कॉन्सेप्ट कैनवास ही भरोसे और शून्य-ऋण में जीतता है।"
          : "प्रशिक्षण से पहले गणित, कोड या नियम-आधारित जाँच-योग्य डोमेन चुनें।",
    },
  }[lang];

  return [
    {
      id: "a0",
      code: "N0",
      layer: "Goal",
      status: "verified",
      title: txt.goal,
      summary: txt.goalSum,
      method: "Strategic decision framing",
      provenance: "User inputs & toggle state",
      blindSpot: "Does not account for timing shifts or new open-weight breakthroughs.",
      dependsOn: [],
    },
    {
      id: "a1",
      code: "A1",
      layer: "Assumption",
      status: a.hasHundredMillionFunding ? "contested" : "verified",
      title: txt.p1,
      summary: a.hasHundredMillionFunding
        ? "Assumes frontier-scale cluster funding is available right now."
        : "Consistent with Nilavu's 100% owned, zero-debt reality.",
      method: "User-toggled constraint",
      provenance: "Internal lab structure",
      blindSpot: "Non-dilutive grants could expand compute later without adding debt.",
      dependsOn: ["a0"],
    },
    {
      id: "a2",
      code: "A2",
      layer: "Assumption",
      status: a.hasPrivateUserTurnMoat ? "contested" : "verified",
      title: txt.p2,
      summary: a.hasPrivateUserTurnMoat
        ? "Assumes massive proprietary RLHF/user-turn logs."
        : "Matches an independent lab starting fresh with audited open data.",
      method: "User-toggled constraint",
      provenance: "Public market observation (2026)",
      blindSpot: "Synthetic self-play + RLVR reduces reliance on private chat logs over time.",
      dependsOn: ["a0"],
    },
    {
      id: "a3",
      code: "A3",
      layer: "Constraint",
      status: a.domainIsVerifiable ? "verified" : "open",
      title: txt.p3,
      summary: a.domainIsVerifiable
        ? "Math, code, logic, citations, and rule checks yield exact binary rewards r ∈ {0, 1}."
        : "Open-ended opinion lacks a deterministic oracle.",
      method: "Verifiability gate",
      provenance: "RLVR problem formulation",
      blindSpot: "Real-world problems mix verifiable constraints with human judgment.",
      dependsOn: ["a0"],
    },
    {
      id: "a4",
      code: "A4",
      layer: "Claim",
      status: a.indicSovereignFocus ? "verified" : "open",
      title: txt.p4,
      summary: a.indicSovereignFocus
        ? "Concept-space representation (LCM) separates meaning from script—strong fit for India."
        : "English-only generic tools face maximal incumbent saturation.",
      method: "Differentiation filter",
      provenance: "IndiaAI & multilingual research context",
      blindSpot: "Broad sovereign Indic chat is already well-covered; differentiation requires verifiable workflows.",
      dependsOn: ["a0"],
    },
    {
      id: "a5",
      code: "CRIT",
      layer: "Verifier",
      status: a.challengeTriggered ? "contested" : "open",
      title: txt.criticTitle,
      summary: txt.criticSum,
      method: "Anti-sycophancy rule engine",
      provenance: "arXiv:2510.03667v2 motivation (sycophancy misleads novices)",
      blindSpot: "Even a critic can miss domain-specific risks outside these four rules.",
      dependsOn: ["a1", "a2", "a3", "a4"],
    },
    {
      id: "a6",
      code: "OUT",
      layer: "Output",
      status: wedgeStrong ? "verified" : chatbotViable ? "contested" : "failed",
      title: txt.outTitle,
      summary: txt.outSum,
      method: "Deterministic strategy gate",
      provenance: "Derived strictly from toggled premises A1–A4",
      blindSpot: "Winning on architecture still requires shipping working code & real evals.",
      dependsOn: ["a1", "a2", "a3", "a5"],
    },
  ];
}

/* ============================================================================
   WORKSPACE 3: Live RLVR Binary Verifier Harness (r ∈ {0, 1})
   ============================================================================ */
export type RlvrTaskId = "prime" | "median" | "palindrome" | "binary";

export interface RlvrTestCase {
  input: string;
  expected: string;
  note: string;
}

export interface RlvrCandidate {
  id: string;
  name: string;
  summary: string;
  isFlawed?: boolean;
  run: (input: string) => string;
}

export interface RlvrTask {
  id: RlvrTaskId;
  title: string;
  spec: string;
  defaultCustom: string;
  cases: RlvrTestCase[];
  oracle: (input: string) => string;
  candidates: RlvrCandidate[];
}

function refIsPrime(raw: string): string {
  const n = Number(raw.trim());
  if (!Number.isInteger(n) || n < 2) return "false";
  if (n === 2) return "true";
  if (n % 2 === 0) return "false";
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return "false";
  }
  return "true";
}

function refMedian(raw: string): string {
  const nums = raw
    .split(",")
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n));
  if (nums.length === 0) return "ERROR: empty";
  nums.sort((a, b) => a - b);
  const mid = Math.floor(nums.length / 2);
  return nums.length % 2 === 1 ? String(nums[mid]) : String((nums[mid - 1] + nums[mid]) / 2);
}

function refPalindrome(raw: string): string {
  const clean = raw.toLowerCase().replace(/[^a-z0-9]/g, "");
  const rev = clean.split("").reverse().join("");
  return String(clean.length > 0 && clean === rev);
}

function refBinaryIndex(raw: string): string {
  const parts = raw.split("|");
  if (parts.length !== 2) return "ERROR: use arr | target";
  const arr = parts[0]
    .split(",")
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n));
  const target = Number(parts[1].trim());
  if (!Number.isFinite(target)) return "ERROR: bad target";
  let lo = 0;
  let hi = arr.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] === target) return String(mid);
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return "-1";
}

export const RLVR_TASKS: RlvrTask[] = [
  {
    id: "prime",
    title: "Prime Check",
    spec: "Return 'true' iff integer n ≥ 2 has no positive divisors other than 1 and n.",
    defaultCustom: "1",
    cases: [
      { input: "2", expected: "true", note: "Smallest prime" },
      { input: "9", expected: "false", note: "Odd composite (3×3)" },
      { input: "1", expected: "false", note: "Edge case: 1 is NOT prime" },
      { input: "97", expected: "true", note: "Larger prime" },
      { input: "0", expected: "false", note: "Non-positive edge" },
    ],
    oracle: refIsPrime,
    candidates: [
      {
        id: "exact",
        name: "Verified Candidate A (Trial Div to √n)",
        summary: "Handles n < 2, even numbers, and checks odd divisors up to √n.",
        run: refIsPrime,
      },
      {
        id: "buggy-one",
        name: "Flawed Candidate B (Forgets n = 1 & odd sq.)",
        summary: "Typical confident LLM slip: treats 1 as prime or stops loop too early.",
        isFlawed: true,
        run: (raw) => {
          const n = Number(raw.trim());
          if (!Number.isInteger(n) || n < 1) return "false";
          if (n === 1) return "true"; // classic bug!
          for (let i = 2; i * i < n; i++) {
            if (n % i === 0) return "false";
          }
          return "true";
        },
      },
    ],
  },
  {
    id: "median",
    title: "Median of Numbers",
    spec: "Sort numbers numerically ascending; average two middle values for even length.",
    defaultCustom: "10, 2, 100",
    cases: [
      { input: "3, 1, 2", expected: "2", note: "Odd unsorted" },
      { input: "10, 2, 100", expected: "10", note: "Catches string-sort bug!" },
      { input: "1, 2, 3, 4", expected: "2.5", note: "Even length average" },
      { input: "-5, -1, -10", expected: "-5", note: "Negative values" },
    ],
    oracle: refMedian,
    candidates: [
      {
        id: "exact",
        name: "Verified Candidate A (Numeric Comparator)",
        summary: "Sorts with (a, b) => a - b and averages center pair on even arrays.",
        run: refMedian,
      },
      {
        id: "buggy-lex",
        name: "Flawed Candidate B (Lexicographic .sort())",
        summary: "JS classic bug: sorts '100' before '2' alphabetically.",
        isFlawed: true,
        run: (raw) => {
          const arr = raw
            .split(",")
            .map((s) => Number(s.trim()))
            .filter((n) => Number.isFinite(n));
          if (arr.length === 0) return "ERROR: empty";
          arr.sort(); // intentional bug!
          const m = Math.floor(arr.length / 2);
          return String(arr[m]);
        },
      },
    ],
  },
  {
    id: "palindrome",
    title: "Palindrome Normalizer",
    spec: "Ignore case, spaces, and punctuation; empty cleaned strings return false.",
    defaultCustom: "A man, a plan, a canal: Panama",
    cases: [
      { input: "racecar", expected: "true", note: "Simple word" },
      { input: "A man, a plan, a canal: Panama", expected: "true", note: "Mixed case & punctuation" },
      { input: "nilavu", expected: "false", note: "Non-palindrome" },
      { input: "!!!", expected: "false", note: "Punctuation-only edge" },
    ],
    oracle: refPalindrome,
    candidates: [
      {
        id: "exact",
        name: "Verified Candidate A (Normalized Check)",
        summary: "Strips non-alphanumerics, lowercases, checks non-empty symmetry.",
        run: refPalindrome,
      },
      {
        id: "buggy-raw",
        name: "Flawed Candidate B (Raw String Reverse)",
        summary: "Skips normalization so punctuation and casing break validity.",
        isFlawed: true,
        run: (raw) => String(raw === raw.split("").reverse().join("")),
      },
    ],
  },
  {
    id: "binary",
    title: "Binary Search Index",
    spec: "Given 'sorted_csv | target', return 0-based index or -1 if absent.",
    defaultCustom: "2, 5, 9, 14, 21 | 21",
    cases: [
      { input: "1, 3, 5, 7, 9 | 5", expected: "2", note: "Middle hit" },
      { input: "2, 5, 9, 14, 21 | 21", expected: "4", note: "Upper boundary" },
      { input: "2, 5, 9, 14, 21 | 8", expected: "-1", note: "Missing value" },
      { input: "42 | 42", expected: "0", note: "Single element" },
    ],
    oracle: refBinaryIndex,
    candidates: [
      {
        id: "exact",
        name: "Verified Candidate A (Closed Interval lo <= hi)",
        summary: "Terminates cleanly on single-element and right-boundary hits.",
        run: refBinaryIndex,
      },
      {
        id: "buggy-offbyone",
        name: "Flawed Candidate B (Off-by-One lo < hi)",
        summary: "Classic loop defect that misses the final element!",
        isFlawed: true,
        run: (raw) => {
          const parts = raw.split("|");
          if (parts.length !== 2) return "ERROR: use arr | target";
          const arr = parts[0]
            .split(",")
            .map((s) => Number(s.trim()))
            .filter((n) => Number.isFinite(n));
          const target = Number(parts[1].trim());
          let lo = 0;
          let hi = arr.length - 1;
          while (lo < hi) {
            // intentional off-by-one bug!
            const mid = (lo + hi) >> 1;
            if (arr[mid] === target) return String(mid);
            if (arr[mid] < target) lo = mid + 1;
            else hi = mid - 1;
          }
          return "-1";
        },
      },
    ],
  },
];

/* ============================================================================
   WORKSPACE 4: Custom Goal Decomposer (Local-First Editable Concept Graph)
   ============================================================================ */
export type DecomposeDomain = "Research" | "Data Audit" | "Product" | "Math / Logic";

export function decomposeGoal(goalText: string, domain: DecomposeDomain): ProofNode[] {
  const clean = goalText.trim() || "Design a verifiable experiment from first principles";
  const short = clean.length > 56 ? `${clean.slice(0, 56)}…` : clean;

  const domainHints: Record<DecomposeDomain, { c1: string; a1: string; v1: string; v2: string }> = {
    Research: {
      c1: "Controlled baseline at equal FLOPs and identical audited dataset split.",
      a1: "Observed metric improvement reflects generalization, not overfitting or leakage.",
      v1: "Re-run with ≥3 seeds and log variance + negative findings transparently.",
      v2: "Check ablations by removing one component at a time.",
    },
    "Data Audit": {
      c1: "Every included subset carries an explicit license class and upstream URL.",
      a1: "Openly accessible files are NOT assumed to be unrestricted public domain.",
      v1: "Verify PII scrubbing, deduplication rate, and Berne Convention status.",
      v2: "Generate complete Gate G1 Data Card before ingestion begins.",
    },
    Product: {
      c1: "Deliver more trust or speed than typing into a blank chat box.",
      a1: "Target users notice and value explicit assumptions over confident prose.",
      v1: "Measure time-to-verified-answer on 10 real user tasks (zero vanity metrics).",
      v2: "Ensure 1-click export produces an artifact usable outside the app.",
    },
    "Math / Logic": {
      c1: "State exact definitions, input domain, and edge cases before solving.",
      a1: "Every intermediate step follows deductively with no hidden division by zero.",
      v1: "Test candidate answer against boundary values (0, 1, negative, empty, max).",
      v2: "Construct an independent counterexample attempt before marking verified.",
    },
  };

  const h = domainHints[domain];

  return [
    {
      id: "u0",
      code: "N0",
      layer: "Goal",
      status: "verified",
      title: short,
      summary: clean,
      method: "User-entered goal",
      provenance: "Local browser session",
      blindSpot: "Broad goals hide hidden sub-constraints. Edit or split nodes freely.",
      dependsOn: [],
    },
    {
      id: "u1",
      code: "C1",
      layer: "Constraint",
      status: "assumption",
      title: `${domain} Constraint`,
      summary: h.c1,
      method: "Deterministic template decomposition",
      provenance: `Nilavu ${domain} template`,
      blindSpot: "Customize this constraint to match your exact real-world limit.",
      dependsOn: ["u0"],
    },
    {
      id: "u2",
      code: "A1",
      layer: "Assumption",
      status: "assumption",
      title: "Key Premise to Test",
      summary: h.a1,
      method: "Unverified premise (click status to update)",
      provenance: "No external evidence attached yet",
      blindSpot: "If this premise turns out false, downstream output collapses.",
      dependsOn: ["u0", "u1"],
    },
    {
      id: "u3",
      code: "V1",
      layer: "Verifier",
      status: "open",
      title: "Primary Verification Check",
      summary: h.v1,
      method: "Pending deterministic check",
      provenance: "Requires runnable test / audit log",
      blindSpot: "Do not promote to Verified until an actual check returns pass.",
      dependsOn: ["u2"],
    },
    {
      id: "u4",
      code: "V2",
      layer: "Verifier",
      status: "open",
      title: "Counterexample / Edge Check",
      summary: h.v2,
      method: "Anti-sycophancy audit",
      provenance: "Requires explicit failure-mode search",
      blindSpot: "One surviving counterexample refutes a universal claim.",
      dependsOn: ["u1", "u2"],
    },
    {
      id: "u5",
      code: "OUT",
      layer: "Output",
      status: "open",
      title: "Verified Decision Receipt",
      summary: "Complete V1 and V2 above, then export this graph as a Markdown or JSON Proof Receipt.",
      method: "Manual / rule sign-off",
      provenance: "Local ProofSpace graph",
      blindSpot: "Export records your exact reasoning state—including unresolved unknowns.",
      dependsOn: ["u3", "u4"],
    },
  ];
}

/* ============================================================================
   UTILITIES: Trust Metrics & Exportable Proof Receipts
   ============================================================================ */
export function computeIntegrityMetrics(nodes: ProofNode[]) {
  const total = nodes.length || 1;
  const verified = nodes.filter((n) => n.status === "verified").length;
  const assumption = nodes.filter((n) => n.status === "assumption").length;
  const contested = nodes.filter((n) => n.status === "contested").length;
  const failed = nodes.filter((n) => n.status === "failed").length;
  const open = nodes.filter((n) => n.status === "open").length;
  const score = Math.round((verified / total) * 100);
  return { total: nodes.length, verified, assumption, contested, failed, open, score };
}

export function buildMarkdownReceipt(title: string, nodes: ProofNode[], branchName: string): string {
  const m = computeIntegrityMetrics(nodes);
  const lines = [
    `# Nilavu ProofSpace Receipt — ${title}`,
    ``,
    `- **Branch:** ${branchName}`,
    `- **Integrity Score:** ${m.score}% verified (${m.verified}/${m.total} nodes)`,
    `- **Breakdown:** ${m.assumption} assumptions · ${m.contested} contested · ${m.failed} failed · ${m.open} open`,
    `- **Engine:** Deterministic browser prototype (zero unreleased model claims)`,
    ``,
    `## Concept Graph`,
    ``,
    ...nodes.flatMap((n) => [
      `### [${n.code}] ${n.title} — \`${n.status.toUpperCase()}\` (${n.layer})`,
      `${n.summary}`,
      `- **Verification:** ${n.method}`,
      `- **Provenance:** ${n.provenance}`,
      `- **Blind Spot:** ${n.blindSpot}`,
      n.dependsOn.length ? `- **Depends on:** ${n.dependsOn.join(", ")}` : `- **Root node**`,
      ``,
    ]),
  ];
  return lines.join("\n");
}

export function buildJsonReceipt(title: string, nodes: ProofNode[], branchName: string): string {
  const metrics = computeIntegrityMetrics(nodes);
  return JSON.stringify(
    {
      schema: "nilavu.proofspace.receipt.v1",
      title,
      branch: branchName,
      generatedAt: new Date().toISOString(),
      engine: "deterministic-browser-prototype",
      unreleasedModelClaims: false,
      integrity: metrics,
      nodes,
    },
    null,
    2
  );
}

