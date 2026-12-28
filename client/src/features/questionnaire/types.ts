export type QuestionField =
  | { type: "textarea"; id: string; label?: string; placeholder?: string; rows?: number }
  | { type: "text"; id: string; label?: string; placeholder?: string }
  | { type: "select"; id: string; label?: string; options: string[] }
  | { type: "checkboxes"; id: string; label?: string; options: string[] };

export type Question = { id: string; label: string; key?: boolean; fields: QuestionField[] };

export type QuestionnaireSection = { title: string; noteLabel?: string; note?: string; questions: Question[] };

export type Questionnaire = {
  slug: string;
  title: string;
  preparedFor: string;
  contact: { name?: string; company?: string };
  intro: string[];
  shortOnTime?: string;
  vision?: { heading: string; body: string; points: Array<[string, string]>; footnote?: string };
  sections: QuestionnaireSection[];
  whatYouGet: string[];
  privacy: string;
  signOff: string;
};

export type Answers = Record<string, string | string[]>;
