import { z } from "zod";

export const produceGroups = [
  {
    label: "Let RYPPA identify it",
    options: [{ value: "auto", label: "Identify from the photograph" }],
  },
  {
    label: "Fruit and vegetables",
    options: [
      { value: "tomato", label: "Tomatoes" },
      { value: "pepper", label: "Peppers / chilli" },
      { value: "onion", label: "Onions" },
      { value: "citrus", label: "Citrus" },
      { value: "banana", label: "Bananas / plantain" },
      { value: "mango", label: "Mangoes" },
      { value: "other-fruit", label: "Other fruit" },
      { value: "other-vegetable", label: "Other vegetables" },
    ],
  },
  {
    label: "Roots, tubers and field crops",
    options: [
      { value: "potato", label: "Potatoes" },
      { value: "sweet-potato", label: "Sweet potatoes" },
      { value: "cassava", label: "Cassava" },
      { value: "maize", label: "Maize" },
      { value: "rice", label: "Rice (milled or paddy)" },
      { value: "beans", label: "Beans / pulses" },
    ],
  },
] as const;

export const produceValues = produceGroups.flatMap((group) =>
  group.options.map((option) => option.value),
);

export const allowedImageTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
export const MAX_CONTEXT_LENGTH = 500;

export const statusSchema = z.enum(["assessed", "unassessable"]);
export const conditionSchema = z.enum([
  "sound",
  "minor-issues",
  "significant-issues",
  "unclear",
]);
export const strengthSchema = z.enum(["visible", "possible"]);
export const recommendationCategorySchema = z.enum([
  "handling",
  "storage",
  "sorting",
  "inspection",
]);

export const assessmentSchema = z.object({
  status: statusSchema,
  produce: z.string().trim().max(120).default(""),
  condition: conditionSchema,
  summary: z.string().trim().min(1).max(1200),
  observations: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(140),
        detail: z.string().trim().min(1).max(600),
        basis: z.enum(["visible", "inferred"]),
      }),
    )
    .max(6)
    .default([]),
  qualityConcerns: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(140),
        explanation: z.string().trim().min(1).max(600),
        strength: strengthSchema,
      }),
    )
    .max(6)
    .default([]),
  postHarvestRisks: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(140),
        explanation: z.string().trim().min(1).max(600),
        strength: strengthSchema,
      }),
    )
    .max(5)
    .default([]),
  recommendations: z
    .array(
      z.object({
        category: recommendationCategorySchema,
        title: z.string().trim().min(1).max(140),
        detail: z.string().trim().min(1).max(600),
      }),
    )
    .max(6)
    .default([]),
  limitations: z.array(z.string().trim().min(1).max(400)).max(6).default([]),
  professionalInspection: z.enum(["advised", "not-indicated", "unclear"]),
});

export type AssessmentResult = z.infer<typeof assessmentSchema>;
export type Condition = z.infer<typeof conditionSchema>;
export type Strength = z.infer<typeof strengthSchema>;
export type RecommendationCategory = z.infer<
  typeof recommendationCategorySchema
>;

export const conditionLabels: Record<Condition, string> = {
  sound: "No significant visible issues",
  "minor-issues": "Minor visible issues",
  "significant-issues": "Significant visible issues",
  unclear: "Not reliably established",
};

export const strengthLabels: Record<Strength, string> = {
  visible: "Visible in the photograph",
  possible: "Possible — not confirmed",
};

export const recommendationLabels: Record<RecommendationCategory, string> = {
  handling: "Handling",
  storage: "Storage",
  sorting: "Sorting",
  inspection: "Further inspection",
};

export const inspectionLabels = {
  advised: "Professional inspection advised",
  "not-indicated": "No immediate need indicated",
  unclear: "Cannot be determined from this photograph",
} as const;
