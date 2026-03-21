export type ChecklistItem = {
  title: string;
  category: "Accessibility" | "Mobile";
  status: "pass" | "risk";
  detail: string;
};

export type Suggestion = {
  title: string;
  detail: string;
};

export type PageSnapshot = {
  normalizedUrl: string;
  pageTitle: string | null;
  pageDescription: string | null;
  primaryHeading: string | null;
  secondaryHeadings: string[];
  callToActions: string[];
  paragraphSamples: string[];
  lang: string | null;
  hasViewport: boolean;
  navLinkCount: number;
  imageCount: number;
  missingAltCount: number;
  bodyWordCount: number;
  h1WordCount: number;
};

export type ReviewPack = {
  summary: string;
  hierarchyCritique: {
    verdict: string;
    observations: string[];
    inference: string;
  };
  checklist: ChecklistItem[];
  suggestions: Suggestion[];
  score: {
    value: number;
    label: string;
    explanation: string;
  };
  signals: {
    pageTitle: string | null;
    primaryHeading: string | null;
    callToActions: string[];
  };
};
