// "AI Company Geelong" pillar page (Dec 2026).
// Layout ideas taken from strong city-focused AI company pages: one-stop partner pitch, services,
// business value, industries, why us, privacy, process, ways to work, areas served, long FAQ, repeated CTA.
// All text is Drivwon's own. Rules: plain English, no prices, no invented numbers, clients or awards.

type H = {
  add: (doc: any) => any;
  page: (id: string, title: string, slugValue: string, sections: any[], seoFields: Record<string, any>, extra?: Record<string, any>) => any;
  sec: (type: string, fields: Record<string, any>, settings?: Record<string, any>) => any;
  feature: (icon: string, title: string, body: string, extra?: Record<string, any>) => any;
  step: (title: string, body: string, bullets?: string[], duration?: string) => any;
  ref: (id: string) => any;
  refOne: (id: string) => any;
  entity: (name: string, type: string, sameAs?: string[]) => any;
  L: any;
  PHONE: string;
  GEELONG: any;
  pt: (text: string) => any[];
};

export const aiCompanySlug = "ai-company-geelong";

const quick =
  "Drivwon is an AI and automation company based in Geelong, Victoria. We build AI automations, AI agents, chatbots and voice agents, data dashboards, and custom websites and software for small and medium businesses. We map your workflow first, then automate the slow, manual parts. Every project gets a fixed written quote, and you own what we build.";

const keyFacts = [
  "AI and automation company based in Geelong, Victoria",
  "Led by an AI engineer with a Master of Applied AI (Deakin University)",
  "Builds AI automation, AI agents, chatbots, voice agents, dashboards and custom software",
  "Serves Geelong, the Surf Coast, the Bellarine, Melbourne and Australia-wide",
  "Fixed written quotes, no lock-in contracts",
];

const faqs: Array<[string, string]> = [
  ["What does an AI company in Geelong do?", "We find the work that slows your business down and use AI to speed it up. That can be an automation that moves data between your apps, an AI agent that answers enquiries and books jobs, a chatbot on your website, a dashboard that shows your numbers in one place, or custom software built around how you work."],
  ["What AI services does Drivwon offer?", "AI and workflow automation, AI agents, website chatbots, AI voice agents and receptionists, AI consulting and staff training, data dashboards (Power BI, Looker Studio or custom), and custom websites, apps and software. We also help businesses show up in Google and AI search tools like ChatGPT."],
  ["How much does AI cost for a business in Geelong?", "It depends on the task and the systems involved. Most businesses start with one small, fixed-price project. We give you a written quote and an estimate of hours saved before you commit."],
  ["How long does an AI project take?", "A first automation or chatbot usually takes 2 to 4 weeks. A dashboard often takes 1 to 3 weeks. Larger projects with several systems or custom AI agents can take 6 to 12 weeks. We launch in small steps so your team is not disrupted."],
  ["Can AI work with our current software?", "Usually yes. We connect tools like Microsoft 365, Google Workspace, Xero, MYOB, HubSpot, Salesforce, ServiceM8, Shopify and most systems with an API. You rarely need to replace software you already use."],
  ["Where is our data stored and is it safe?", "We follow the Australian Privacy Principles. Data is encrypted in transit and at rest, access is limited to what each tool needs, and every AI action is logged. We use AI providers that do not train on your business data, and we can use Australian data centres when your industry needs it."],
  ["Do you build AI chatbots and voice agents?", "Yes. We build chatbots for your website, email and social channels, and voice agents that answer calls, take messages and book appointments. They answer from your own information and hand over to a person when needed."],
  ["Do you build data dashboards like Power BI?", "Yes. We pull data from your systems into one live dashboard, in Power BI, Looker Studio or a custom web dashboard, so you can see sales, jobs and cash flow without building spreadsheets."],
  ["What is the difference between AI automation and an AI agent?", "Automation follows fixed steps, like copying a new enquiry into your CRM and sending a reply. An AI agent can read a request, decide what to do and take action within limits you set, like checking your calendar and booking a job."],
  ["Is AI worth it for a small business?", "Yes, when you start with the right task. Pick work that happens often and follows clear rules, like enquiry replies, quotes or invoice reminders. If a task is rare, automation may not pay off, and we will tell you."],
  ["Which industries do you work with?", "Trades and construction, solar and energy, cleaning, logistics and transport, real estate, professional services, retail and e-commerce, and other local businesses across Geelong and Victoria."],
  ["Do you offer ongoing support?", "Yes. We monitor what we build, fix issues, keep it updated as your tools change and suggest the next things worth automating. You can choose a monthly plan or pay only when you need help."],
  ["Can you meet us in person?", "Yes. We are based in Geelong and can meet at your office across Geelong, the Surf Coast and the Bellarine. We also work with businesses Australia-wide by video call."],
  ["Why choose a local AI company instead of a big agency?", "You talk to the people who build your solution, we can sit with your team to see how work really happens, and we fix the process before automating it. You also get fixed quotes and no lock-in contracts."],
];

export function addAiCompanyPage(h: H) {
  const { add, page, sec, feature, step, ref, entity, L, PHONE, GEELONG, pt } = h;

  faqs.forEach(([question, answer], i) => add({
    _id: `faq-ai-company-${i + 1}`, _type: "faq", question, answer, topic: "AI company", keywords: ["ai company geelong", "ai automation geelong"], order: 200 + i, active: true,
  }));

  page("page-ai-company-geelong", "AI Company Geelong", aiCompanySlug, [
    sec("heroSection", {
      layout: "centered", eyebrow: "AI company in Geelong, Victoria",
      heading: "AI & automation company in Geelong", highlight: "AI & automation",
      subheading: "One local team for AI automation, AI agents, chatbots, dashboards and custom software. We map how your business really works, remove the waste, then let AI do the repetitive work, so your team gets hours back every week.",
      buttons: [L.path("/quotation", "Book a free AI consultation", "primary", "cta_ai_company_hero"), L.phone(`Call ${PHONE}`)],
      trustItems: ["Based in Geelong", "Master of Applied AI (Deakin)", "Fixed written quotes", "No lock-in, you own everything"],
    }),
    sec("quickAnswerSection", { label: "About Drivwon", question: "Who is the AI company in Geelong?", answer: quick, points: keyFacts.slice(1, 5) }),
    sec("splitSection", {
      eyebrow: "Your one-stop AI partner", heading: "Stay ahead in the AI race, without the guesswork", headingLevel: "h2",
      body: pt("Most Geelong businesses know AI could help, but not where to start or who to trust. Big agencies sell long contracts. Software vendors push their own product. We are engineers who build AI, and we start with your workflow, not a tool. You get practical AI that saves time, works with the software you already use, and is safe for your customer data."),
      bullets: ["Workflow first, then AI", "Works with your current tools", "Human approval for important steps", "Local team you can meet in person"],
    }),
    sec("featureGridSection", {
      eyebrow: "Our AI services", heading: "AI services for Geelong businesses", headingLevel: "h2", columns: 3, style: "card",
      items: [
        feature("Workflow", "AI & workflow automation", "Quotes, enquiries, data entry, invoicing and reports run by themselves between your apps.", { link: L.path("/services/ai-automation", "AI automation") }),
        feature("Bot", "AI agents", "Digital team members that read requests, decide and take action in your systems, with limits you set.", { link: L.path("/services/ai-agents-geelong", "AI agents") }),
        feature("MessageSquare", "AI chatbots", "Website and social chatbots that answer from your own information and capture leads 24/7.", { link: L.path("/services/ai-chatbot-geelong", "AI chatbots") }),
        feature("Phone", "AI voice agents", "An AI receptionist that answers calls after hours, takes messages and books appointments."),
        feature("BarChart3", "Data dashboards & BI", "Power BI, Looker Studio or custom dashboards that pull live numbers from all your systems."),
        feature("Lightbulb", "AI consulting & training", "Workflow reviews, an AI plan with costs and hours saved, and hands-on staff training.", { link: L.path("/services/ai-consulting-geelong", "AI consulting") }),
        feature("Code2", "Custom software & apps", "Portals, internal tools and mobile apps built around how your business actually works.", { link: L.path("/services/custom-software-development", "Custom software") }),
        feature("Globe", "AI-ready websites", "Fast websites with built-in chat, lead tracking and automation, built to rank in Geelong.", { link: L.path("/services/web-design-geelong", "Web design") }),
        feature("Search", "AI search visibility", "Help your business show up when people ask ChatGPT, Gemini or Google AI for a local provider.", { link: L.path("/services/ai-search-optimisation", "AI search (GEO)") }),
      ],
    }),
    sec("featureGridSection", {
      eyebrow: "Business value", heading: "What AI does for your business", headingLevel: "h2", columns: 3, style: "numbered",
      items: [
        feature("Clock", "Time back every week", "Repetitive admin runs by itself, so your team spends time on customers and real work."),
        feature("TrendingUp", "Lower running costs", "Grow without hiring for every new task. Automation handles the extra volume."),
        feature("CheckCircle2", "Fewer mistakes", "No more copy-paste errors between systems. Data is entered once and checked."),
        feature("Zap", "Faster replies", "Enquiries get an answer in minutes, day or night, so fewer leads go cold."),
        feature("LineChart", "Clear numbers", "Live dashboards show what is working, without hours of spreadsheet work."),
        feature("Layers", "Room to grow", "Systems that scale with you, from one automation to a full set of AI agents."),
      ],
    }),
    sec("featureGridSection", {
      eyebrow: "Industries", heading: "AI for Geelong industries", headingLevel: "h2", columns: 3, style: "card",
      items: [
        feature("Zap", "Trades & construction", "Automatic quote follow-ups, job booking, job sheets and invoice reminders.", { link: L.path("/tradie-websites-seo-geelong", "Trades") }),
        feature("Sparkles", "Solar & energy", "Quote calculators, lead qualifying and install scheduling.", { link: L.path("/solar-installer-websites-seo", "Solar") }),
        feature("Network", "Logistics & transport", "Booking requests, tracking updates and paperwork read by AI.", { link: L.path("/logistics-transport-websites", "Logistics") }),
        feature("MapPin", "Real estate", "Enquiry replies, listing content, appraisal follow-ups and CRM updates."),
        feature("Users", "Professional services", "Client onboarding, document reading, email triage and reporting."),
        feature("ShoppingCart", "Retail & e-commerce", "Order updates, stock sync, product content and customer chat."),
      ],
    }),
    sec("projectsSection", { eyebrow: "Real projects", heading: "Work we have delivered", headingLevel: "h2", mode: "latest", limit: 3, link: L.path("/projects", "See all projects", "secondary") }),
    sec("featureGridSection", {
      eyebrow: "Why choose us", heading: "Why Geelong businesses choose Drivwon for AI", headingLevel: "h2", columns: 3, style: "card",
      items: [
        feature("Award", "Real AI engineering", "Led by an AI engineer with a Master of Applied AI from Deakin University, plus AWS certification."),
        feature("Network", "Process first", "We fix the workflow before we automate it, so AI speeds up good work, not bad habits."),
        feature("Cpu", "Right tool, no lock-in", "OpenAI, Anthropic Claude, Google Gemini, n8n, Make, Power Automate or custom code. You own it."),
        feature("Database", "Works with your systems", "Microsoft 365, Google Workspace, Xero, MYOB, HubSpot, ServiceM8, Shopify and more."),
        feature("Target", "Measured results", "We record how long a task takes before we start and check it again after launch."),
        feature("MapPin", "Local and in person", "Based in Geelong. We can sit with your team and see how work really happens."),
      ],
    }),
    sec("splitSection", {
      eyebrow: "Security", heading: "Built with privacy in mind", headingLevel: "h2",
      body: pt("Your customer data stays protected. We follow the Australian Privacy Principles and design every AI system so it only sees what it needs. Important actions need a person to approve them, and every AI action is logged so you can check what happened."),
      bullets: ["Encryption in transit (TLS) and at rest", "Role-based access, least privilege", "AI providers that do not train on your data", "Australian data centres when needed", "Full action logs and human approval"],
    }),
    sec("processSection", {
      eyebrow: "How it works", heading: "From first call to working AI", headingLevel: "h2", asHowTo: false,
      steps: [
        step("Discovery & strategy", "A free consultation and workflow review. We find the tasks that waste the most time and show where AI fits.", ["Free consultation", "Workflow map", "Written plan and fixed quote"]),
        step("Design & build", "We build in small steps and test with your real data, so you see progress early.", ["Connect your tools", "Safety rules and approvals", "Testing with your team"]),
        step("Launch & support", "We go live, train your team and keep improving it.", ["Staff training", "Monitoring and fixes", "Next automations"]),
      ],
    }),
    sec("featureGridSection", {
      eyebrow: "Ways to work with us", heading: "How would you like to work with us?", headingLevel: "h2", columns: 3, style: "card",
      items: [
        feature("Rocket", "Fixed-price project", "One clear outcome, like a chatbot, automation or dashboard, with a fixed written quote."),
        feature("Users", "Monthly AI partner", "Ongoing builds, support and improvements each month. Cancel any time."),
        feature("Clock", "Support when needed", "Pay only for the hours you use, for fixes, changes and advice."),
      ],
    }),
    sec("locationsSection", {
      eyebrow: "Areas we serve", heading: "AI services across Geelong and Victoria",
      intro: "We work on site across the Geelong region and by video call Australia-wide.",
      extraAreas: ["Geelong CBD", "Geelong West", "Belmont", "Highton", "Waurn Ponds", "Armstrong Creek", "Grovedale", "Lara", "Torquay", "Ocean Grove", "Drysdale", "Werribee", "Melbourne"],
    }),
    sec("faqSection", { heading: "AI company Geelong: common questions", headingLevel: "h2", faqs: faqs.map((_, i) => ref(`faq-ai-company-${i + 1}`)) }),
    sec("ctaSection", {
      eyebrow: "What's next?", heading: "Ready to put AI to work in your Geelong business?",
      body: "Book a free consultation. We will look at how your business runs and show you the first task worth automating.",
      buttons: [L.path("/quotation", "Book a free AI consultation", "primary", "cta_ai_company_footer"), L.phone(`Call ${PHONE}`)], style: "banner",
    }),
  ], {
    focusKeyword: "ai company geelong",
    secondaryKeywords: [
      "ai automation company geelong", "ai agency geelong", "ai solutions geelong", "ai development company geelong",
      "ai chatbot development geelong", "ai voice agent geelong", "ai receptionist geelong", "power bi consultant geelong",
      "business process automation geelong", "ai consultant geelong", "artificial intelligence company victoria", "ai companies in geelong",
    ],
    searchIntent: "commercial",
    metaTitle: "AI Company Geelong | AI Automation, Agents & Chatbots | Drivwon",
    metaDescription: "Geelong AI company building AI automation, AI agents, chatbots, voice agents and dashboards for local businesses. Free consultation, fixed quotes, no lock-in.",
    quickAnswer: quick, keyFacts,
    about: [entity("Artificial intelligence", "Thing", ["https://en.wikipedia.org/wiki/Artificial_intelligence"]), entity("Business process automation", "Thing", ["https://en.wikipedia.org/wiki/Business_process_automation"]), GEELONG],
    schemaType: "WebPage",
  });
}
