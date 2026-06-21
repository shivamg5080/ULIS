import type { DesiredOutcome, UserRole } from "@/lib/types";

export const PROMPT_CHIPS = [
  "My in-laws are demanding money repeatedly.",
  "My jewelry has not been returned.",
  "I have been falsely accused in a dowry case.",
  "My parents have also been named in the complaint.",
  "I want to know what evidence is needed.",
];

export const ROLES: UserRole[] = [
  "Complainant",
  "Accused",
  "Family Member",
  "Lawyer",
  "Researcher",
];

export const DESIRED_OUTCOMES: DesiredOutcome[] = [
  "Understand case",
  "Prepare evidence",
  "Find similar cases",
  "Prepare for lawyer consultation",
  "Explore settlement",
];

export const STATES = [
  "Delhi",
  "Maharashtra",
  "Karnataka",
  "Tamil Nadu",
  "Uttar Pradesh",
  "Punjab",
  "Haryana",
  "Rajasthan",
  "Gujarat",
  "West Bengal",
  "Madhya Pradesh",
  "Bihar",
  "Telangana",
  "Kerala",
  "Other / Not sure",
];

export const EVIDENCE_OPTIONS = [
  "WhatsApp messages",
  "SMS",
  "Emails",
  "Call recordings",
  "Bank transfers",
  "Gift/jewelry bills",
  "Marriage photos",
  "Witness statements",
  "Medical records",
  "Police complaint copy",
  "Legal notice",
  "Timeline of incidents",
];

/** Loading step shown while masking PII (Analyze → Privacy). */
export const MASK_STEPS = ["Masking personal information"];

/** Loading steps shown after privacy confirmation (Privacy → Results). */
export const ANALYSIS_STEPS = [
  "Understanding legal issue",
  "Finding similar judgments",
  "Ranking relevance",
  "Extracting legal clues",
  "Finding preparation gaps",
  "Building report",
];

/** Voice mock fallback used when the browser has no Speech Recognition. */
export const VOICE_MOCK_TEXT =
  "My husband and in-laws are demanding 5 lakh from my parents. They threaten me regularly and send WhatsApp messages asking for money. I have witnesses who know about this.";
