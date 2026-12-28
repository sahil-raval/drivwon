import { useEffect, useMemo, useRef, useState } from "react";
import { useRoute } from "wouter";
import emailjs from "@emailjs/browser";
import { Check, CheckCircle2, Loader2, Lock, Moon, Send, Star, Sun } from "lucide-react";
import { Link } from "wouter";
import { useSiteSettings } from "@/features/cms/useSiteSettings";
import { imageUrl } from "@/features/cms/client";
import logoFallback from "@/assets/logo.png";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import NotFound from "@/pages/not-found";
import { questionnaires } from "./registry";
import type { Answers, Question, QuestionField, Questionnaire } from "./types";

// Same EmailJS account and template as the quote form: delivers to info@drivwon.com.
const EMAILJS = { serviceId: "service_u3pu1fh", templateId: "template_iprsgxr", publicKey: "CxnEec1ufyHm_Wdki" };
const TO_EMAIL = "info@drivwon.com";
const MAX_ANSWER = 4000;

const storageKey = (slug: string) => `drivwon-questionnaire-${slug}`;
function loadDraft(slug: string): { answers: Answers; contact: Contact } | null {
  try { return JSON.parse(window.localStorage.getItem(storageKey(slug)) || "null"); } catch { return null; }
}
function saveDraft(slug: string, value: unknown) {
  try { window.localStorage.setItem(storageKey(slug), JSON.stringify(value)); } catch { /* private mode: answers still work, just not saved */ }
}
function clearDraft(slug: string) {
  try { window.localStorage.removeItem(storageKey(slug)); } catch { /* ignore */ }
}

type Contact = { name: string; company: string; email: string; phone: string };

const isFilled = (value: string | string[] | undefined) => (Array.isArray(value) ? value.length > 0 : Boolean(value?.trim()));
const questionAnswered = (question: Question, answers: Answers) => question.fields.some((field) => isFilled(answers[field.id]));

/** One question's answer as plain text lines, e.g. "Monthly spend: $500–$2,000". */
function answerLines(question: Question, answers: Answers) {
  return question.fields.flatMap((field) => {
    const value = answers[field.id];
    if (!isFilled(value)) return [];
    const text = Array.isArray(value) ? value.join(", ") : value!.trim();
    const label = field.label ?? (field.type === "checkboxes" ? "Selected" : field.type === "select" ? "Choice" : "");
    return [label ? `${label}: ${text}` : text];
  });
}

function buildEmailText(questionnaire: Questionnaire, contact: Contact, answers: Answers) {
  let n = 0;
  const lines = [
    questionnaire.title.toUpperCase(),
    `Submitted: ${new Date().toLocaleString("en-AU", { dateStyle: "medium", timeStyle: "short" })}`,
    "",
    `Name: ${contact.name || "-"}`,
    `Company: ${contact.company || "-"}`,
    `Email: ${contact.email || "-"}`,
    `Phone: ${contact.phone || "-"}`,
  ];
  questionnaire.sections.forEach((section, sectionIndex) => {
    lines.push("", "==============================", `${sectionIndex + 1}. ${section.title.toUpperCase()}`, "==============================");
    section.questions.forEach((question) => {
      n += 1;
      const body = answerLines(question, answers);
      lines.push("", `Q${n}.${question.key ? " ★" : ""} ${question.label}`, ...(body.length ? body.map((line) => `→ ${line}`) : ["→ (no answer)"]));
    });
  });
  return lines.join("\n");
}

export default function QuestionnairePage() {
  const [, params] = useRoute("/q/:slug");
  const questionnaire = params?.slug ? questionnaires[params.slug] : undefined;
  if (!questionnaire) return <NotFound />;
  return <QuestionnaireForm questionnaire={questionnaire} />;
}

function QuestionnaireForm({ questionnaire }: { questionnaire: Questionnaire }) {
  const [answers, setAnswers] = useState<Answers>({});
  const [contact, setContact] = useState<Contact>({ name: questionnaire.contact.name ?? "", company: questionnaire.contact.company ?? "", email: "", phone: "" });
  const [keyOnly, setKeyOnly] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const startedAt = useRef(Date.now());
  const loaded = useRef(false);

  useEffect(() => {
    document.title = `${questionnaire.title} | Drivwon`;
    const draft = loadDraft(questionnaire.slug);
    if (draft) {
      setAnswers(draft.answers ?? {});
      setContact((current) => ({ ...current, ...draft.contact }));
    }
    loaded.current = true;
  }, [questionnaire]);

  useEffect(() => {
    if (loaded.current && status !== "sent") saveDraft(questionnaire.slug, { answers, contact });
  }, [answers, contact, questionnaire.slug, status]);

  const allQuestions = useMemo(() => questionnaire.sections.flatMap((section) => section.questions), [questionnaire]);
  const numberOf = useMemo(() => new Map(allQuestions.map((question, index) => [question.id, index + 1])), [allQuestions]);
  const answeredCount = allQuestions.filter((question) => questionAnswered(question, answers)).length;
  const keyQuestions = allQuestions.filter((question) => question.key);
  const keyAnswered = keyQuestions.filter((question) => questionAnswered(question, answers)).length;

  const setAnswer = (id: string, value: string | string[]) => setAnswers((current) => ({ ...current, [id]: value }));

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (!/^\S+@\S+\.\S+$/.test(contact.email.trim())) {
      setError("Please add your email address so we can confirm we received your answers.");
      document.getElementById("q-email")?.focus();
      return;
    }
    if (answeredCount === 0) {
      setError("Please answer at least one question before sending.");
      return;
    }
    if (honeypot) { setStatus("sent"); return; }
    setStatus("sending");

    const text = buildEmailText(questionnaire, contact, answers);
    const fields: Record<string, string> = { name: contact.name, company: contact.company, email: contact.email.trim(), phone: contact.phone };
    allQuestions.forEach((question) => {
      const lines = answerLines(question, answers);
      if (lines.length) fields[`Q${numberOf.get(question.id)}${question.key ? " ★" : ""}`] = lines.join(" | ").slice(0, 4900);
    });

    const [mail, store] = await Promise.allSettled([
      emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, {
        from_name: contact.name || contact.email,
        from_email: contact.email.trim(),
        company: contact.company || "Not provided",
        service: questionnaire.title,
        budget: (answers.q16_budget as string) || "Not given",
        message: text,
        to_email: TO_EMAIL,
      }, EMAILJS.publicKey),
      fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formName: questionnaire.title, leadType: "questionnaire", fields, pagePath: window.location.pathname, startedAt: startedAt.current, attribution: {} }),
      }).then((response) => { if (!response.ok) throw new Error(String(response.status)); }),
    ]);

    if (mail.status === "fulfilled" || store.status === "fulfilled") {
      if (mail.status === "rejected") console.error("[questionnaire] Email failed; answers saved to Sanity only", mail.reason);
      clearDraft(questionnaire.slug);
      setStatus("sent");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setStatus("error");
      setError("We could not send your answers. They are still saved on this device, so please try again in a minute, or email them to us using the button below.");
    }
  }

  if (status === "sent") {
    return (
      <Shell>
        <div className="rounded-3xl border border-[var(--q-line)] bg-[var(--q-surface)] p-8 text-center md:p-12">
          <CheckCircle2 className="mx-auto h-14 w-14 text-primary" aria-hidden />
          <h1 className="mt-6 text-balance font-display text-3xl font-bold text-foreground md:text-4xl">Thank you{contact.name ? `, ${contact.name.split(" ")[0]}` : ""}</h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">Your answers have been sent to Drivwon. We will use them to prepare for our meeting and your 90-day growth plan.</p>
          <p className="mt-8 text-sm text-muted-foreground">{questionnaire.signOff} · <a className="text-primary hover:underline" href={`mailto:${TO_EMAIL}`}>{TO_EMAIL}</a></p>
        </div>
      </Shell>
    );
  }

  const mailtoHref = `mailto:${TO_EMAIL}?subject=${encodeURIComponent(questionnaire.title)}&body=${encodeURIComponent(buildEmailText(questionnaire, contact, answers).slice(0, 1800))}`;

  return (
    <Shell>
      <header>
        <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[.12em] text-primary"><Lock className="h-3.5 w-3.5" aria-hidden />Private questionnaire</p>
        <h1 className="mt-5 text-balance font-display text-[2.15rem] font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl">{questionnaire.title}</h1>
        <p className="mt-3 text-sm font-medium text-muted-foreground">{questionnaire.preparedFor}</p>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          {questionnaire.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        {questionnaire.shortOnTime && (
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-primary/25 bg-primary/[.07] p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2.5 font-medium text-foreground"><Star className="mt-0.5 h-5 w-5 flex-shrink-0 fill-primary text-primary" aria-hidden />{questionnaire.shortOnTime}</p>
            <button type="button" onClick={() => setKeyOnly((value) => !value)} aria-pressed={keyOnly} className={cn("inline-flex flex-shrink-0 items-center justify-center rounded-full border px-4 py-2 text-sm font-semibold transition", keyOnly ? "border-primary bg-primary text-white" : "border-[var(--q-line-strong)] text-foreground hover:border-primary hover:text-primary")}>
              {keyOnly ? "Show all questions" : "Show only ★ questions"}
            </button>
          </div>
        )}
      </header>

      {questionnaire.vision && !keyOnly && (
        <section className="mt-10 rounded-3xl border border-[var(--q-line)] bg-gradient-to-br from-primary/[.12] to-transparent p-6 md:p-8" aria-labelledby="q-vision">
          <h2 id="q-vision" className="font-display text-2xl font-bold text-foreground md:text-3xl">{questionnaire.vision.heading}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{questionnaire.vision.body}</p>
          <ul className="mt-5 space-y-3">
            {questionnaire.vision.points.map(([label, text]) => (
              <li key={label} className="flex gap-3 leading-relaxed text-muted-foreground"><Check className="mt-1 h-4 w-4 flex-shrink-0 text-primary" aria-hidden /><span><strong className="font-semibold text-foreground">{label}:</strong> {text}</span></li>
            ))}
          </ul>
          {questionnaire.vision.footnote && <p className="mt-5 text-sm italic text-muted-foreground">{questionnaire.vision.footnote}</p>}
        </section>
      )}

      <form onSubmit={submit} noValidate autoComplete="off" className="mt-10 space-y-8">
        <section className={card} aria-labelledby="q-details">
          <h2 id="q-details" className="font-display text-xl font-bold text-foreground md:text-2xl">Your details</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <TextInput id="q-name" label="Name" value={contact.name} onChange={(name) => setContact({ ...contact, name })} autoComplete="name" />
            <TextInput id="q-company" label="Company" value={contact.company} onChange={(company) => setContact({ ...contact, company })} autoComplete="organization" />
            <TextInput id="q-email" label="Email" required type="email" value={contact.email} onChange={(email) => setContact({ ...contact, email })} autoComplete="email" />
            <TextInput id="q-phone" label="Phone (optional)" type="tel" value={contact.phone} onChange={(phone) => setContact({ ...contact, phone })} autoComplete="tel" />
          </div>
          <div className="hidden" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} /></label></div>
        </section>

        {questionnaire.sections.map((section, sectionIndex) => {
          const visible = section.questions.filter((question) => !keyOnly || question.key);
          if (!visible.length) return null;
          return (
            <section key={section.title} className={card} aria-labelledby={`q-section-${sectionIndex}`}>
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">Section {sectionIndex + 1} of {questionnaire.sections.length}</p>
              <h2 id={`q-section-${sectionIndex}`} className="mt-2 font-display text-2xl font-bold text-foreground md:text-3xl">{section.title}</h2>
              {section.note && !keyOnly && (
                <p className="mt-4 border-l-2 border-primary/60 pl-4 text-sm leading-relaxed text-muted-foreground md:text-base"><span className="font-semibold text-foreground">{section.noteLabel}:</span> {section.note}</p>
              )}
              <div className="mt-6 space-y-8">
                {visible.map((question) => (
                  <QuestionBlock key={question.id} number={numberOf.get(question.id)!} question={question} answers={answers} setAnswer={setAnswer} />
                ))}
              </div>
            </section>
          );
        })}

        <section className={card} aria-labelledby="q-next">
          <h2 id="q-next" className="font-display text-2xl font-bold text-foreground md:text-3xl">What you will get from Drivwon</h2>
          <ol className="mt-5 space-y-3">
            {questionnaire.whatYouGet.map((item, index) => (
              <li key={item} className="flex gap-3 leading-relaxed text-muted-foreground"><span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">{index + 1}</span><span>{item}</span></li>
            ))}
          </ol>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"><Lock className="h-4 w-4 text-primary" aria-hidden />{questionnaire.privacy}</p>
          <p className="mt-2 text-sm text-muted-foreground">{questionnaire.signOff} · <a className="text-primary hover:underline" href={`mailto:${TO_EMAIL}`}>{TO_EMAIL}</a></p>
        </section>

        <div className="sticky bottom-0 z-30 -mx-6 border-t border-[var(--q-line)] bg-[var(--q-page)]/95 px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 backdrop-blur md:static md:mx-0 md:rounded-3xl md:border md:bg-[var(--q-surface)] md:p-6">
          {error && <p role="alert" className="mb-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">{error}</p>}
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0 text-sm">
              <p className="font-semibold text-foreground">{answeredCount} of {allQuestions.length} answered</p>
              <p className="text-muted-foreground">★ {keyAnswered} of {keyQuestions.length} · saved on this device</p>
            </div>
            <button type="submit" disabled={status === "sending"} className="inline-flex flex-shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary/90 disabled:opacity-60 md:px-7">
              {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
              {status === "sending" ? "Sending…" : "Send answers"}
            </button>
          </div>
          {status === "error" && <a href={mailtoHref} className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">Email my answers instead</a>}
        </div>
      </form>
    </Shell>
  );
}

const card = "rounded-3xl border border-[var(--q-line)] bg-[var(--q-surface)] p-6 shadow-[var(--q-shadow)] md:p-8";

type Mode = "day" | "night";
const MODE_KEY = "drivwon-questionnaire-mode";

/** Day mode is the default. ?mode=night or ?mode=day in the link wins; the last choice is remembered. */
function useMode(): [Mode, (mode: Mode) => void] {
  const [mode, setMode] = useState<Mode>(() => {
    try {
      const fromLink = new URLSearchParams(window.location.search).get("mode");
      if (fromLink === "night" || fromLink === "day") return fromLink;
      const saved = window.localStorage.getItem(MODE_KEY);
      if (saved === "night" || saved === "day") return saved;
    } catch { /* ignore */ }
    return "day";
  });
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("q-day", mode === "day");
    const meta = document.querySelector('meta[name="theme-color"]');
    const previous = meta?.getAttribute("content");
    meta?.setAttribute("content", mode === "day" ? "#ffffff" : "#09090b");
    try { window.localStorage.setItem(MODE_KEY, mode); } catch { /* ignore */ }
    return () => { root.classList.remove("q-day"); if (meta && previous) meta.setAttribute("content", previous); };
  }, [mode]);
  return [mode, setMode];
}

function Shell({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useMode();
  const settings = useSiteSettings();
  const logo = imageUrl(settings?.logo, 360) || logoFallback;
  const day = mode === "day";
  return (
    <div className="q-page min-h-screen bg-[var(--q-page)] text-foreground transition-colors">
      <header className="sticky top-0 z-40 border-b border-[var(--q-line)] bg-[var(--q-page)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-6 md:h-20">
          <Link href="/" aria-label="Drivwon home"><img src={logo} alt={settings?.logo?.alt || "Drivwon"} width={140} height={32} className={cn("h-7 w-auto md:h-8", day && "brightness-0")} /></Link>
          <button type="button" onClick={() => setMode(day ? "night" : "day")} aria-label={day ? "Switch to night mode" : "Switch to day mode"} className="inline-flex items-center gap-2 rounded-full border border-[var(--q-line-strong)] bg-[var(--q-surface)] px-4 py-2 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary">
            {day ? <Moon className="h-4 w-4" aria-hidden /> : <Sun className="h-4 w-4" aria-hidden />}
            {day ? "Night mode" : "Day mode"}
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 pb-16 pt-10 md:pb-24 md:pt-16">{children}</main>
      <footer className="border-t border-[var(--q-line)] py-8 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Drivwon · Geelong, Victoria</footer>
    </div>
  );
}

function TextInput({ id, label, value, onChange, required, type = "text", autoComplete }: { id: string; label: string; value: string; onChange: (value: string) => void; required?: boolean; type?: string; autoComplete?: string }) {
  return (
    <label htmlFor={id} className="block">
      <span className="mb-2 block text-sm font-medium text-foreground">{label}{required && <span className="text-primary"> *</span>}</span>
      <Input id={id} type={type} value={value} required={required} autoComplete={autoComplete} onChange={(event) => onChange(event.target.value)} className="h-12 rounded-xl border-[var(--q-line)] bg-[var(--q-field)] text-base" />
    </label>
  );
}

function QuestionBlock({ number, question, answers, setAnswer }: { number: number; question: Question; answers: Answers; setAnswer: (id: string, value: string | string[]) => void }) {
  const done = questionAnswered(question, answers);
  const labelId = `${question.id}-label`;
  return (
    <div role="group" aria-labelledby={labelId}>
      <p id={labelId} className="flex gap-3 text-base font-semibold leading-snug text-foreground md:text-lg">
        <span className={cn("mt-0.5 flex h-7 min-w-[2.25rem] flex-shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold transition", done ? "bg-primary text-white" : "bg-foreground/10 text-foreground/70")}>Q{number}</span>
        <span>{question.key && <Star className="mr-1.5 inline h-4 w-4 -translate-y-0.5 fill-primary text-primary" aria-label="Key question" />}{question.label}</span>
      </p>
      <div className="mt-4 space-y-4 md:pl-12">
        {question.fields.some((field) => field.type === "select") && (
          <div className="grid gap-4 sm:grid-cols-2">
            {question.fields.filter((field): field is Extract<QuestionField, { type: "select" }> => field.type === "select").map((field) => (
              <SelectField key={field.id} field={field} value={(answers[field.id] as string) ?? ""} onChange={(value) => setAnswer(field.id, value)} />
            ))}
          </div>
        )}
        {question.fields.filter((field) => field.type !== "select").map((field) => <FieldInput key={field.id} field={field} answers={answers} setAnswer={setAnswer} />)}
      </div>
    </div>
  );
}

function SelectField({ field, value, onChange }: { field: Extract<QuestionField, { type: "select" }>; value: string; onChange: (value: string) => void }) {
  return (
    <div>
      {field.label && <label htmlFor={field.id} className="mb-2 block text-sm font-medium text-muted-foreground">{field.label}</label>}
      <Select value={value || undefined} onValueChange={(next) => { if (next) onChange(next); }}>
        <SelectTrigger id={field.id} className="h-12 rounded-xl border-[var(--q-line)] bg-[var(--q-field)] text-base text-foreground data-[placeholder]:text-muted-foreground"><SelectValue placeholder="Choose one" /></SelectTrigger>
        <SelectContent>{field.options.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}</SelectContent>
      </Select>
      {value && <button type="button" onClick={() => onChange("")} className="mt-1.5 text-xs text-muted-foreground hover:text-primary">Clear</button>}
    </div>
  );
}

function FieldInput({ field, answers, setAnswer }: { field: QuestionField; answers: Answers; setAnswer: (id: string, value: string | string[]) => void }) {
  if (field.type === "checkboxes") {
    const selected = (answers[field.id] as string[] | undefined) ?? [];
    const toggle = (option: string) => setAnswer(field.id, selected.includes(option) ? selected.filter((item) => item !== option) : [...selected, option]);
    return (
      <fieldset>
        <legend className="mb-2 text-sm font-medium text-muted-foreground">{field.label ?? "Tick all that apply"}</legend>
        <div className="flex flex-wrap gap-2">
          {field.options.map((option) => {
            const checked = selected.includes(option);
            return (
              <label key={option} className={cn("inline-flex cursor-pointer select-none items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition focus-within:ring-2 focus-within:ring-primary", checked ? "border-primary bg-primary/15 text-foreground" : "border-[var(--q-line)] bg-[var(--q-surface)] text-muted-foreground hover:border-foreground/25 hover:text-foreground")}>
                <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggle(option)} />
                <span className={cn("flex h-4 w-4 items-center justify-center rounded border", checked ? "border-primary bg-primary" : "border-[var(--q-line-strong)]")} aria-hidden>{checked && <Check className="h-3 w-3 text-white" />}</span>
                {option}
              </label>
            );
          })}
        </div>
      </fieldset>
    );
  }
  const value = (answers[field.id] as string) ?? "";
  if (field.type === "text") {
    return <Input aria-label={field.label ?? "Answer"} placeholder={field.placeholder ?? "Your answer"} value={value} maxLength={MAX_ANSWER} onChange={(event) => setAnswer(field.id, event.target.value)} className="h-12 rounded-xl border-[var(--q-line)] bg-[var(--q-field)] text-base" />;
  }
  if (field.type === "textarea") {
    return (
      <div>
        {field.label && <label htmlFor={`${field.id}-text`} className="mb-2 block text-sm font-medium text-muted-foreground">{field.label}</label>}
        <Textarea id={`${field.id}-text`} aria-label={field.label ?? field.placeholder ?? "Your answer"} rows={field.rows ?? 4} placeholder={field.placeholder ?? "Your answer"} value={value} maxLength={MAX_ANSWER} onChange={(event) => setAnswer(field.id, event.target.value)} className="min-h-0 resize-y rounded-xl border-[var(--q-line)] bg-[var(--q-field)] text-base leading-relaxed" />
      </div>
    );
  }
  return null;
}
