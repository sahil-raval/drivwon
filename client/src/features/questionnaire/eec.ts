import type { Questionnaire } from "./types";

/** EEC Procurement Group: business growth questionnaire (from "EEC business growth questionnaire", 28 Dec 2026). */
export const eecQuestionnaire: Questionnaire = {
  slug: "eec-growth-questionnaire",
  title: "EEC business growth questionnaire",
  preparedFor: "Prepared by Drivwon for Sean Callahan, EEC Procurement Group",
  contact: { name: "Sean Callahan", company: "EEC Procurement Group" },
  intro: [
    "Hi Sean, at Drivwon we help companies grow. We start with the business, not with ads or a website, because marketing only works when it supports the right goal.",
    "We have already looked at EEC’s website, market and competitors. These questions cover what only you can tell us. Short answers and rough figures are fine, and you can skip anything you would rather discuss in person.",
  ],
  shortOnTime: "Short on time? Just answer the five marked ★.",
  vision: {
    heading: "Where we think EEC can go",
    body: "EEC already brings waste, cleaning, washroom and energy together, with one account manager and one invoice. We see the next step as making EEC the first name Victorian multi-site businesses think of when they want all of it handled by one team.",
    points: [
      ["Your advantage", "EEC offers all four services. Few of the competitors we looked at offer cleaning and energy together with waste, but your main homepage headline only talks about waste and recycling."],
      ["The goal", "ongoing work with multi-site clients, not one-off jobs."],
      ["The starting point", "what your best clients already value about EEC."],
    ],
    footnote: "This is our early view from the outside. Your answers will show us what is right, what is wrong and what to do first.",
  },
  sections: [
    {
      title: "Where you want to go",
      noteLabel: "Our thinking",
      note: "More sales is not always better growth. Ten small jobs can take more of your time than one multi-site contract, and leave you with less. So we start with the business you want, then work back.",
      questions: [
        { id: "q1", key: true, label: "If 2027 goes really well, what does EEC look like by December? Think about sales, number of clients, team size and your own workload.", fields: [{ type: "textarea", id: "q1" }] },
        { id: "q2", label: "What is holding EEC back from growing faster right now?", fields: [
          { type: "checkboxes", id: "q2_reasons", options: ["Not enough leads", "Quotes not turning into clients", "Tight margins", "Not enough staff or partners", "Not enough of my time", "Something else"] },
          { type: "textarea", id: "q2", placeholder: "Tell us more (optional)" },
        ] },
      ],
    },
    {
      title: "Your best clients",
      noteLabel: "What we noticed",
      note: "One of your Google reviews mentions your work for a client’s museums, and Hockey Geelong said in 2025 that EEC collects its rubbish and recycling every week. Venues and multi-site groups could be a strong market for you. Your numbers will show if that is right.",
      questions: [
        { id: "q3", key: true, label: "Which five clients are the most profitable, and what do they have in common? For example industry, size, location or services used.", fields: [{ type: "textarea", id: "q3" }] },
        { id: "q4", key: true, label: "How many of your clients use two or more services?", fields: [{ type: "select", id: "q4", options: ["None", "A few", "About half", "Most"] }] },
        { id: "q5", label: "Roughly what does a typical ongoing client spend with EEC each month, and how long do they usually stay? A rough range is fine.", fields: [
          { type: "select", id: "q5_spend", label: "Monthly spend", options: ["Under $500", "$500–$2,000", "$2,000–$5,000", "Over $5,000", "Rather discuss in person"] },
          { type: "select", id: "q5_stay", label: "How long they stay", options: ["Under 1 year", "1–3 years", "Over 3 years"] },
        ] },
      ],
    },
    {
      title: "Services and delivery",
      noteLabel: "Our thinking",
      note: "Your next sale may already be a client. Someone who trusts you with their waste is usually easier to win for cleaning or washroom than a stranger. But delivery has to be ready before we push for more work.",
      questions: [
        { id: "q6", label: "Which service makes the best margin, and which one would you most like to grow? Waste, cleaning, washroom or energy.", fields: [
          { type: "select", id: "q6_margin", label: "Best margin", options: ["Waste", "Cleaning", "Washroom", "Energy", "Not sure"] },
          { type: "select", id: "q6_grow", label: "Most want to grow", options: ["Waste", "Cleaning", "Washroom", "Energy", "Not sure"] },
          { type: "textarea", id: "q6", placeholder: "Anything to add (optional)", rows: 2 },
        ] },
        { id: "q7", label: "Who does the work on the ground for each service? Your own team, partner companies, or a mix.", fields: [
          ...(["Waste", "Cleaning", "Washroom", "Energy"] as const).map((service) => ({ type: "select" as const, id: `q7_${service.toLowerCase()}`, label: service, options: ["Own team", "Partner companies", "A mix", "Not offered yet"] })),
          { type: "textarea", id: "q7", placeholder: "Anything to add (optional)", rows: 2 },
        ] },
        { id: "q8", label: "If you won 10 new sites next month, what would come under pressure first?", fields: [{ type: "textarea", id: "q8" }] },
      ],
    },
    {
      title: "Winning new contracts",
      noteLabel: "What we noticed",
      note: "“No lock-in contracts” is a good promise, but at least one national competitor, Waster, says the same. Cleanaway also offers one point of contact and one invoice, but for its waste services. Your edge is putting waste, cleaning, washroom and energy together. We want to know what really wins you the job.",
      questions: [
        { id: "q9", key: true, label: "Where did your last five new clients come from? For example referrals, direct sales, Google, ads or existing contacts.", fields: [
          { type: "checkboxes", id: "q9_sources", options: ["Referrals", "Direct sales", "Google", "Ads", "Existing contacts", "Tenders", "Something else"] },
          { type: "textarea", id: "q9", placeholder: "Which clients came from where?" },
        ] },
        { id: "q10", label: "Out of every 10 quotes, how many do you win? When you lose one, who gets the job and why?", fields: [
          { type: "select", id: "q10_rate", label: "Quotes won out of 10", options: ["0–1", "2–3", "4–5", "6–7", "8–10", "Not sure"] },
          { type: "textarea", id: "q10", placeholder: "Who wins when you lose, and why?" },
        ] },
        { id: "q11", label: "Which industries and areas do you want more work in? Do you see Geelong or Melbourne as your main base?", fields: [
          { type: "select", id: "q11_base", label: "Main base", options: ["Geelong", "Melbourne", "Both equally", "Not sure yet"] },
          { type: "textarea", id: "q11", placeholder: "Industries and areas you want more work in" },
        ] },
        { id: "q12", label: "What could you show a larger client today?", fields: [
          { type: "checkboxes", id: "q12_proof", options: ["Insurance", "Licences", "Safety documents", "Client stories", "Service reports"] },
          { type: "textarea", id: "q12", placeholder: "Anything else (optional)", rows: 2 },
        ] },
      ],
    },
    {
      title: "Brand and marketing",
      noteLabel: "What we noticed",
      note: "Your homepage leads with waste in Melbourne, but you offer much more, and you have real ties in Geelong. A new visitor could miss your biggest strengths. Your clients’ own words will help us fix that.",
      questions: [
        { id: "q13", label: "When a happy client recommends EEC, what do they say about you?", fields: [{ type: "textarea", id: "q13" }] },
        { id: "q14", label: "What marketing do you pay for now, roughly how much per month, and what work has it brought in? Please include ad spend and any agency fees.", fields: [
          { type: "select", id: "q14_spend", label: "Total per month", options: ["Nothing", "Under $500", "$500–$2,000", "$2,000–$5,000", "Over $5,000", "Rather discuss in person"] },
          { type: "textarea", id: "q14", placeholder: "What you pay for and what it has brought in" },
        ] },
      ],
    },
    {
      title: "Systems and time",
      noteLabel: "Our thinking",
      note: "One invoice is simple for your client, but it can mean more work behind the scenes. Quotes, supplier bills and contract end dates are often good places to save time with simple automation.",
      questions: [
        { id: "q15", label: "Which systems do you use to run EEC, and which manual job wastes the most time each week? For example quoting, scheduling, invoicing, reporting or following up leads.", fields: [
          { type: "select", id: "q15_task", label: "Biggest time waster", options: ["Quoting", "Scheduling", "Invoicing", "Reporting", "Following up leads", "Supplier bills", "Contract renewals", "Something else"] },
          { type: "textarea", id: "q15", placeholder: "Systems you use (e.g. Xero, MYOB, spreadsheets, CRM) and the job that takes the most time" },
        ] },
      ],
    },
    {
      title: "The next step",
      noteLabel: "Our thinking",
      note: "Doing ten things at once usually means none get finished. We would pick one clear win, measure it, then build on it.",
      questions: [
        { id: "q16", key: true, label: "If we could fix only one thing in the next 90 days, what would make the biggest difference to EEC? What time and budget could you put behind it?", fields: [
          { type: "textarea", id: "q16", placeholder: "The one thing to fix first" },
          { type: "select", id: "q16_time", label: "Your time per week", options: ["Under 1 hour", "1–2 hours", "2–5 hours", "More than 5 hours"] },
          { type: "select", id: "q16_budget", label: "Budget for 90 days", options: ["Under $2,000", "$2,000–$5,000", "$5,000–$10,000", "Over $10,000", "Rather discuss in person"] },
        ] },
      ],
    },
  ],
  whatYouGet: [
    "At our meeting: what we found about EEC’s market and competitors, and where we see the best openings.",
    "After our meeting: a one-page 90-day growth plan built from your answers, with clear priorities and how we will measure them.",
    "Always: a straight answer. If something is not worth your money, we will tell you.",
  ],
  privacy: "Your answers stay private and are only used to prepare your plan.",
  signOff: "Sahil Raval, Drivwon",
};
