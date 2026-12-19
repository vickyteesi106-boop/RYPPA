/**
 * Central access configuration. The free allowance is enforced server-side
 * with a signed cookie (see lib/usage.ts). RYPPA Custom has no published price
 * and no checkout: enquiries are reviewed by the team.
 */
export const access = {
  free: {
    name: "RYPPA Free",
    assessmentLimit: 3,
    headline: "See what RYPPA can see.",
    description:
      "Assess a limited number of produce photographs and get a structured, plain-language result you can act on.",
    features: [
      "Basic produce identification",
      "Visible defect and condition observations",
      "Practical handling and storage guidance",
      "Selected produce categories",
    ],
    cta: "Start an assessment",
    href: "/platform",
  },
  custom: {
    name: "RYPPA Custom",
    nameShort: "Custom",
    headline: "Built around your operation.",
    description:
      "For teams that need higher allowances, batch workflows, custom reporting and direct support from the RYPPA team.",
    capabilities: [
      "Higher assessment allowances",
      "Advanced assessment reports",
      "Batch and inventory assessment workflows",
      "Custom reporting and business insights",
      "Dedicated onboarding and consultation",
    ],
    cta: "Contact the Team",
    href: "/contact",
  },
} as const;

export const FAQ = [
  {
    question: "Can RYPPA tell if produce is chemically contaminated?",
    answer:
      "No. RYPPA analyses visible characteristics in a photograph. It cannot detect chemical residues, invisible contamination, internal damage or laboratory-level conditions. Those require proper testing or inspection.",
  },
  {
    question: "Does an assessment replace a professional inspector?",
    answer:
      "No. An assessment helps you understand what is visible and decide what to do next. For high-value batches, export requirements or suspected serious defects, a qualified agricultural inspector should still examine the produce.",
  },
  {
    question: "What does RYPPA Free include?",
    answer:
      `RYPPA Free includes ${access.free.assessmentLimit} real AI assessments, basic produce identification, visible condition observations and practical handling guidance for selected produce categories. It is available directly on the platform.`,
  },
  {
    question: "How is RYPPA Custom priced?",
    answer:
      "There is no fixed published price or checkout. Tell us what you handle and what you need, and the RYPPA team will discuss requirements and provide a tailored proposal.",
  },
  {
    question: "What makes a good assessment photograph?",
    answer:
      "Use a clear, well-lit photo of the actual produce, with the surface you want examined in focus. Include several pieces where possible, and avoid heavy filters, blur or obstructions. RYPPA will say when an image is too poor to assess reliably.",
  },
  {
    question: "Which produce can RYPPA assess?",
    answer:
      "RYPPA is designed for fruits, vegetables, roots, tubers, grains and pulses. Support varies by category, and the system will say when an image does not show recognised agricultural produce.",
  },
] as const;
