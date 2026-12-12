// Industry pages and answer-first articles (Dec 2026).
// Rules: plain English, answer first, no prices, no personal names, no invented numbers or reviews.
// Every industry page is backed by a real Drivwon case study.

type H = {
  add: (doc: any) => any;
  page: (id: string, title: string, slugValue: string, sections: any[], seoFields: Record<string, any>, extra?: Record<string, any>) => any;
  post: (id: string, title: string, slugValue: string, excerpt: string, body: string, fields: Record<string, any>) => any;
  sec: (type: string, fields: Record<string, any>, settings?: Record<string, any>) => any;
  feature: (icon: string, title: string, body: string, extra?: Record<string, any>) => any;
  step: (title: string, body: string, bullets?: string[], duration?: string) => any;
  qa: (question: string, answer: string) => any;
  ref: (id: string) => any;
  refOne: (id: string) => any;
  entity: (name: string, type: string, sameAs?: string[]) => any;
  seo: (fields: Record<string, any>) => any;
  L: any;
  PHONE: string;
  GEELONG: any;
  pt: (text: string) => any[];
};

export const growthCoverSlugs = [
  "what-is-an-ai-agent",
  "ai-chatbot-for-business-website",
  "automate-quotes-enquiries-trade-business",
  "check-if-chatgpt-recommends-your-business",
  "google-business-profile-guide-geelong",
  "get-more-google-reviews",
  "ai-privacy-small-business-australia",
  "what-to-automate-first",
] as const;

type Industry = {
  id: string; slugValue: string; name: string; short: string; caseId: string; caseName: string;
  heading: string; intro: string; quick: string; points: string[];
  problems: string; builds: Array<[string, string, string]>; faqs: Array<[string, string]>;
  focus: string; secondary: string[]; metaTitle: string; metaDescription: string; services: string[];
};

const industries: Industry[] = [
  {
    id: "page-industry-solar", slugValue: "solar-installer-websites-seo", name: "solar, battery and EV charger installers", short: "Solar installers",
    caseId: "case-apm-energy", caseName: "APM Energy",
    heading: "Websites, SEO and AI automation for solar installers",
    intro: "Solar is one of the most crowded local markets. We build solar, battery and EV charger websites that rank in your area, explain rebates simply and turn visitors into quote requests.",
    quick: "A solar installer website should rank for local searches like \"solar installer Geelong\", explain rebates in plain English, and make it easy to ask for a quote on the first screen. Drivwon built this for APM Energy in North Geelong, including a quote form on the home page and a solar and battery calculator based on official rebate rules.",
    points: ["Quote form on the first screen", "Solar and battery calculators", "Local SEO for every suburb you install in", "Lead tracking so you know which pages bring jobs"],
    problems: "Homeowners compare three or four installers before they call anyone. Most solar websites look the same, hide the quote form and use jargon. Rebates, feed-in tariffs and battery sizing confuse people, so they leave and ask a competitor instead.\n\nYou also get many enquiries that are not a fit: wrong roof, wrong suburb, renters. Sorting them by hand takes hours every week.",
    builds: [
      ["Gauge", "Quote and savings calculators", "Simple calculators that estimate system size and rebates, so visitors arrive at your quote call already informed."],
      ["Search", "Local SEO by suburb", "Service pages for the suburbs and regions you really install in, plus a well-run Google Business Profile."],
      ["MessageSquare", "Enquiry triage with AI", "Incoming enquiries are checked for roof type, suburb and budget fit, then sorted and answered automatically."],
      ["ShieldCheck", "Trust signals", "Accreditations, warranties, real install photos and clear next steps, shown where people decide."],
      ["BarChart3", "Lead tracking", "Every call and form is tracked, so you can see which pages and suburbs bring real jobs."],
      ["Sparkles", "AI search ready", "Clear facts and FAQs so ChatGPT and Google AI can describe your business correctly."],
    ],
    faqs: [
      ["Can you add a solar quote calculator to my website?", "Yes. We built a solar and battery quote calculator for APM Energy based on official Australian rebate rules. We can build one that matches the systems you sell."],
      ["Do you only work with Geelong solar companies?", "No. We are based in Geelong and work with installers across Victoria and Australia."],
    ],
    focus: "solar installer website", secondary: ["solar company website design", "seo for solar installers", "solar installer marketing geelong", "solar lead generation website"],
    metaTitle: "Websites & SEO for Solar Installers | Drivwon Geelong",
    metaDescription: "Websites, local SEO and AI automation for solar, battery and EV charger installers. Quote calculators, suburb SEO and lead tracking. Built in Geelong.",
    services: ["service-web-design-geelong", "service-seo-geelong", "service-ai-automation", "service-google-ads"],
  },
  {
    id: "page-industry-trades", slugValue: "tradie-websites-seo-geelong", name: "tradies, towing and on-call services", short: "Tradies & towing",
    caseId: "case-tiltaway", caseName: "Tiltaway",
    heading: "Websites and local SEO for tradies and towing companies",
    intro: "When someone needs a tow truck, plumber or electrician, they call the first business that looks trustworthy on their phone. We build fast trade websites that get that call.",
    quick: "A tradie website should load fast on a phone, show the phone number at the top of every page, and rank in Google Maps for the suburbs you work in. Drivwon built this for Tiltaway, a Geelong towing company: one clear message, a large call button and pages for each service.",
    points: ["Click-to-call on every page", "Google Maps ranking for your service area", "Missed-call and quote follow-up automation", "Fast on old phones and weak signal"],
    problems: "Trade customers are often stressed and in a hurry. If your site is slow, the number is hard to find or it looks out of date, they hit back and call the next result.\n\nMost tradies are also on the tools all day. Missed calls, slow quote replies and forgotten follow-ups lose jobs that were already yours.",
    builds: [
      ["Phone", "Call-first design", "Your number and a large call button at the top of every page, with no clutter in the way."],
      ["MapPin", "Google Maps and suburb pages", "A fully set-up Google Business Profile and service pages for the suburbs you really cover."],
      ["Bot", "Missed-call text-back", "If you miss a call, the customer gets a text straight away so they do not ring a competitor."],
      ["Zap", "Quote follow-up", "Quotes are followed up automatically after a few days, so jobs do not go cold."],
      ["Star", "Review requests", "A simple, honest system that asks happy customers for a Google review after each job."],
      ["Rocket", "Fast on any phone", "Light pages that load quickly on older phones and weak mobile signal."],
    ],
    faqs: [
      ["Do tradies really need a website if they have Google Maps?", "Yes. Google uses your website to decide where to rank you on Maps, and many customers check it before they call."],
      ["Can you help me get more Google reviews?", "Yes. We set up a simple way to ask every happy customer for a review. We never write fake reviews."],
    ],
    focus: "tradie website geelong", secondary: ["website for tradies", "towing company website", "seo for tradies geelong", "plumber electrician website geelong"],
    metaTitle: "Tradie & Towing Websites + Local SEO | Drivwon Geelong",
    metaDescription: "Fast websites, Google Maps SEO and missed-call automation for tradies and towing companies in Geelong. Built in-house, no lock-in.",
    services: ["service-web-design-geelong", "service-seo-geelong", "service-ai-automation", "service-website-care"],
  },
  {
    id: "page-industry-cleaning", slugValue: "cleaning-business-websites-seo", name: "cleaning and home service businesses", short: "Cleaning businesses",
    caseId: "case-scrub-n-clean", caseName: "Scrub N Clean",
    heading: "Websites and SEO for cleaning businesses",
    intro: "Cleaning customers want to know three things fast: do you cover my area, what do you include, and can I book easily. We build cleaning websites that answer all three.",
    quick: "A cleaning business website should list each service clearly, show the areas you cover, and make booking or quoting simple on a phone. Drivwon built this for Scrub N Clean, with clear service pages and a simple path to a quote.",
    points: ["Clear service pages (end of lease, regular, commercial)", "Area pages for the suburbs you cover", "Online quote and booking requests", "Automatic reminders and review requests"],
    problems: "Cleaning is a trust business. People let you into their home or office, so a cheap-looking site loses jobs before you get a chance to quote.\n\nYou also repeat the same answers all day: what is included, how long it takes, which areas you cover. That time adds up.",
    builds: [
      ["Layers", "Service pages that sell", "A page for each service with what is included, so customers can compare and choose quickly."],
      ["MapPin", "Area coverage", "Clear suburb coverage on the site and on Google Business Profile, so you show up locally."],
      ["MessageSquare", "AI chatbot for common questions", "A chatbot trained on your services answers the same questions day and night and collects quote details."],
      ["Clock", "Booking and reminders", "Quote and booking requests with automatic confirmations and reminders."],
      ["Star", "Reviews after every job", "A follow-up that asks happy customers for a Google review."],
      ["ShieldCheck", "Trust first", "Insurance, police checks and guarantees shown where people decide."],
    ],
    faqs: [
      ["Can a chatbot really answer cleaning questions?", "Yes, for common questions like what is included and which areas you cover. It hands anything unusual to you."],
      ["Do you build booking systems?", "Yes. We can add quote and booking requests to your site and connect them to the tools you already use."],
    ],
    focus: "cleaning business website", secondary: ["website for cleaning company", "seo for cleaning business", "cleaning company marketing geelong", "end of lease cleaning website"],
    metaTitle: "Websites & SEO for Cleaning Businesses | Drivwon Geelong",
    metaDescription: "Websites, local SEO and AI chatbots for cleaning and home service businesses. Clear service pages, area SEO and easy quotes. Built in Geelong.",
    services: ["service-web-design-geelong", "service-seo-geelong", "service-ai-chatbot", "service-ai-automation"],
  },
  {
    id: "page-industry-logistics", slugValue: "logistics-transport-websites", name: "logistics, transport and fulfilment companies", short: "Logistics & transport",
    caseId: "case-msm-logistics", caseName: "MSM Translink",
    heading: "Websites and automation for logistics and transport companies",
    intro: "Logistics services are hard to explain on a website. We turn warehousing, fulfilment and freight into clear pages that win business enquiries, and automate the paperwork behind them.",
    quick: "A logistics website should explain each service in plain English, show who it is for, and make it easy for a business to request a quote. Drivwon built this for MSM Translink, a storage, pick-and-pack and fulfilment provider.",
    points: ["Plain-English service pages", "B2B quote requests with the right details", "Automated quote and booking paperwork", "Integrations with your existing systems"],
    problems: "Business buyers search for warehousing, fulfilment or freight and then compare providers carefully. If your site is vague, they cannot tell if you fit their volume or industry, so they move on.\n\nBehind the scenes, quotes, booking emails and data entry between systems eat staff time every day.",
    builds: [
      ["Layers", "Clear service pages", "Each service explained simply, with who it suits and how it works."],
      ["PenTool", "Smart quote forms", "Forms that collect volumes, sizes and locations up front, so your team can quote fast."],
      ["Workflow", "Paperwork automation", "Quote emails, booking confirmations and data entry between systems, handled automatically."],
      ["Code2", "System integrations", "We connect your website, CRM and operations tools so information flows without retyping."],
      ["Search", "B2B SEO", "Pages built for the searches business buyers use, such as \"pick and pack Victoria\"."],
      ["Sparkles", "AI search ready", "Clear facts so AI assistants can recommend you when buyers ask."],
    ],
    faqs: [
      ["Can you connect our website to our warehouse or CRM system?", "Often yes. We build custom integrations and automations. We check your systems first and tell you honestly what is possible."],
      ["Do you work with transport companies outside Geelong?", "Yes. We work with businesses across Victoria and Australia."],
    ],
    focus: "logistics company website", secondary: ["transport company website design", "warehouse fulfilment website", "logistics automation", "freight company seo"],
    metaTitle: "Logistics & Transport Websites + Automation | Drivwon",
    metaDescription: "Clear websites, B2B quote forms and paperwork automation for logistics, transport and fulfilment companies. Built in-house in Geelong.",
    services: ["service-web-design-geelong", "service-ai-automation", "service-custom-software", "service-seo-geelong"],
  },
  {
    id: "page-industry-b2b", slugValue: "b2b-wholesale-websites", name: "B2B, wholesale and trade suppliers", short: "B2B & wholesale",
    caseId: "case-flx-diamond", caseName: "FLX Diamond",
    heading: "Websites with online catalogues for B2B and wholesale suppliers",
    intro: "Trade buyers want to search your stock, shortlist products and ask for a quote without phoning around. We build B2B websites with searchable catalogues and quote flows.",
    quick: "A B2B or wholesale website should let trade buyers search and filter your products, shortlist them and send one quote request. Drivwon built this for FLX Diamond: an online inventory of around 1,900 stones that buyers can filter and send for a quote, with bulk stock import from a CSV file.",
    points: ["Searchable product catalogue", "Shortlist and quote requests", "Bulk stock import from spreadsheets", "Trade-only or public pricing options"],
    problems: "Many suppliers still send PDF price lists and answer the same stock questions by phone and email. Buyers want to check availability themselves, any time.\n\nUpdating products by hand is slow, so websites fall out of date and buyers stop trusting them.",
    builds: [
      ["Search", "Filterable catalogue", "Buyers search and filter by the details that matter in your trade."],
      ["ShoppingCart", "Shortlist and quote", "Buyers shortlist products and send one quote request with everything you need."],
      ["Database", "Bulk stock import", "Update hundreds of products at once from a CSV or spreadsheet."],
      ["ShieldCheck", "Trade accounts", "Show trade-only details to approved buyers when you need to."],
      ["Workflow", "Order and quote automation", "Quote requests flow into your inbox or CRM with the products attached."],
      ["Globe", "Premium brand", "A design that matches the quality of what you sell."],
    ],
    faqs: [
      ["Can buyers see stock without seeing prices?", "Yes. The catalogue can show products publicly and keep trade details for approved buyers or quote requests."],
      ["How do we keep hundreds of products up to date?", "We build bulk import from a CSV or spreadsheet, so you can update your stock in one go."],
    ],
    focus: "b2b website with product catalogue", secondary: ["wholesale website design", "online catalogue website", "trade supplier website", "b2b quote request website"],
    metaTitle: "B2B & Wholesale Websites with Online Catalogues | Drivwon",
    metaDescription: "B2B and wholesale websites with searchable product catalogues, shortlists, quote requests and bulk stock import. Built in-house in Geelong.",
    services: ["service-web-design-geelong", "service-ecommerce", "service-custom-software", "service-ai-automation"],
  },
];

export function addGrowthContent(h: H) {
  const { add, page, post, sec, feature, step, qa, ref, refOne, entity, seo, L, PHONE, GEELONG, pt } = h;

  // ── Industry FAQs ──
  industries.forEach((ind) => ind.faqs.forEach(([question, answer], i) => add({
    _id: `faq-${ind.slugValue}-${i + 1}`, _type: "faq", question, answer, topic: ind.short, keywords: ind.secondary.slice(0, 3), order: 100 + i, active: true,
  })));

  // ── Industry pages ──
  for (const ind of industries) {
    page(ind.id, ind.heading, ind.slugValue, [
      sec("heroSection", { layout: "centered", eyebrow: `For ${ind.short.toLowerCase()}`, heading: ind.heading, subheading: ind.intro, buttons: [L.path("/quotation", "Get my free growth check", "primary", "cta_industry_quote"), L.phone(`Call ${PHONE}`)], trustItems: ["Based in Geelong", "Fixed written quotes", "No lock-in, you own everything"] }),
      sec("quickAnswerSection", { label: ind.short, question: `What should a website for ${ind.name} do?`, answer: ind.quick, points: ind.points }),
      sec("splitSection", { heading: `Why ${ind.name} lose leads online`, headingLevel: "h2", body: pt(ind.problems), bullets: ind.points }),
      sec("featureGridSection", { eyebrow: "What we build", heading: `What we build for ${ind.short.toLowerCase()}`, headingLevel: "h2", columns: 3, style: "card", items: ind.builds.map(([icon, title, body]) => feature(icon, title, body)) }),
      sec("caseHighlightSection", { caseStudy: refOne(ind.caseId), eyebrow: "Real project", heading: `How we helped ${ind.caseName}` }),
      sec("processSection", { eyebrow: "How it works", heading: "From first call to more enquiries", headingLevel: "h2", steps: [
        step("Free growth check", "We look at your website, Google profile and AI search results, and show you where you lose enquiries."),
        step("Plan and fixed quote", "A clear written plan, quote and timeline, usually within two business days."),
        step("Build and launch", "We build in-house, connect your tools and set up tracking."),
        step("Grow", "We keep improving SEO and automation, month to month with no lock-in."),
      ] }),
      sec("servicesSection", { heading: `Services for ${ind.short.toLowerCase()}`, headingLevel: "h2", mode: "manual", services: ind.services.map(ref) }),
      sec("faqSection", { heading: "Common questions", headingLevel: "h2", faqs: ind.faqs.map((_, i) => ref(`faq-${ind.slugValue}-${i + 1}`)) }),
      sec("reusableSectionRef", { section: refOne("reusable-main-cta") }),
    ], {
      focusKeyword: ind.focus, secondaryKeywords: ind.secondary, searchIntent: "commercial", metaTitle: ind.metaTitle, metaDescription: ind.metaDescription,
      quickAnswer: ind.quick, keyFacts: ind.points, about: [entity(ind.short, "Thing"), GEELONG], schemaType: "WebPage",
    });
  }
  // ── Industries hub ──
  page("page-industries", "Industries", "industries", [
    sec("heroSection", { layout: "minimal", eyebrow: "Industries", heading: "Websites, SEO and AI automation for your industry", subheading: "Every industry wins customers differently. These pages show what we build for businesses like yours, with a real project for each." }),
    sec("featureGridSection", { heading: "Industries we work with", headingLevel: "h2", columns: 3, style: "card", items: industries.map((ind) => feature("Target", ind.short, ind.intro, { link: L.path(`/${ind.slugValue}`, `See ${ind.short.toLowerCase()} page`) })) }),
    sec("reusableSectionRef", { section: refOne("reusable-main-cta") }),
  ], { focusKeyword: "industry websites geelong", searchIntent: "commercial", metaTitle: "Industries We Work With | Drivwon Geelong", metaDescription: "Websites, SEO and AI automation for solar installers, tradies, cleaning businesses, logistics companies and B2B suppliers. Real projects for each.", schemaType: "CollectionPage" });

  // ── Answer-first articles (AEO / GEO) ──
  const A = (slugValue: string, id: string, title: string, excerpt: string, body: string, cat: string, services: string[], faqs: Array<[string, string]>, s: Record<string, any>) =>
    post(id, title, slugValue, excerpt, body, { categories: [ref(cat)], relatedServices: services.map(ref), faqs: faqs.map(([q, a]) => qa(q, a)), seo: seo({ searchIntent: "informational", about: [GEELONG], ...s }) });

  A("what-is-an-ai-agent", "post-what-is-an-ai-agent", "What Is an AI Agent? A Plain-English Guide for Small Businesses",
    "What an AI agent is, how it is different from a chatbot, and real jobs it can do in a small business, explained without jargon.",
    `AI agents are the next step after chatbots. This guide explains what they are and where they help a small business.

## Quick answer

An AI agent is software that can understand a request, decide the steps and take action in your systems, for example reading an enquiry, checking your calendar and booking a job. A chatbot only answers questions. An agent also does the work, within rules you set and with a person able to check it.

## AI agent vs chatbot

- A chatbot answers questions in a chat window.
- An AI agent answers and then acts: it can update your CRM, send a quote, book a time or create an invoice draft.
- Good agents work inside clear rules and ask a person before anything risky.

## Jobs an AI agent can do in a small business

1. Read new enquiries, sort them and reply with the right information.
2. Book appointments straight into your calendar.
3. Draft quotes from a short form and send them for your approval.
4. Chase unpaid invoices with polite reminders.
5. Update your CRM after every call or email.
6. Summarise the day's enquiries and jobs for the team.

## What an AI agent should not do alone

Agents should not make big decisions without a person, such as refunds, legal answers or anything that changes money or contracts. A good setup keeps a person in the loop for those.

## How to start

Pick one job that happens often, follows clear rules and wastes time today. Build an agent for that one job, measure the time saved, then add the next.

## The bottom line

An AI agent is like a reliable assistant for repeat tasks. Start small, keep a person in control and grow from there.`,
    "cat-automation", ["service-ai-agents", "service-ai-automation", "service-ai-consulting"],
    [["Is an AI agent the same as ChatGPT?", "No. ChatGPT is a general assistant you chat with. An AI agent is set up for your business and can take actions in your systems, often using a model like the one behind ChatGPT."], ["Are AI agents safe for a small business?", "They can be, if they work within clear rules, only access the data they need, and ask a person before risky actions."], ["What is the best first AI agent to build?", "Usually enquiry handling or appointment booking. Both happen often, follow clear rules and are easy to measure."]],
    { focusKeyword: "what is an ai agent", secondaryKeywords: ["ai agent vs chatbot", "ai agents for small business", "ai agent examples", "ai agent geelong"], metaTitle: "What Is an AI Agent? Plain-English Guide for Small Business", metaDescription: "What an AI agent is, how it differs from a chatbot, and real jobs it can do in a small business. Plain English, no jargon, from a Geelong AI studio.", quickAnswer: "An AI agent is software that understands a request, decides the steps and takes action in your systems, such as booking a job or updating your CRM. A chatbot only answers questions. Agents should work within clear rules with a person in control.", keyFacts: ["Agents act, chatbots only answer", "Keep a person in control of risky steps", "Start with one repeat task"] });

  A("ai-chatbot-for-business-website", "post-ai-chatbot-for-business-website", "AI Chatbot for Your Business Website: What It Can and Cannot Do",
    "An honest guide to AI chatbots for small business websites: what they do well, where they fail, and how to set one up so customers trust it.",
    `AI chatbots are much better than the old menu bots. But they are not magic. Here is what to expect.

## Quick answer

An AI chatbot on your website answers common customer questions day and night, collects enquiry details and hands complex questions to a person. It works well when it is trained only on your own information, such as your services, areas and policies. It works badly when it guesses or tries to handle complaints alone.

## What an AI chatbot does well

- Answers repeat questions: hours, areas, services, what is included
- Collects names, contact details and job details for a quote
- Works after hours, when many enquiries arrive
- Books calls or appointments
- Replies in seconds, so visitors do not leave

## What it cannot do (and should not try)

- Give legal, medical or financial advice
- Handle angry customers or complaints alone
- Make promises about money or contracts
- Answer questions about things it was not given information on

## How to set up a chatbot customers trust

1. Train it only on your own website content and FAQs.
2. Tell it to say "I will pass this to the team" when it is not sure.
3. Send every lead to your inbox or CRM straight away.
4. Review the chat logs every week and improve the answers.

## Is it worth it for a small business?

If you get the same questions again and again, or many enquiries after hours, a chatbot usually pays for itself in saved time and captured leads. If you get a few calls a week, start with a good FAQ page instead.`,
    "cat-automation", ["service-ai-chatbot", "service-ai-automation"],
    [["Will an AI chatbot make up answers?", "It can if it is set up badly. A good chatbot only uses your own information and passes unknown questions to a person."], ["Can the chatbot send leads to my email or CRM?", "Yes. Every conversation with contact details can be sent to your inbox or CRM straight away."], ["Does a chatbot slow down my website?", "It should not. A well-built chatbot loads after the page, so it does not affect speed."]],
    { focusKeyword: "ai chatbot for business website", secondaryKeywords: ["website chatbot small business", "ai chatbot australia", "chatbot for website geelong", "is a website chatbot worth it"], metaTitle: "AI Chatbot for Your Business Website: Honest Guide", metaDescription: "What an AI chatbot on your website can and cannot do, and how to set one up so customers trust it. An honest guide for small businesses.", quickAnswer: "An AI chatbot answers common questions day and night, collects enquiry details and hands complex questions to a person. It works well when trained only on your own information and badly when it guesses or handles complaints alone.", keyFacts: ["Train it only on your own information", "Hand complex questions to a person", "Send every lead to your inbox or CRM"] });

  A("automate-quotes-enquiries-trade-business", "post-automate-quotes-enquiries-trade-business", "How to Automate Quotes and Enquiries in a Trade Business",
    "A step-by-step guide for tradies and service businesses to stop losing jobs to slow replies, using simple automation and AI.",
    `Most trade businesses do not lose jobs because of price. They lose them because someone else replied first.

## Quick answer

Automate four things: an instant reply to every enquiry, a text-back for missed calls, a quote request form that collects the right details, and automatic quote follow-ups after a few days. Together these stop jobs going to whoever replies first, without hiring office staff.

## Step 1: Reply to every enquiry instantly

Send an automatic reply within a minute that confirms you got the message and says when you will call. People wait for a business that replies; they do not wait in silence.

## Step 2: Text back missed calls

When you are on the tools and miss a call, an automatic text goes out: "Sorry we missed you, we are on a job. Reply with your address and what you need and we will call you back." Many callers reply instead of ringing the next tradie.

## Step 3: Collect the right details up front

A good quote form asks for suburb, job type, photos and timing. You can price faster and skip the back-and-forth.

## Step 4: Follow up every quote

Most customers who do not reply are simply busy. Automatic, polite follow-ups after two and five days win back jobs you already quoted.

## Step 5: Ask for a review after the job

An automatic review request after each finished job builds your Google rating over time.

## Tools you need

Usually the tools you already have: your phone system, email, a form on your website and a CRM or job app. Automation connects them.`,
    "cat-automation", ["service-ai-automation", "service-ai-agents", "service-web-design-geelong"],
    [["Do I need new software to automate quotes?", "Usually not. Most automations connect the phone, email, website and job app you already use."], ["Will customers know replies are automatic?", "They will know a reply was quick. Keep messages short, honest and in your own voice, and a person still does the actual quote."], ["How long does it take to set up?", "A basic setup with instant replies, missed-call text-back and quote follow-ups usually takes a few days to a couple of weeks."]],
    { focusKeyword: "automate quotes trade business", secondaryKeywords: ["missed call text back tradies", "quote follow up automation", "tradie automation", "automate enquiries small business"], metaTitle: "How to Automate Quotes and Enquiries in a Trade Business", metaDescription: "Stop losing jobs to slow replies. A simple step-by-step guide to automating enquiries, missed calls and quote follow-ups for tradies.", quickAnswer: "Automate an instant reply to every enquiry, a text-back for missed calls, a quote form that collects the right details, and automatic quote follow-ups. These stop jobs going to whoever replies first, without hiring office staff.", keyFacts: ["Reply to every enquiry within a minute", "Text back every missed call", "Follow up every quote automatically"] });

  A("check-if-chatgpt-recommends-your-business", "post-check-if-chatgpt-recommends-your-business", "How to Check if ChatGPT Recommends Your Business (and What to Fix)",
    "A simple test to see whether ChatGPT, Google AI and Perplexity mention your business, and the fixes that make AI tools describe you correctly.",
    `More customers now ask AI tools for recommendations. Here is how to check if you show up.

## Quick answer

Ask ChatGPT, Google AI Mode and Perplexity the questions your customers ask, such as "best electrician in Geelong", and note whether your business appears and whether the details are right. If you are missing or described wrongly, fix your website facts, Google Business Profile, directory listings and reviews, because AI tools learn from those sources.

## The 10-minute test

1. Write down five questions a customer would ask, including your town.
2. Ask each one in ChatGPT, Google AI Mode and Perplexity.
3. Note whether you are mentioned, and which competitors are.
4. Note which websites the AI tool lists as sources.
5. Repeat every month and compare.

## Why AI tools miss a business

- Your website does not state clear facts: what you do, where and for whom
- Your name, address and phone are different on different sites
- Few other trusted sites mention you
- You have few reviews
- Your site blocks AI crawlers or loads content only with JavaScript

## What to fix first

1. Put clear facts on your home and service pages: services, areas, who you help.
2. Make your Google Business Profile complete and active.
3. List your business on trusted directories with exactly the same details.
4. Collect honest Google reviews.
5. Make sure AI crawlers can read your site.

## How long it takes

Changes can take weeks to months to show, because AI tools refresh their sources at different speeds. Keep testing monthly.`,
    "cat-ai-search", ["service-ai-search-optimisation", "service-seo-geelong"],
    [["Can I pay to appear in ChatGPT answers?", "No. You cannot buy a place in normal ChatGPT answers. You earn it with clear facts, consistent listings, reviews and mentions on trusted sites."], ["Is AI search different from Google SEO?", "It builds on the same basics, but AI tools rely more on clear facts and on what other trusted sites say about you."], ["How often should I test?", "Once a month with the same questions, so you can see real changes over time."]],
    { focusKeyword: "how to get recommended by chatgpt", secondaryKeywords: ["does chatgpt recommend my business", "ai search visibility check", "get business in chatgpt answers", "chatgpt local business recommendations"], metaTitle: "Does ChatGPT Recommend Your Business? How to Check and Fix It", metaDescription: "A simple 10-minute test to see if ChatGPT, Google AI and Perplexity mention your business, plus the fixes that help AI tools describe you correctly.", quickAnswer: "Ask ChatGPT, Google AI Mode and Perplexity the questions your customers ask and check whether you appear and whether the details are right. If not, fix your website facts, Google Business Profile, listings and reviews, because AI tools learn from those sources.", keyFacts: ["Test the same questions every month", "AI tools learn from your website, listings and reviews", "You cannot pay for a place in normal ChatGPT answers"] });

  A("google-business-profile-guide-geelong", "post-google-business-profile-guide-geelong", "Google Business Profile Guide for Geelong Businesses",
    "How to set up and run your Google Business Profile so you show up in Google Maps for local searches in Geelong, step by step.",
    `Your Google Business Profile is often the first thing a local customer sees. Here is how to get it right.

## Quick answer

Claim and verify your profile, choose the most accurate main category, add every service and the areas you serve, use the exact same name, phone and website as everywhere else, add real photos, post updates and reply to every review. An active, complete and consistent profile is what helps you show in Google Maps for local searches.

## Step 1: Claim and verify

Search for your business on Google Maps. If it exists, claim it. If not, add it. Verify by the method Google offers.

## Step 2: Pick the right category

Your main category matters most. Pick the one that best describes your core service, such as "Website designer" or "Electrician". Add a few extra categories only if they are true.

## Step 3: Fill in everything

- Services with short descriptions
- Service areas (if you visit customers)
- Opening hours, including holidays
- Website and phone, exactly as on your website
- A short, clear description of what you do

## Step 4: Add real photos

Your work, your team, your vehicle, your premises. Real photos build trust; stock photos do not.

## Step 5: Stay active

Post an update or offer regularly, answer questions, and reply to every review, good or bad, politely.

## Common mistakes

- Adding the town or keywords to your business name (against Google's rules)
- Different phone numbers on different sites
- Ignoring reviews
- Setting it up once and never touching it again`,
    "cat-seo", ["service-seo-geelong", "service-social-media"],
    [["Can I add keywords to my business name on Google?", "No. Google's rules say to use your real business name. Adding keywords can get your profile suspended."], ["Do I need a shop to have a Google Business Profile?", "No. Service-area businesses can hide their address and show the areas they serve instead."], ["How often should I post on my profile?", "Regularly, such as once a week or every two weeks. Activity shows Google and customers you are open and engaged."]],
    { focusKeyword: "google business profile geelong", secondaryKeywords: ["google my business setup", "rank in google maps geelong", "google business profile tips", "local seo google maps"], metaTitle: "Google Business Profile Guide for Geelong Businesses", metaDescription: "How to set up and run your Google Business Profile to show up in Google Maps in Geelong: categories, services, photos, posts and reviews, step by step.", quickAnswer: "Claim and verify your profile, choose the most accurate main category, add your services and areas, keep your name, phone and website identical everywhere, add real photos, post regularly and reply to every review.", keyFacts: ["Main category matters most", "Never add keywords to your business name", "Reply to every review"], about: [GEELONG, entity("Google Business Profile", "Thing", ["https://en.wikipedia.org/wiki/Google_Business_Profile"])] });

  A("get-more-google-reviews", "post-get-more-google-reviews", "How to Get More Google Reviews (the Honest Way)",
    "Simple, rule-following ways for small businesses to get more genuine Google reviews, and what never to do.",
    `Reviews are one of the strongest local signals for Google Maps and for customers. Here is how to get more of them honestly.

## Quick answer

Ask every happy customer, at the right moment, with a direct link to your review form. Make it easy, ask in person and by text or email, and reply to every review. Never buy reviews, write your own or offer rewards for good reviews: it breaks Google's rules and Australian consumer law.

## When to ask

Right after a job goes well: when the customer thanks you, when the work is finished, or when they pay. That is when they are most likely to say yes.

## How to ask

1. Get your review link from your Google Business Profile.
2. Turn it into a short link or QR code.
3. Ask in person: "Would you mind leaving us a quick Google review? I will text you the link."
4. Send the link straight away by text or email.
5. Send one polite reminder a few days later if they have not done it.

## Make it part of every job

Add the review request to your job-finished checklist or automate it, so it happens every time, not only when you remember.

## Reply to every review

Thank people for good reviews. For bad ones, reply calmly, say sorry where it fits and offer to fix it. Future customers read your replies.

## What never to do

- Buy reviews or use review swaps
- Write reviews for yourself or ask staff to
- Offer discounts or gifts only for positive reviews
- Hide or filter out unhappy customers

These can lead to removed reviews, a suspended profile or legal trouble.`,
    "cat-seo", ["service-seo-geelong", "service-ai-automation"],
    [["Can I offer a discount for a Google review?", "No. Google does not allow incentives for reviews, and offering rewards for positive reviews can break Australian consumer law."], ["How many reviews do I need?", "There is no magic number. Aim to have more recent, genuine reviews than the businesses you compete with locally."], ["Should I reply to bad reviews?", "Yes. Reply calmly and helpfully. It shows future customers you care and can fix problems."]],
    { focusKeyword: "how to get more google reviews", secondaryKeywords: ["get google reviews small business", "google review link", "ask customers for reviews", "google reviews geelong"], metaTitle: "How to Get More Google Reviews (Honestly) | Small Business Guide", metaDescription: "Simple, rule-following ways to get more genuine Google reviews for your small business, when and how to ask, and what never to do.", quickAnswer: "Ask every happy customer at the right moment with a direct link to your review form, make it easy, and reply to every review. Never buy reviews, write your own or reward people for good reviews.", keyFacts: ["Ask right after a job goes well", "Use a direct review link or QR code", "Never buy or reward reviews"] });

  A("ai-privacy-small-business-australia", "post-ai-privacy-small-business-australia", "Is AI Safe for Your Business Data? Privacy Basics for Australian Small Businesses",
    "Plain-English privacy basics for Australian small businesses using AI tools, chatbots and automation, and simple rules to keep customer data safe.",
    `Many owners want to use AI but worry about customer data. These basics help you use it safely.

## Quick answer

AI can be safe for a small business if you choose business versions of AI tools that do not train on your data, only give the AI the data it needs, tell customers how you use their information, and keep a person in control of important decisions. Check the Office of the Australian Information Commissioner (OAIC) guidance for your privacy obligations.

## Simple rules for safe AI use

1. Use business or team plans of AI tools, and check whether they use your data for training.
2. Do not paste sensitive customer data into free consumer chat tools.
3. Give automations access only to the systems and data they need.
4. Keep a record of what data each tool can see.
5. Keep a person in the loop for decisions about money, health, legal matters or complaints.

## Tell customers what you do

Update your privacy policy to say if you use AI tools or chatbots and how customer information is handled. If a chatbot talks to customers, make it clear they are talking to an AI.

## Questions to ask any AI provider

- Where is our data stored?
- Is our data used to train your models?
- Who can access it?
- How do we delete it?

## When to get advice

If you handle health, financial or children's information, or you are unsure of your obligations, get advice and read the OAIC guidance before you start.`,
    "cat-automation", ["service-ai-consulting", "service-ai-automation", "service-ai-chatbot"],
    [["Do AI tools use my business data for training?", "Some do and some do not. Business plans often let you turn training off. Always check the provider's settings and terms."], ["Do I need to tell customers I use a chatbot?", "It is good practice to make clear when customers are talking to an AI and to explain AI use in your privacy policy."], ["Where can I check my privacy obligations?", "The Office of the Australian Information Commissioner (OAIC) publishes guidance for businesses."]],
    { focusKeyword: "ai privacy small business australia", secondaryKeywords: ["is ai safe for business data", "ai data security small business", "chatbot privacy australia", "using chatgpt with customer data"], metaTitle: "Is AI Safe for Business Data? Privacy Basics for Small Business", metaDescription: "Plain-English privacy basics for Australian small businesses using AI tools, chatbots and automation, with simple rules to keep customer data safe.", quickAnswer: "AI can be safe if you use business versions of AI tools that do not train on your data, give the AI only the data it needs, tell customers how you use their information and keep a person in control of important decisions. Check OAIC guidance for your obligations.", keyFacts: ["Use business plans and check training settings", "Give AI only the data it needs", "Explain AI use in your privacy policy"], about: [entity("Office of the Australian Information Commissioner", "GovernmentOrganization", ["https://www.oaic.gov.au/"])] });

  A("what-to-automate-first", "post-what-to-automate-first", "What to Automate First in Your Business: A 5-Step Workflow Check",
    "A simple 5-step way to find the work in your business that is worth automating first, so AI saves real hours instead of adding complexity.",
    `The biggest mistake with automation is starting with the most exciting idea instead of the most useful one.

## Quick answer

List your repeat tasks, note how often each happens and how long it takes, then pick the one that happens often, follows clear rules, uses information already in your systems, and is low risk if something goes wrong. Automate that one first, measure the hours saved, then move to the next.

## Step 1: List your repeat tasks

Spend one week writing down every task you or your team repeat: replying to enquiries, sending quotes, data entry, invoices, reminders, reports.

## Step 2: Score each task

For each task, note how often it happens and how long it takes. Multiply them to see the weekly time cost.

## Step 3: Check the rules

Can you explain the task as clear steps? If the steps are clear, it is a good automation candidate. If it needs judgement every time, keep a person on it.

## Step 4: Check the risk

Ask what happens if it goes wrong. Start with tasks where a mistake is easy to spot and fix, such as reminders or data entry, not refunds or contracts.

## Step 5: Automate one, then measure

Build one automation, track the time saved for a month, and fix any problems. Then pick the next task.

## Good first automations

- Enquiry replies and sorting
- Quote follow-ups
- Invoice reminders
- Copying data between your website, email and CRM
- Weekly reports`,
    "cat-automation", ["service-ai-consulting", "service-ai-automation", "service-ai-agents"],
    [["How do I know if a task is worth automating?", "If it happens often, follows clear steps and takes real time each week, it is usually worth automating."], ["Should I automate everything at once?", "No. Automate one task, measure the result, fix problems, then move to the next."], ["Can you help us find what to automate?", "Yes. Our AI consulting starts with a workflow check that finds the tasks worth automating first."]],
    { focusKeyword: "what to automate in my business", secondaryKeywords: ["business process automation ideas", "workflow audit small business", "where to start with ai automation", "ai consulting geelong"], metaTitle: "What to Automate First: A 5-Step Workflow Check", metaDescription: "A simple 5-step way to find the work worth automating first in your business, so AI saves real hours instead of adding complexity.", quickAnswer: "List your repeat tasks, note how often each happens and how long it takes, then automate first the one that happens often, follows clear rules, uses data already in your systems and is low risk. Measure the hours saved, then move on.", keyFacts: ["Start with the most frequent, rule-based task", "Begin with low-risk work", "Automate one task, measure, then expand"] });

  return industries;
}

export function industryList() { return industries; }
