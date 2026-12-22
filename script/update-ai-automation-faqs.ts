/**
 * Replaces ONLY the FAQ list on the "AI Automation Geelong" service page in Sanity.
 * Nothing else on that page (or any other page) is changed.
 *
 *   npm run sanity:faqs:ai            → shows what will change (no changes)
 *   npm run sanity:faqs:ai -- --yes   → does it (published page + draft, if one exists)
 */
import "../server/env";
import { randomUUID } from "node:crypto";
import { createClient } from "@sanity/client";
import { aiAutomationFaqs } from "./content/ai-automation-faqs";

const apply = process.argv.includes("--yes");
const token = process.env.SANITY_WRITE_TOKEN || process.env.SANITY_LEADS_TOKEN;
if (!token) {
  console.error("\nNo Sanity token found. Add SANITY_WRITE_TOKEN=sk... (Editor) to .env or .env.local in this folder.\n");
  process.exit(1);
}
const client = createClient({ projectId: process.env.SANITY_PROJECT_ID || "v6luawxh", dataset: process.env.SANITY_DATASET || "production", apiVersion: "2026-10-12", token, useCdn: false, perspective: "raw" });

const ids = ["service-ai-automation", "drafts.service-ai-automation"];
const docs: Array<{ _id: string; title?: string; faqs?: unknown[] }> = await client.fetch(`*[_id in $ids]{_id, title, faqs}`, { ids });
if (!docs.length) {
  console.error("\nThe AI automation service page (service-ai-automation) was not found in Sanity. Run `npm run sanity:seed` first.\n");
  process.exit(1);
}

const faqs = aiAutomationFaqs.map(([question, answer]) => ({ _key: randomUUID().slice(0, 12), _type: "qa", question, answer }));
for (const doc of docs) console.log(`${doc._id} (${doc.title ?? "untitled"}): ${doc.faqs?.length ?? 0} FAQs → ${faqs.length} FAQs`);

if (!apply) {
  console.log("\nPreview only. Run again with -- --yes to save.\n");
  process.exit(0);
}
const tx = client.transaction();
for (const doc of docs) tx.patch(doc._id, (patch) => patch.set({ faqs }));
await tx.commit();
console.log(`\nDone. ${faqs.length} FAQs saved. The live page updates within about a minute.\n`);
