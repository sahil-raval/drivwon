import type { Questionnaire } from "./types";
import { eecQuestionnaire } from "./eec";

/**
 * Private questionnaires, served at /q/<slug>. Not linked anywhere, not in the sitemap, always noindex.
 * To add one: copy eec.ts, change the slug and questions, and add it here.
 */
export const questionnaires: Record<string, Questionnaire> = {
  [eecQuestionnaire.slug]: eecQuestionnaire,
};
