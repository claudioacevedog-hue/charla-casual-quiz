export type QuestionType = "single" | "multi";

export interface QuestionOption {
  value: string;
  label: string;
  icon: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  section: string;
  title: string;
  subtitle?: string;
  options: QuestionOption[];
}

export interface Interstitial {
  id: string;
  kind: "interstitial";
  section: string;
  quote: string;
  author: string;
}

export type FlowStep = Question | Interstitial;

export type Answers = Record<string, string[]>;
