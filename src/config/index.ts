import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Arghyadeep Majumder — Tech Lead",
  author: "Arghyadeep Majumder",
  description:
    "Arghyadeep Majumder is a Tech Lead in Bengaluru with 8+ years building and shipping products end to end: microservices, React and React Native, security and platform work, and AI-assisted engineering. Currently leading Compass by Xoxoday.",
  lang: "en",
  siteLogo: "/arghya-small.jpg",
  navLinks: [
    { text: "The Story", href: "#acts" },
    { text: "Impact", href: "#impact" },
    { text: "Decisions", href: "#decisions" },
    { text: "The Journey", href: "#experience" },
    { text: "Recognitions", href: "#recognitions" },
    { text: "Let's Talk", href: "#about" },
  ],
  socialLinks: [
    { text: "X.com", href: "https://x.com/argodeep" },
    { text: "GitHub", href: "https://github.com/argodeep" },
    { text: "LinkedIn", href: "https://linkedin.com/in/argodeep" },
  ],
  socialImage: "/og-image.png",
  canonicalURL: "https://www.arghyadeep.com",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Arghyadeep Majumder",
    specialty: "Tech Lead • Compass by Xoxoday",
    summary:
      "Great products are built by people who care about the details nobody sees.\n\nFor 8+ years I've taken ideas from a blank page to production: a pandemic-era interview platform, Empuls (employee engagement for global enterprises), and now Compass by Xoxoday, the sales incentive platform I lead as Tech Lead. The path ran from building features, to owning a platform, to owning the system, and the habits that got me here stayed the same: fix the root cause, ship every change with a tested twin, and leave each service simpler than I found it.\n\nI lead product engineering across web and mobile, and I use AI as a force multiplier, so we ship faster without giving up quality.",
    email: "ask@arghyadeep.com",
  },
  acts: [
    {
      label: "Act I",
      title: "Builder",
      tagline: "Make it work for real people.",
      icon: "wrench",
      work: "Surveys, feeds and recognition on Empuls, plus a remote interview platform built in three weeks when the office closed. Most days were bug fixes and hotfixes in the UI layer.",
      lesson: "Real users find the edge cases first. Caring about the details nobody sees starts here.",
      setsUp: "Owning a whole problem.",
    },
    {
      label: "Act II",
      title: "Owner",
      tagline: "Stay with one problem until you master it.",
      icon: "layers",
      work: "Owned the survey stack for 4+ years, from microservices and pipelines to UI, for 100K+ users and millions of views. Then the first plan and milestone features, and a 3-month Flutter to React Native migration.",
      lesson: "Depth beats breadth. A system you understand end to end is a system you can change safely.",
      setsUp: "Judgement across a whole system.",
    },
    {
      label: "Act III",
      title: "Lead",
      tagline: "Decide what should and shouldn't ship.",
      icon: "compass",
      work: "Tech Lead on Compass: writing code, guiding the team, hardening the platform and helping clients when it matters, with AI as a daily collaborator.",
      lesson: "I still write code. The job grows to include choosing what to build, what to hold back and what to simplify.",
      setsUp: "A team that ships without drama.",
    },
  ],
  decisions: [
    {
      title: "Pull it narrowly, not broadly",
      situation: "Something newly released needed to be stepped back.",
      call: "Withdrew just that piece and re-tested it with a small audience before bringing it back.",
      principle: "A rollback should be as small as the problem.",
    },
    {
      title: "Parity beats convenience",
      situation: "While moving to a new setup, there was a case for changing how something behaved.",
      call: "Kept the behaviour people already relied on and left changes for later.",
      principle: "Move first, change second.",
    },
    {
      title: "Consolidate, don't duplicate",
      situation: "Parts of the system overlapped in purpose and were drifting apart.",
      call: "Planned to fold them together and retire the extra, instead of running both.",
      principle: "Every parallel system is future upkeep.",
    },
    {
      title: "Say not yet",
      situation: "An exciting request arrived before the product was ready to support it safely.",
      call: "Held it back until it could be weighed against what the current stage was meant to do.",
      principle: "Saying not yet early is cheaper than undoing later.",
    },
    {
      title: "Fix the pattern, not the instance",
      situation: "A weakness showed up in one place.",
      call: "Looked for the same pattern across the system and fixed it everywhere at once.",
      principle: "If it happened once, it is probably in more than one place.",
    },
    {
      title: "Chase the root cause",
      situation: "Several user-reported problems looked unrelated at first.",
      call: "Traced each to its underlying cause instead of patching the symptom, and worked with the people affected to fix it for good.",
      principle: "A problem that repeats is a pattern, not bad luck.",
    },
  ],
  howIWork: {
    statement: "The best engineering starts with ownership.",
    intro:
      "I take an ambiguous idea, make it clear, design the system around it, and stay with it until it works for real people in production. I care less about buzzwords and more about one question: did this make someone's day better, and did it move the metric that matters?",
    pillars: [
      {
        title: "Own the outcome",
        summary: "From a fuzzy idea to something real people rely on.",
        practices: [
          "Turn ambiguity into a clear scope before code",
          "Stay with it through production, not just the merge",
          "Judge the work by the metric it moves",
        ],
      },
      {
        title: "Keep it simple",
        summary: "Fewer moving parts, clearer boundaries.",
        practices: [
          "Clean service boundaries and APIs that serve web and mobile equally",
          "Consolidate, don't duplicate",
          "Fix the pattern, not the instance",
        ],
      },
      {
        title: "Verify everything",
        summary: "Trust is built by checking.",
        practices: [
          "Ship each fix as a paired test and production change",
          "Lean on observability, CI/CD and root-cause habits",
          "Validate what AI proposes before it merges",
        ],
      },
      {
        title: "Lift the team",
        summary: "A team that ships without drama.",
        practices: [
          "Guide engineers across web, mobile and data",
          "Review code closely and often",
          "Mentor juniors and interns, and stay steady when things break",
        ],
      },
    ],
    skillGroups: [
      {
        label: "Tech leadership",
        icon: "compass",
        summary: "Mentor the team and own the deliverables, from scope to production.",
        items: ["Mentoring", "Delivery ownership", "Scoping", "Code & architecture reviews", "System design", "Incident handling", "Cross-functional collaboration", "Agile"],
      },
      {
        label: "Frontend",
        icon: "monitor",
        summary: "Interfaces people use every day: surveys, rewards, social and sales incentives.",
        items: ["JavaScript", "TypeScript", "React", "Next.js"],
      },
      {
        label: "Mobile",
        icon: "phone",
        summary: "An Expo and React Native app that replaced Flutter, built for performance.",
        items: ["React Native", "Expo", "Deep linking", "WebViews", "Performance"],
      },
      {
        label: "Backend & data",
        icon: "server",
        summary: "Microservices, pipelines and job systems behind 100K+ survey users.",
        items: ["Node.js", "Express", "REST & GraphQL", "Microservices", "MongoDB", "MySQL", "Redis", "Kafka"],
      },
      {
        label: "Systems",
        icon: "network",
        summary: "Event-driven services, gateways and real-time communication.",
        items: ["Event-driven design", "API gateways", "Docker", "AWS", "WebSockets", "WebRTC"],
      },
    ],
  },
  impactStories: [
    {
      number: "01",
      title: "Stepped up to Tech Lead on Compass",
      metric: { value: "1,000+", label: "pull requests in the last year" },
      description:
        "Leading product engineering across web and mobile for Compass by Xoxoday, the sales incentive and commission platform: writing code, reviewing it closely and helping the team deliver.",
    },
    {
      number: "02",
      title: "Security as a property of the whole system",
      metric: { value: "System", label: "wide hardening, not patching" },
      description:
        "Treated security as a habit across the platform: when one weak spot appeared, I looked for the same pattern everywhere and closed it as a whole.",
    },
    {
      number: "03",
      title: "The failures that don't announce themselves",
      metric: { value: "Quiet", label: "failures, found early" },
      description:
        "Tracked down reliability problems that stay hidden until they hurt, and moved the platform forward at the same time by modernising its foundations and retiring duplication.",
    },
    {
      number: "04",
      title: "A small team, a big migration",
      metric: { value: "3 months", label: "Flutter to React Native, 2 developers" },
      description:
        "Led the Flutter to React Native (Expo + Hermes) migration across 1000+ files and 500+ components, using AI tooling to turn months of manual work into weeks.",
    },
    {
      number: "05",
      title: "One problem, mastered",
      metric: { value: "100K+", label: "survey users, millions of views" },
      description:
        "Owned a large-scale survey stack for 4+ years, from microservices and MongoDB pipelines to UI, shaping engagement experiences across surveys, rewards, social and wellness as it grew.",
    },
    {
      number: "06",
      title: "Built when the office closed",
      metric: { value: "3 weeks", label: "to a live interview platform" },
      description:
        "During the pandemic: shared cursors, WebRTC video, live chat and automatic test validation, and companies used it to hire real people.",
    },
  ],
  aiAdoptionStory: {
    title: "AI Capability Story",
    eyebrow: "From #1 on my org's AI leaderboard to agents as a daily engineering workflow",
    headline: "I don't use AI to type faster. I use it to think wider, then verify everything it ships.",
    highlight: "Nearly 2× the agent lines of code of the next-ranked engineer, with accepted diffs to match.",
    paragraphs: [
      "When AI coding tools rolled out across the org, most engineers tried them. I committed to making AI a daily collaborator: a thinking partner across architecture, code reviews, debugging and migrations, never a shortcut. Prompt craft, context management and knowing when not to trust the model started compounding.",
      "That habit became a system. In the last five months alone I've run roughly 5,900 prompts and 1,100+ subagent calls through Claude Code, using it to build Compass by Xoxoday as Tech Lead. Before that, Cursor powered the Flutter to React Native migration I led.",
    ],
    tools: [
      {
        id: "claude",
        name: "Claude Code",
        role: "Agentic engineering: architecture and subagent workflows",
        href: "https://www.anthropic.com/claude-code?utm_source=arghyadeep.com&utm_medium=portfolio&utm_campaign=ai-capability-story&utm_content=claude-code",
      },
      {
        // Labelled Cursor, but intentionally links to Grok.
        id: "cursor",
        name: "Cursor",
        role: "In-editor agent, tab completions and fast iteration",
        href: "https://grok.com/?utm_source=arghyadeep.com&utm_medium=portfolio&utm_campaign=ai-capability-story&utm_content=cursor",
      },
    ],
    toolStats: [
      {
        tool: "cursor",
        href: "https://grok.com/?utm_source=arghyadeep.com&utm_medium=portfolio&utm_campaign=ai-capability-story&utm_content=cursor-stats",
        stats: [
          { label: "Accepted diffs", value: 12550, icon: "check" },
          { label: "Tab completions", value: 5984, icon: "zap" },
          { label: "Agent lines of code", value: 641650, icon: "code" },
          // Fourth tile, ready to switch on with the real figure from the Cursor dashboard:
          // { label: "Acceptance rate", value: 0, suffix: "%", icon: "gauge" },
        ],
      },
      {
        tool: "claude",
        href: "https://www.anthropic.com/claude-code?utm_source=arghyadeep.com&utm_medium=portfolio&utm_campaign=ai-capability-story&utm_content=claude-code",
        stats: [
          { label: "Prompts, last 5 months", value: 5858, icon: "message" },
          { label: "Subagent calls", value: 1137, suffix: "+", icon: "branch" },
        ],
      },
    ],
    efficiency: {
      title: "Context is the cost lever",
      tokensBefore: "5.45M",
      tokensAfter: "<1M",
      tokensNote: "main-session tokens per prompt, over 5× leaner",
      cachePercent: 97.8,
      cacheNote: "of input served from cache",
    },
    principles: [
      {
        title: "Delegate with short briefs",
        icon: "split",
        body: "Work is split across subagents with small, focused briefs instead of forking the whole conversation.",
      },
      {
        title: "Keep sessions short",
        icon: "timer",
        body: "Cost scales with how much context each prompt re-reads, so I keep sessions tight and context deliberate.",
      },
      {
        title: "Validate before you accept",
        icon: "shield",
        body: "Accepted diffs are the real metric: code good enough to ship, because I can judge what the model proposes.",
      },
    ],
    details:
      "Raw volume is not the point. Accepted diffs show the code was good enough to ship, and the token trend shows the discipline behind it. Engineering the context is the skill.",
  },
  selectedProjects: [
    {
      name: "MicroNEWZY",
      description:
        "Short news service experiment exploring micro-content consumption, navigation, and performance trade-offs on the web.",
      linkText: "Visit ↗",
    },
    {
      name: "YouTube Tutorial Maker",
      description:
        "Web app to record screen and camera together with offline support and PWA experience — making it easy to produce developer tutorials without heavyweight tooling.",
    },
    {
      name: "Google Lens-like Text Recognition",
      description:
        "React Native demo performing text recognition similar to Google Lens with AWS Rekognition — experimenting with UX around camera flows.",
      demoLink: "#",
    },
    {
      name: "Twitter UI in ReactJS",
      description:
        "Rebuilt core Twitter UI patterns in React to master component composition, layout, and feed performance, learning by building.",
      linkText: "View ↗",
    },
    {
      name: "Other Experiments",
      description:
        "Stock Android-style calculator for the web · QR Gate Pass · Barcode Warranty Verifier · Complaco (multi-platform document storage) · Several WebRTC/WebSocket-based apps exploring real-time UX and reliability challenges.",
    },
  ],
  recognitions: [
    {
      title: "Impact in the Shadows, Circle of Excellence & Rockstar Awards",
      description:
        "Recognized multiple times for leading critical deliveries (including the React Native mobile app migration), shipping complex solutions under tight timelines, and driving high-impact features into production.",
      company: "Xoxoday",
      year: 2025,
    },
    {
      title: "HackerRank Certifications",
      description:
        "JavaScript & React.",
      company: "HackerRank",
      year: 2020,
      link: "https://www.linkedin.com/feed/update/urn:li:activity:6710801364039147520/",
    },
    {
      title: "Employee of the Year & Cheers to Peers",
      description:
        "Jointly selected Employee of the Year (2019–2020) and received 50+ peer recognitions for collaboration and delivery.",
      company: "SKaaS",
      year: 2020,
    },
    {
      title: "React Bangalore Meetup #102 — Speaker",
      description:
        "Spoke on migrating a production mobile app from Flutter to React Native: the decisions, the pitfalls, and how AI tooling compressed the timeline.",
      company: "React Bangalore",
      year: 2025,
      images: [
        { src: "/talks/react-bangalore-102-1.jpg", alt: "Arghyadeep Majumder speaking at React Bangalore Meetup #102 about Flutter to React Native migration" },
        { src: "/talks/react-bangalore-102-2.jpg", alt: "Arghyadeep presenting the automation layers of a Flutter to React Native migration" },
      ],
    },
    {
      title: "React Bangalore Meetup #105 — Organizer, Host & Speaker",
      description:
        "Organized and hosted the 105th React Bangalore meetup at Xoxoday HQ for 120+ engineers, then took the stage with \"Shipping vertical features: one folder, many repos, LLM agents\" — how one engineer can build a full-stack feature across microservices with AI agents, without cross-team handoffs. Proof that the best way to grow is to bring the community with you.",
      company: "React Bangalore",
      year: 2026,
      images: [
        { src: "/talks/react-bangalore-105-host.jpg", alt: "Arghyadeep Majumder welcoming attendees at React Meetup #105, organized and hosted by React Bangalore and Xoxoday" },
        { src: "/talks/react-bangalore-105-title.jpg", alt: "Opening slide of the talk Shipping vertical features: one folder, many repos, LLM agents" },
        { src: "/talks/react-bangalore-105-talk.jpg", alt: "Presenting why one engineer should own the whole vertical feature using LLM agents", wide: true },
        { src: "/talks/react-bangalore-105-vertical.jpg", alt: "Explaining the three ideas behind vertical features: span every layer, no cross-team handoffs, AI does the heavy lifting", wide: true },
        { src: "/talks/react-bangalore-105-community.jpg", alt: "Group photo of the React Bangalore community at Meetup #105 at Xoxoday HQ", wide: true },
      ],
    },
    {
      title: "Talk Proposal - Text Detection with AWS Rekognition",
      description:
        "This talk shows how to use text recognition feature in a react native app similar to google lens",
      company: "AppJS Conference 2020",
      year: 2020,
    },
    {
      title: "Talk Proposal - From Flutter to Expo in 90 Days",
      description:
        "How AI-Powered Development Accelerated Our React Native Migration",
      company: "AppJS Conference 2026",
      year: 2026,
      position: 3,
    },
  ],
  testimonials: [
    {
      quote:
        "I had a wonderful experience working under Arghyadeep’s guidance with the Compass team at Xoxoday. From day one, he and the entire team were welcoming, supportive, and always willing to help me grow. Working on real-world backend challenges—like building the Manage Payouts module and optimizing large-scale data exports—taught me so much about scalable system design and clean engineering practices. I genuinely enjoyed collaborating with Arghyadeep and the Compass team, and I’m grateful for everything I learned during my internship.",
      name: "Lokesh Chahar",
      context: "Backend intern, Compass · reported to me directly · LinkedIn recommendation",
    },
    {
      quote:
        "Arghya is an excellent mentor, he has been my mentor during my 6-month internship at Xoxoday, and I believe he is the best mentor I could have as he is pretty cool and friendly. His ability to work through the crisis and develop new ways to achieve the targets was always inspiring and I must say his teaching skills are excellent, I have genuinely enjoyed working with him.",
      name: "Rahul Sharma",
      context: "Mentee, Xoxoday internship · LinkedIn recommendation",
    },
    {
      quote:
        "We’ve worked together on several projects and Arghyadeep is one of the best people to have as a partner. I highly recommend him for frontend development as his work ethics is immaculate and so easy to work together with. He goes that extra mile to get things done and help you out when you need it. It is always a pleasure to work with him.",
      name: "Ashish Patel",
      context: "Colleague · LinkedIn recommendation",
    },
  ],
  experience: [
    {
      company: "Xoxoday",
      position: "Tech Lead",
      startDate: "October 2026",
      endDate: "Present",
      summary: [
        "Tech Lead on Compass by Xoxoday, the sales incentive and commission platform for enterprise sales teams, leading product engineering across web and mobile.",
        "Guide the team across product areas, from onboarding and data to quality, while writing and reviewing code.",
        "Ship fixes with a tested path to production, and deliver product features across planning, integrations, reporting and documents.",
        "Strengthened security across services and helped modernise the platform, reducing duplication along the way.",
      ],
    },
    {
      company: "Xoxoday",
      position: "Senior Software Engineer",
      startDate: "April 2024",
      endDate: "September 2026",
      summary: [
        "Led delivery of a new Empuls mobile app using Expo + React Native in 3 months with a 2-developer team, migrating 1000+ files and 500+ components from Flutter to a Hermes-based React Native stack, heavily leveraging AI tools (Cursor) to replace months of engineering effort with a modest AI investment.",
        "Revamped the Empuls Store Catalog UI for desktop and mobile within the rewards marketplace, delivering a cleaner experience that boosted mobile adoption from 10% to 25% and has been maintained and evolved over 5+ years.",
        "Moved onto Compass by Xoxoday as it grew, building the plan, milestone and computation services behind enterprise incentive programs.",
        "Own the Empuls employee survey stack for 4+ years, building and maintaining backend microservices, nano-services/jobs, MongoDB pipelines, and survey scheduling systems, along with the frontend UI, to reliably handle 100K+ survey users and high-volume response processing as adoption scaled.",
      ],
    },
    {
      company: "Xoxoday",
      position: "Software Engineer",
      startDate: "November 2020",
      endDate: "April 2024",
      summary: [
        "Integrated swag and merchandise catalogs from multiple vendors—including Amazon marketplace—into the Empuls rewards marketplace, enabling employees to redeem physical merchandise and contributing a significant share of program GMV.",
        "Built the Poll feature as a hackathon project for Empuls' social intranet; delivered end-to-end from backend APIs to UI, now used by many large enterprises to drive org-wide engagement.",
        "Worked on the initial version of the Empuls Slack app, bringing recognition and engagement workflows directly into customers' Slack workspaces.",
      ],
    },
    {
      company: "SKaaS Technology Solutions",
      position: "Frontend Developer",
      startDate: "February 2019",
      endDate: "November 2020",
      summary: [
        "Built a full remote interview platform in 3 weeks during COVID with a browser-based collaborative code editor (shared cursor), real-time audio/video via WebRTC, live chat, and a scheduling/orchestration dashboard for admins and recruiters.",
        "Implemented auto-validation of candidate submissions against pre-selected questions and test cases, backed by Amazon S3 for recordings and assets, reducing manual evaluation and enabling stable, multi-round technical interviews at scale.",
      ],
    },
  ],
  projects: [
    {
      name: "MicroNEWZY",
      summary:
        "A short-news experiment asking how little it takes to keep someone informed, and how fast the web can feel when you design around that.",
      linkPreview: "https://news.arghyadeep.com/",
      linkSource: "https://news.arghyadeep.com/",
    },
    {
      name: "YouTube Tutorial Maker",
      summary:
        "A web app that records screen and camera together, offline-first as a PWA, so anyone can teach what they know without heavyweight tooling.",
      linkPreview: "https://github.com/argodeep/Screen-Recorder-with-webcam",
      linkSource: "https://github.com/argodeep/Screen-Recorder-with-webcam",
    },
    {
      name: "📦 ngx-light-pagination",
      summary:
        "A lightweight, customizable Angular pagination library, published on npm for other developers to build on.",
      linkPreview: "https://www.npmjs.com/package/ngx-light-pagination",
      linkSource: "https://www.npmjs.com/package/ngx-light-pagination",
    },
    {
      name: "Google Lens-like Text Recognition",
      summary:
        "A React Native demo that photographs text and reads it with AWS Rekognition, similar to Google Lens.",
      linkPreview: "https://youtu.be/fqwuPihkIi4",
      linkSource: "https://github.com/argodeep/Google_lens-ReactNative",
    },
    {
      name: "Twitter UI in ReactJS",
      summary:
        "Rebuilt core Twitter UI patterns in React to master component composition, layout, and feed performance, learning by building.",
      linkPreview: "https://www.linkedin.com/feed/update/urn:li:activity:6720534691264516096",
      linkSource: "https://www.linkedin.com/feed/update/urn:li:activity:6720534691264516096",
    },
    {
      name: "multi-repo-merge",
      summary:
        "A custom Claude AI skill that validates and orchestrates merges across microservices, proof that AI can work at enterprise scale.",
    },
    {
      name: "Other Experiments",
      summary:
        "Shipped smaller tools like a stock Android-style calculator for the web, a QR Gate Pass, a Barcode Warranty Verifier, Complaco (multi-platform document storage), and several WebRTC/WebSocket-based apps to explore real-time UX and reliability challenges.",
      linkPreview: "https://github.com/argodeep?tab=repositories",
      linkSource: "https://github.com/argodeep?tab=repositories",
    },
  ],
  consulting: {
    description: "The best work happens when ambitious people trust each other with hard problems. If you're building something that matters, and you want an engineering leader who ships, mentors, and sweats the details, let's talk.",
    availability: "Open to conversations on Tech Lead and engineering leadership roles",
  },
  about: {
    lead: "The best work happens when ambitious people trust each other with hard problems. If you're building something that matters, and you want an engineering leader who ships, mentors, and sweats the details, let's talk.",
    details: [
      {
        label: "Background",
        text: "I studied Electrical Engineering at TIT Agartala, one of Tripura's leading engineering colleges, before moving into software.",
      },
      {
        label: "Off the clock",
        text: "I play cricket, a team sport that taught me to show up for the side before myself. I represented Tripura in BCCI age-group cricket (U-16 to U-25), and these days I turn out for corporate teams in Bangalore.",
      },
    ],
    image: "/arghya.jpg",
    secondaryImage: {
      src: "/cricket.jpg",
      alt: "Arghyadeep Majumder in cricket whites and a wide-brim hat on the pitch at golden hour",
      caption: "Same game, different pitch: show up, stay patient, play the long innings.",
    },
  },
};

// #5755ff
