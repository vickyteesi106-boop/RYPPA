import { images } from "@/lib/site";

export const home = {
  hero: {
    eyebrow: "AI PRODUCE INTELLIGENCE",
    title: "Know the condition of your produce before it moves.",
    description:
      "RYPA turns a photograph into a clear assessment of visible produce condition — then gives you practical steps for handling, sorting and storage.",
    primaryCta: "Assess produce",
    secondaryCta: "See how it works",
    note: "Real AI assessment. No payment needed to try RYPA Free.",
    image: images.hero,
    imageAlt:
      "Two people sorting tomatoes in wooden crates at an outdoor produce market",
    imageCaption: "Produce sorting at an outdoor market",
  },
  problem: {
    eyebrow: "THE PROBLEM",
    title: "A lot rides on a judgement made by eye.",
    body: [
      "Between harvest and the person who buys or eats it, produce is sorted, packed, stored and moved. At each point, someone decides what is good enough to keep going.",
      "Those decisions are often made in seconds, from appearance alone. Visible damage gets missed, questionable pieces get mixed with sound ones, and storage choices get made without a clear read on condition.",
    ],
    points: [
      {
        title: "Visible defects are easy to overlook",
        detail: "Small lesions, bruising and shrivelling are missed in a busy handling line.",
      },
      {
        title: "Condition is hard to communicate",
        detail: "Different people describe the same batch in different ways.",
      },
      {
        title: "Next steps are often guesswork",
        detail: "Sort, store, sell or inspect — the right call depends on what is actually there.",
      },
    ],
    image: images.qualityLine,
    imageAlt: "Workers sorting tomatoes on a produce quality-control line",
  },
  capabilities: {
    eyebrow: "WHAT RYPA DOES",
    title: "Three steps from photograph to decision.",
    intro:
      "The assessment is the product. Everything RYPA shows you is tied to what the image can actually support.",
    items: [
      {
        number: "01",
        title: "Inspect",
        description:
          "Submit a photograph. RYPA identifies the likely produce and examines the visible characteristics in the image.",
        points: ["Produce identification", "Visible defects", "Signs of damage or deterioration"],
      },
      {
        number: "02",
        title: "Understand",
        description:
          "Findings are organised into a structured assessment, with clear explanations and the limits of what can be seen.",
        points: [
          "Visible condition",
          "Post-harvest concerns",
          "Handling and storage context",
        ],
      },
      {
        number: "03",
        title: "Decide",
        description:
          "Get practical next steps for the produce in front of you — including when a professional inspection is the right call.",
        points: ["Handling steps", "Sorting and separation", "Further inspection"],
      },
    ],
  },
  workflow: {
    eyebrow: "HOW IT WORKS",
    title: "A clear progression, every time.",
    steps: [
      {
        number: "01",
        title: "Select the produce",
        detail:
          "Choose a category if you know it, or let RYPA identify it from the photograph.",
      },
      {
        number: "02",
        title: "Upload a photograph",
        detail:
          "Use a clear, well-lit image of the produce. Add short context only if it helps.",
      },
      {
        number: "03",
        title: "Review the assessment",
        detail:
          "See findings separated into what is visible, what is possible, and what cannot be established.",
      },
      {
        number: "04",
        title: "Act on the next steps",
        detail:
          "Follow crop-relevant handling and storage guidance, or arrange further inspection.",
      },
    ],
    cta: "Open the platform",
    image: images.tomatoes,
    imageAlt: "Boxes of heirloom tomatoes at a market",
    imageCaption: "The assessment starts with an ordinary photograph",
  },
  applications: {
    eyebrow: "BUILT FOR THE PRODUCE CHAIN",
    title: "Useful at more than one point in the journey.",
    intro:
      "RYPA is for anyone who has to make a decision about produce condition — not only the person who grew it.",
    items: [
      {
        title: "At harvest",
        detail: "Look over harvested produce before it enters a crate or a larger batch.",
      },
      {
        title: "At receiving",
        detail: "Check what actually arrived before it is accepted, sorted or processed.",
      },
      {
        title: "Before storage",
        detail: "Understand visible condition while storage decisions are still flexible.",
      },
      {
        title: "Before onward sale",
        detail: "Separate questionable pieces and document what was visible at the time.",
      },
    ],
  },
  honesty: {
    eyebrow: "WHAT A PHOTOGRAPH CANNOT TELL YOU",
    title: "Clear about its limits.",
    body: "RYPA is a visual assessment tool. It does not replace laboratory testing or a qualified inspector, and it will say so when an image cannot support a reliable conclusion.",
    items: [
      "No chemical residue or contamination detection",
      "No internal damage or laboratory-level claims",
      "No guaranteed shelf-life or numerical quality score",
    ],
    cta: "Read how it works",
  },
  closing: {
    eyebrow: "START WITH A PHOTOGRAPH",
    title: "Get a clearer read on the produce in front of you.",
    description:
      "Try RYPA Free, or tell us what your operation needs and we will discuss a tailored arrangement.",
    primaryCta: "Assess produce",
    secondaryCta: "Contact the Team",
  },
} as const;

export const howItWorks = {
  eyebrow: "HOW IT WORKS",
  title: "From photograph to a decision you can explain.",
  intro:
    "RYPA uses a live AI model to analyse the image you upload together with any context you provide. Here is what happens on each side.",
  stages: [
    {
      number: "01",
      actor: "You provide",
      title: "A photograph and a little context",
      detail:
        "Choose a produce category or let RYPA identify it. Add a short note about handling or storage if it is relevant. A clear, focused photograph gives the best result.",
    },
    {
      number: "02",
      actor: "RYPA analyses",
      title: "Visible characteristics only",
      detail:
        "The AI examines the image for produce type, surface condition and visible defects. It separates direct observations from cautious inferences, and rejects images that cannot be assessed reliably.",
    },
    {
      number: "03",
      actor: "You receive",
      title: "A structured assessment",
      detail:
        "You get a plain-language summary, observations, quality concerns, possible post-harvest risks, crop-specific next steps and an explicit list of limitations.",
    },
  ],
  limitsTitle: "What RYPA will not claim",
  limits: [
    "It cannot detect chemical residues, invisible contamination or internal damage.",
    "It cannot provide laboratory results, guaranteed shelf-life or numerical quality scores.",
    "It does not replace qualified inspection where that is required.",
  ],
  image: images.harvest,
  imageAlt: "Sweet potatoes being placed into a wooden crate during harvest",
  cta: "Try an assessment",
} as const;

export const solutions = {
  eyebrow: "SOLUTIONS",
  title: "One assessment engine, different decisions.",
  intro:
    "The same photograph-based assessment supports different jobs across the produce chain. The value comes from the decision each team has to make.",
  groups: [
    {
      title: "Individual farmers",
      need: "A second set of eyes on what was harvested.",
      detail:
        "Look over produce before it is packed or sent to market, and understand which visible issues need attention first.",
      cta: "Start with RYPA Free",
      href: "/platform",
      image: images.aubergine,
      imageAlt: "Harvested aubergines held in a crate on a farm",
    },
    {
      title: "Merchants and wholesalers",
      need: "A consistent read before produce changes hands.",
      detail:
        "Check incoming produce, separate questionable pieces and share a clearer description of visible condition within your team.",
      cta: "Discuss RYPA Custom",
      href: "/contact",
      image: images.hero,
      imageAlt: "Tomatoes being sorted by hand at an outdoor market",
    },
    {
      title: "Food processors",
      need: "Structured information about incoming raw material.",
      detail:
        "Understand the visible condition of deliveries before they enter processing, and flag batches that warrant a closer inspection.",
      cta: "Discuss RYPA Custom",
      href: "/contact",
      image: images.processing,
      imageAlt: "Fruit being sorted on a processing conveyor line",
    },
    {
      title: "Exporters and aggregators",
      need: "Assessment workflows that can handle volume.",
      detail:
        "RYPA Custom is intended for larger-scale assessment, batch workflows and reporting. Talk to us about what your operation requires.",
      cta: "Contact the Team",
      href: "/contact",
      image: images.crate,
      imageAlt: "Ripe tomatoes packed in a wooden market crate",
    },
  ],
  note: "Batch workflows, advanced reports and custom reporting are part of RYPA Custom and are discussed with the team — they are not all available in the free experience.",
} as const;

export const legal = {
  privacy: {
    eyebrow: "LEGAL",
    title: "Privacy policy",
    updated: "Last updated: December 2026",
    sections: [
      {
        heading: "What we collect",
        body: [
          "When you use the free assessment, your photograph, selected produce category and any context you add are sent to our AI provider to generate the result. We do not ask you to create an account to use RYPA Free.",
          "When you submit a Custom-plan enquiry, we collect the details you enter in the form so the team can respond to you.",
        ],
      },
      {
        heading: "Cookies and usage limits",
        body: [
          "RYPA uses a signed, HTTP-only cookie to count free assessments. It contains a usage count and a timestamp, is signed on the server, and is not used for advertising or cross-site tracking.",
        ],
      },
      {
        heading: "How information is used",
        body: [
          "Photographs and context are used to produce your assessment. Enquiry details are used only to review and respond to your request. We do not sell personal information.",
        ],
      },
      {
        heading: "Limits of the assessment",
        body: [
          "An assessment is based on visible characteristics in a photograph. It is not a laboratory result and does not establish contamination, residues, internal damage or shelf-life.",
        ],
      },
      {
        heading: "Questions",
        body: [
          "For questions about this policy or your information, contact the team using the address on the contact page.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "LEGAL",
    title: "Terms of service",
    updated: "Last updated: December 2026",
    sections: [
      {
        heading: "Using RYPA",
        body: [
          "RYPA provides AI-assisted visual assessments of agricultural produce. Use the service lawfully and provide images you are entitled to submit.",
        ],
      },
      {
        heading: "Nature of results",
        body: [
          "Assessments are based on what is visible in the submitted photograph. They are informational, may be incomplete or uncertain, and are not laboratory analyses, inspection certificates or guarantees of quality, safety or shelf-life.",
        ],
        bulletIntro: "In particular, RYPA does not establish:",
        bullets: [
          "chemical residues or invisible contamination",
          "internal damage or conditions not visible in the photograph",
          "guaranteed shelf-life or scientific measurements",
        ],
      },
      {
        heading: "Free access",
        body: [
          "RYPA Free provides a limited number of assessments per browser, enforced with a signed server-side cookie. Clearing cookies or using another browser resets that allowance. More advanced access is arranged through RYPA Custom.",
        ],
      },
      {
        heading: "Custom enquiries",
        body: [
          "Submitting an enquiry does not create an agreement or a price quote. Requirements, scope and commercial terms are discussed separately with the RYPA team.",
        ],
      },
      {
        heading: "Changes",
        body: [
          "These terms may be updated as the product develops. The current version is always available on this page.",
        ],
      },
    ],
  },
} as const;
