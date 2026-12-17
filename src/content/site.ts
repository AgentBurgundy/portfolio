/**
 * Every word on aibaker.io lives here. Edit copy, pricing, and links in this
 * file; the components only lay it out.
 *
 * Things to fill in before launch are marked with `TODO`.
 */

export const site = {
  brand: {
    name: "AI Baker",
    domain: "aibaker.io",
    tagline: "Private AI that runs in your office, on your server, under your control.",
    description:
      "I install private, on-premises AI for professional firms: a ChatGPT-style assistant that searches your own files, runs on a server in your office, and never sends client data to the cloud. Assessment, pilot, rollout, then one flat monthly fee. Built and run by Ronald Barnhart.",
  },

  person: {
    name: "Ronald Barnhart",
    firstName: "Ronald",
    initials: "RB",
    title: "Founder, AI Baker",
    // TODO: confirm. The new target market is Chicago-suburb firms; change this if you're serving them on-site.
    location: "Austin, TX",
    // Local copy of Ronald's LinkedIn photo; keep the full square composition.
    photo: "/ronald.jpg",
    email: "ronald@aibaker.io",
    linkedin: "https://linkedin.com/in/ronaldbarnhart",
  },

  cta: {
    primary: "Book a 20-min call",
    secondary: "See a live demo",
    // TODO: point this at a Calendly/Cal.com/Google appointment link once one exists.
    // Until then it scrolls to the form at the bottom of the page.
    bookingUrl: "#contact",
  },

  hero: {
    eyebrow: "Private AI for CPA, law, engineering, and medical offices",
    headline: ["AI for your firm.", "Not for the cloud."],
    sub: "Your team gets a fast, ChatGPT-style assistant that knows your files: engagement letters, past projects, policies, the scanned archive nobody can search. It runs on a server in your office. Client data never leaves the building, and the price is one flat monthly fee.",
    trust: "Installed, secured, and managed by one engineer with 8+ years building production software. You talk to me, not a ticket queue.",
  },

  pain: {
    heading: "Your people are already using AI. You just can't see where the data goes.",
    body: "Staff paste client documents into free chatbots because it saves them an hour. Regulators and bar associations have noticed: the IRS now tells tax practitioners to protect taxpayer data when they use AI, the ABA says lawyers must understand where confidential information goes, and Illinois courts expect AI use to be supervised. Banning it doesn't work. Giving them a safe one does.",
    points: [
      {
        title: "Client data in someone else's cloud",
        text: "Every prompt into a consumer chatbot is a copy of your client's information on a server you don't control, under terms you didn't negotiate.",
      },
      {
        title: "Years of files nobody can search",
        text: "Old proposals, plan sets, workpapers, and memos sit on a file share. The answer exists. Finding it takes an afternoon or a senior person's memory.",
      },
      {
        title: "Per-seat AI bills that only go up",
        text: "Cloud AI is priced per user, per month, forever. Add five staff and the bill grows. A server you own doesn't care how many people use it.",
      },
    ],
  },

  automate: {
    heading: "What you get",
    sub: "A private AI workspace for your whole team, and the infrastructure underneath it, installed and run for you.",
    groups: [
      {
        key: "front",
        title: "For your team",
        blurb: "What staff see on day one.",
        items: [
          { title: "A private chat assistant", text: "Drafting, summarizing, rewriting, and Q&A in a familiar ChatGPT-style interface. Signed in with your existing Microsoft or Google accounts." },
          { title: "Answers from your own files", text: "Ask about any past project, policy, or engagement and get an answer with links to the source documents, so staff can check the work." },
          { title: "Connected to your tools", text: "Read-only hooks into the systems you already use (document management, practice software, shared drives) so the AI can look things up for you." },
          { title: "Permissions that match your firm", text: "Partners, staff, and admins see what they should. Matter or client folders stay walled off from people who shouldn't see them." },
        ],
      },
      {
        key: "back",
        title: "Under the hood",
        blurb: "What runs in your server closet.",
        items: [
          { title: "Open models on your hardware", text: "Current open-weight models served with Ollama or vLLM on a server sized to your team. No usage meter, no per-token fees." },
          { title: "Nothing leaves the building", text: "Prompts, documents, and answers stay on your network. No third-party AI vendor ever sees client data." },
          { title: "Secure remote management", text: "I monitor, patch, and update over an encrypted private network (Tailscale). No open ports, no VPN appliance to babysit." },
          { title: "Audit logs and backups", text: "Who asked what, and when, recorded on your server. Configuration and indexes backed up so a dead drive is an inconvenience, not a disaster." },
        ],
      },
    ],
  },

  industries: {
    heading: "Built for firms that can't be careless with data",
    sub: "Same platform, set up around how each kind of office actually works.",
    items: [
      {
        key: "cpa",
        title: "CPA and tax firms",
        text: "The IRS Office of Professional Responsibility's June 2026 AI guidelines put the duty to protect taxpayer data squarely on the practitioner. Keep returns, workpapers, and client letters on a server you control, and still let staff draft and research with AI.",
        examples: ["Summarize a client's prior-year file before the meeting", "Draft engagement letters and IRS notice responses", "Search years of workpapers in plain English"],
      },
      {
        key: "law",
        title: "Law firms",
        text: "ABA Formal Opinion 512 asks lawyers to understand how an AI tool handles confidential information before using it. The Illinois Supreme Court's AI policy expects lawyers to stay accountable for what it produces. Local AI makes the first question easy to answer.",
        examples: ["Find every prior brief on an issue across the firm's files", "First drafts of letters, motions, and summaries", "Matter-level access so ethical walls hold"],
      },
      {
        key: "engineering",
        title: "Engineering and municipal consultants",
        text: "Decades of reports, plan sets, specs, and council memos, mostly scanned, mostly unsearchable. Index them once and anyone on staff can find what the firm already knows.",
        examples: ["\"What did we recommend for that lift station in 2017?\"", "Pull specs and past proposal language for a new RFP", "Summarize long reports for a client or board"],
      },
      {
        key: "clinic",
        title: "Clinics and medical offices",
        text: "You don't need to fear the cloud to want control. A local system gives you a clear answer to where patient information goes, and a cost that doesn't change when you hire.",
        examples: ["Draft patient letters and referral summaries for review", "Answer staff questions from your own policies and procedures", "Predictable flat cost, no per-seat licensing"],
      },
    ],
  },

  steps: {
    heading: "How it works",
    sub: "Three phases. Each one has a clear deliverable, and you can stop after any of them.",
    items: [
      {
        n: "01",
        title: "Assessment",
        text: "A short on-site or video review of how your firm works, what data you hold, and where AI would save the most time. You get a written plan: use cases ranked by payoff, the hardware to buy, and a fixed price for the pilot.",
      },
      {
        n: "02",
        title: "Pilot",
        text: "I install the server and a working assistant for a small group, loaded with a real slice of your files. A few weeks of daily use tells you whether it earns its keep before you commit to more.",
      },
      {
        n: "03",
        title: "Rollout and managed service",
        text: "Everyone gets access, single sign-on is wired up, permissions are set, and the rest of the archive is indexed. Then I run it: updates, new models, monitoring, backups, and changes as your firm changes.",
      },
    ],
  },

  proof: {
    heading: "See it before you buy it",
    sub: "The fastest way to judge local AI is to use it. On the call I'll show a working private assistant answering questions from a sample document set, running on modest hardware, with nothing touching the cloud.",
    // TODO: record a 60-90 second screen capture of the local assistant answering from documents (with sources)
    // and paste the embed URL here to show it above the case studies.
    demoVideoUrl: null as string | null,
    cases: [
      {
        name: "Private AI lab",
        url: null as string | null,
        logo: null as string | null,
        kicker: "The stack I run every day",
        headline: "Local models, private chat, and document search on hardware I own",
        body: "I run the same stack I install for clients on my own servers: open models served locally, a private chat workspace, document search with citations, and agents that use tools, all reachable from anywhere over an encrypted private network and none of it dependent on a cloud AI vendor. It's how I test new models and configurations before they go anywhere near a client.",
        outcomes: [
          "Open models served with Ollama and vLLM on a consumer GPU",
          "Private chat workspace with per-user accounts",
          "Answers grounded in documents, with sources",
          "Managed remotely over Tailscale, no open ports",
        ],
        accent: "ink" as const,
      },
      {
        name: "CrewOS",
        url: "https://crewos.site" as string | null,
        logo: "/apps/crewos.png" as string | null,
        kicker: "Portfolio project · Custom business software",
        headline: "A complete operating system for a service business, with an AI assistant built in",
        body: "Leads, quotes, scheduling, invoicing, and payroll in one system, plus an AI assistant that drafts replies, chases quiet leads, and answers questions about the numbers. It's production software real crews use, and it's the same engineering discipline that goes into your install.",
        outcomes: [
          "Every lead, quote, job, and dollar in one place",
          "AI that drafts, chases, and explains the numbers",
          "Built, shipped, and maintained by me",
        ],
        accent: "ember" as const,
      },
    ],
  },

  offer: {
    heading: "Clear phases. One flat monthly fee.",
    sub: "No per-seat pricing, no per-token fees, no surprise usage bills. You own the hardware. I keep it running.",
    name: "Private AI, managed",
    // TODO: set real numbers. While null each phase says it's quoted on the call.
    phases: [
      { label: "Assessment", price: null as string | null, note: "Fixed fee, credited toward the pilot" },
      { label: "Pilot", price: null as string | null, note: "A few weeks with a small group on real files" },
      { label: "Managed service", price: null as string | null, note: "Flat monthly, everyone in the firm included" },
    ],
    setupNote: "Hardware is a one-time purchase you own. I spec it to your team size and budget.",
    includes: [
      "A written AI plan for your firm, ranked by payoff",
      "Server specified, installed, and secured in your office",
      "Private chat assistant with single sign-on",
      "Search and Q&A across your own documents, with sources",
      "Role- and folder-based permissions",
      "Remote monitoring, updates, and new models as they ship",
      "Audit logs and configuration backups",
      "A short policy your staff can follow, and training to match",
    ],
    // TODO (your call): a guarantee converts well but it's a business commitment.
    // Example: "If the pilot doesn't earn its keep, you don't pay for rollout." Hidden while null.
    guarantee: null as string | null,
  },

  about: {
    heading: "Who you'd be working with",
    paragraphs: [
      "I'm Ronald. I've been building software for over eight years, at S&P Global, BambooHR, and a handful of my own companies. The last few of those were AI products that do real work: reading and answering email, quoting, scheduling, and keeping the books straight.",
      "I also run my own AI on my own hardware: local models, private chat, document search, all managed remotely. When cloud AI started showing up in every professional's workflow, the obvious question was why firms that handle sensitive data weren't doing the same. Now they can, without hiring an IT department to do it.",
      "You won't get an account manager or a sales rep. You'll get me, my number, and a system you own.",
    ],
    facts: [
      { label: "Based in", value: "Austin, TX" },
      { label: "Building software", value: "8+ years" },
      { label: "Previously", value: "S&P Global, BambooHR" },
      { label: "Works with", value: "CPA and tax firms, law firms, engineering consultants, clinics, and other offices that handle sensitive data." },
    ],
  },

  // TODO: add 2 or 3 real quotes from customers. The section stays hidden while this is empty.
  testimonials: [] as Array<{
    quote: string;
    name: string;
    business: string;
    location?: string;
  }>,

  faq: {
    heading: "Questions firms ask",
    items: [
      {
        q: "Are local models actually good enough?",
        a: "For the work most offices do (drafting, summarizing, answering questions from your own documents) current open models are very capable, and they keep getting better. They won't match the very largest cloud models on every task. The pilot exists so you can judge on your own files before you commit.",
      },
      {
        q: "What hardware do we need?",
        a: "Usually one server with a modern GPU, sized to your headcount and how heavily people use it. A small office can start on a single workstation-class machine. I spec it during the assessment and you buy it outright, so there's no hardware markup hiding in the monthly fee.",
      },
      {
        q: "Does any data leave our office?",
        a: "No client data. Prompts, documents, and answers stay on your network. The only outside traffic is my encrypted management connection and software updates, and you can see and control both.",
      },
      {
        q: "Does this make us compliant?",
        a: "It removes the biggest risk (client data going to a third-party AI vendor) and gives you logs and access controls to show your work. Compliance is still your firm's call. I'll help you write a short AI-use policy, and I'm happy to work with your IT provider, malpractice carrier, or compliance advisor.",
      },
      {
        q: "We already have an IT provider. Does that matter?",
        a: "Not at all. I handle the AI server and stay out of the rest of your network. I'll coordinate with your IT person on things like firewall rules and single sign-on so nobody steps on anyone.",
      },
      {
        q: "What does it cost?",
        a: "A fixed fee for the assessment, a fixed price for the pilot, then one flat monthly fee for the managed service, no matter how many people use it. Hardware is a one-time purchase you own. Book a call and I'll give you real numbers once I know your team size.",
      },
    ],
  },

  contact: {
    heading: "Book a 20-minute call",
    sub: "Tell me about your firm and what you'd want AI to help with. I'll show you a live local demo and come back with a plan and a price. Or skip the form and email me directly.",
    success: "Got it. I'll email you within one business day.",
    messageLabel: "What would you want AI to help with?",
    messagePlaceholder: "We have 15 years of project files nobody can search, staff are pasting client docs into ChatGPT, we'd like drafting help but can't send data out...",
    businessPlaceholder: "Barnhart & Associates, CPAs",
  },

  footer: {
    otherWork: [
      { name: "vldt.ai", url: "https://www.vldt.ai/" },
      { name: "practiceinterview.ai", url: "https://practiceinterview.ai/" },
      { name: "firesaas.dev", url: "https://firesaas.dev/" },
    ],
    github: "https://github.com/AgentBurgundy",
    closing: "Your data stays in your building.",
  },
} as const;

export type CaseStudy = (typeof site.proof.cases)[number];
export type Industry = (typeof site.industries.items)[number];
