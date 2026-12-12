export interface CarnivalMetric {
  value: string;
  label: string;
}

export interface CarnivalProject {
  id: string;
  act: string;
  num: string;
  year: string;
  category: string;
  title: string;
  subtitle: string;
  href: string;
  image: string;
  imageAlt: string;
  videoSrc?: string;
  metrics: CarnivalMetric[];
}

export interface CarnivalFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CARNIVAL_PROJECTS: CarnivalProject[] = [
  {
    id: "mavanta",
    act: "ACT I",
    num: "01",
    year: "2025",
    category: "HealthTech · Clinical OS",
    title: "Mavanta: Unified Clinical & Parent Hub",
    subtitle:
      "Designing a production clinical operating system for therapy centers—unifying assessments, IEPs, parent reports, and billing in one calm workspace.",
    href: "/work/mavanta",
    image: "/assets/mavanta/story_unified_hub_1786164285530.png",
    imageAlt: "Mavanta unified clinical and parent hub interface",
    metrics: [
      { value: "100%", label: "Device Compat" },
      { value: "15s QR", label: "Check-In Lock" },
      { value: "Live", label: "mavanta.in" },
    ],
  },
  {
    id: "agriculture",
    act: "ACT II",
    num: "02",
    year: "2025",
    category: "Digital Transformation · Government",
    title: "Empowering TN Government through Digital Solutions",
    subtitle:
      "Redesigning TNAU's agriculture marketplace from a manual single-vendor system to an automated multi-vendor platform—reducing order cancellations and driving Year-on-Year revenue growth.",
    href: "/work/tnau-agricart",
    image: "/assets/work/tnau.png",
    imageAlt: "TNAU AgriCart multi-vendor branch order management interface",
    metrics: [
      { value: "₹77L+/mo", label: "Monthly Sales" },
      { value: "15×", label: "Vendor Scale" },
      { value: "2023–25", label: "B2B SaaS" },
    ],
  },
  {
    id: "skilllync",
    act: "ACT III",
    num: "03",
    year: "2022",
    category: "Ed-Tech Redesign · LMS",
    title: "Improving Student Experience with Ed-tech Platform",
    subtitle:
      "Revamping Skill-Lync's post-sales student experience—from NPS analysis and qualitative research to redesigning mentoring sessions and the LMS interface.",
    href: "/work/skill-lync",
    image: "/assets/work/skilllync.png",
    imageAlt: "Skill-Lync LMS student dashboard usability audit and redesign",
    metrics: [
      { value: "2,141", label: "NPS Audits" },
      { value: "O3 Flow", label: "Mentoring" },
      { value: "2022", label: "LMS Revamp" },
    ],
  },
  {
    id: "v2web",
    act: "ACT IV",
    num: "04",
    year: "2020",
    category: "Legacy Modernization · SaaS",
    title: "QueueBuster Web Application Redesign",
    subtitle:
      "A complete redesign of the QueueBuster POS web app—solving speed, navigation, and usability issues across 11 modules with 100s of wireframes and a full design system.",
    href: "/work/queuebuster",
    image: "/assets/work/v2.png",
    imageAlt: "QueueBuster web application reactive dashboard mockup on laptop",
    metrics: [
      { value: "11", label: "Modules" },
      { value: "100s", label: "Wireframes" },
      { value: "System", label: "Design Core" },
    ],
  },
  {
    id: "qbapp",
    act: "ACT V",
    num: "05",
    year: "2019",
    category: "POS Application · Retail",
    title: "Improving QueueBuster Android Application",
    subtitle:
      "Redesigning the POS Android app to reduce support calls—tackling feature visibility, cart customization, product information, and complex create-product flows.",
    href: "/work/qbapp",
    image: "/assets/work/qbapp.png",
    imageAlt: "QueueBuster Android POS tablet application billing interface",
    metrics: [
      { value: "30,000+", label: "Merchants" },
      { value: "Offline", label: "POS Billing" },
      { value: "2019", label: "Android App" },
    ],
  },
  {
    id: "estore",
    act: "ACT VI",
    num: "06",
    year: "2021",
    category: "E-Commerce Platform · Storefront",
    title: "Khata & eStore: Universal Commerce",
    subtitle:
      "Designing a storefront builder and digital Khata credit ledger for QueueBuster's Android POS app, replacing traditional notebooks for Kirana, Retail, Services, and Hospitality.",
    href: "/work/estore",
    image: "/assets/work/estore.png",
    imageAlt: "QueueBuster eStore multi-vertical commerce architecture diagram",
    metrics: [
      { value: "4+", label: "Verticals" },
      { value: "POS + Web", label: "Ledger Sync" },
      { value: "2021", label: "Storefront" },
    ],
  },
];

export const CARNIVAL_ABOUT_PARAGRAPHS = [
  "I’m a designer who’s genuinely fascinated by human psychology and the puzzle of building complex systems. I’m not one to just 'move pixels'—I’d much rather dig into the research to make sure we’re tackling the right problems from the start. Whether I’m untangling a complex legacy workflow or architecting something brand new in the AI space, I love teaming up with engineers and PMs to turn a messy shared vision into a polished, user-tested reality that actually works for people.",
  "For 7 years, I have developed a diverse portfolio of digital products, from Therapy Management, E-learning, point of sale solutions to specialized projects in land acquisition, AI, and government services.",
];

export const CARNIVAL_FAQ_ITEMS: CarnivalFaqItem[] = [
  {
    id: "why-designer",
    question: "Why I chose to become a designer?",
    answer:
      "I’ve always been fascinated by how the 'small things' in daily usage define a product’s success—from the tactile feel of an iPod 20 years ago to the intuitive interface of a modern car. From sending messages to aliens 👽 in the 70s to training modern Large Language Models (LLMs) today, everything is the result of deeply considered design. I started tinkering with tech in school, voiding Nokia 📱 warranties before I even had a driver's license. I was obsessed with overhauling Symbian UIs just to make them look cool. That eventually spiraled into a full-blown obsession with the Nexus 7, where I spent way too many nights flashing CyanogenMod over KitKat 🍫 and praying I didn't end up with a very expensive paperweight. I chose design because I wanted to understand how user experience shapes and improves a product over time. My journey began with an obsession with Material Design, which taught me that great design isn't just about color; it’s about research-backed systems that scale. I thrive on understanding user perspectives, validating flows, and iterating based on feedback to bring creative clarity to complex systems. Beyond systems, I am deeply driven by the psychology 🧠 of interaction. I am fascinated by frameworks and systems of Socionics and MBTI to better understand the vast spectrum of human personalities—specifically how common sense varies and why some users think in 'fact-based' logic while others rely on 'intuitive' patterns. I thrive on translating these diverse user perspectives into validated flows, using feedback to bring creative clarity to complex systems.",
  },
  {
    id: "teams",
    question: "What I have learned so far working with teams?",
    answer:
      "Working with different teams has taught me that every company has a unique culture, workflow, and set of priorities. I’ve learned how to quickly map out new processes and integrate them into efficient flows. Most importantly, I’ve realized that being a great teammate means being reliable and accountable. I prioritize moving fast with quick validations and constant feedback loops. I’ve also learned never to compromise on communication; I make it a point to seek out and accept feedback early and often to ensure I’m collaborating effectively across different departments.",
  },
  {
    id: "process",
    question: "What’s my design process?",
    answer:
      "I believe every company or client has a different way of working. I like to move quickly by first understanding the project goals, performing a quick competitive audit, and analyzing any available data or requirements. Once I have the flows built, I get them in front of users and the team as fast as possible. For me, asking questions and taking feedback early and often is the only way to move from just a ‘beautiful interface’ to a validated, scalable system that actually solves the human problem.",
  },
  {
    id: "ai-in-design",
    question: "What I think about AI in Design?",
    answer:
      "The rapid evolution of AI tools in 2025, from Figma’s automation features to Cursor, has fundamentally changed our workflow by acting as a powerful accelerator for building design systems and rapid prototyping. I believe AI is excellent at handling the 'heavy lifting' of UI components and helping us validate ideas quickly; however, it still hits a wall when it comes to truly complex user flows and unique business logic. In my experience, the most critical design data often exists offline—in the physical way a user interacts with their environment or in specialized workflows that haven't been documented on the internet. Ultimately, while AI can assist in the process and help us visualize solutions, it cannot replace the deep, human-centric research and empathy required to solve original, high-stakes problems that require a real understanding of a user's unique context.",
  },
];
