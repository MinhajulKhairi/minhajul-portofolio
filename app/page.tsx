import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import {
  CopyEmailButton,
  GmailIcon,
  HeroStats,
  ProjectExplorer,
  SkillHelper,
  SkillMatrix,
  type Project,
  type SkillGroup,
} from "@/components/PortfolioInteractions";

/* -------------------------------------------------------------------------- */
/* CONTACT                                                                    */
/* -------------------------------------------------------------------------- */

const EMAIL = "minhajulkhairi@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;
const GITHUB = "https://github.com/MinhajulKhairi";
const LINKEDIN = "https://www.linkedin.com/in/minhajulkhairi/";
const CV_PDF = "/Minhajul_Yusri_Khairi-CV.pdf";

/* -------------------------------------------------------------------------- */
/* PROJECTS — plain English                                                   */
/* -------------------------------------------------------------------------- */

const PROJECTS: Project[] = [
  {
    id: "churn",
    category: "banking",
    categoryLabel: "Banking Analytics",
    date: "Nov 2026",
    role: "Personal Project",
    title: "Which Bank Customers Are Worth Keeping?",
    short:
      "Helps a bank decide who should get a retention offer, so the budget goes to customers who actually bring in profit.",
    problem:
      "Banks usually send retention offers to anyone who looks likely to leave. Many of those customers have little or no money in their account, so the offer costs more than it saves.",
    approach:
      "I built a model that predicts which customers are likely to leave. Then, instead of ranking them only by that chance, I ranked them by how much profit the bank would keep if it saved them.",
    result:
      "In a simulation, this approach earned 47.5% more profit (€280.9K vs €190.4K with the usual method) and came out ahead in all 20 cost scenarios I tested.",
    note: "Built on a public Kaggle dataset. Profit numbers come from a simulation, not a real bank campaign.",
    badges: [
      { text: "+47.5% profit", tone: "emerald" },
      { text: "20/20 wins", tone: "neutral" },
    ],
    metrics: [
      { value: "+47.5%", label: "More profit (simulated)", tone: "emerald" },
      { value: "€280.9K", label: "Profit vs €190.4K before", tone: "neutral" },
      { value: "20 / 20", label: "Cost scenarios won", tone: "cobalt" },
    ],
    chart: {
      title: "Simulated profit",
      caption: "Higher is better",
      bars: [
        { label: "Usual method", value: 190.4, display: "€190.4K" },
        { label: "My approach", value: 280.9, display: "€280.9K", highlight: true },
      ],
    },
    tools: ["Python", "LightGBM", "SHAP", "Google Colab"],
    skills: ["Python", "Machine Learning", "Data Cleaning & EDA", "Google Colab", "GitHub"],
    image: "/projects/churn.png",
    link: "https://github.com/MinhajulKhairi/bank-churn-casa-retention",
    linkLabel: "View on GitHub",
  },
  {
    id: "sv-decline",
    category: "banking",
    categoryLabel: "Credit Card Analytics",
    date: "Nov 2026",
    role: "Personal Project",
    title: "Why Did Credit Card Spending Drop?",
    short:
      "Finds the real reason behind a sudden drop in card spending and flags the merchants most likely to drop next.",
    problem:
      "Credit card spending fell 0.8% in late 2019 after growing 1.1% earlier that year, and there was no obvious business reason for it.",
    approach:
      "I broke the drop down by merchant type to see which ones pulled the total down, checked which changes were real and not just random noise, and built a model that warns early about merchants at risk.",
    result:
      "Airlines (−13.9%) turned out to be the main cause. The 10% of merchants the model marked as riskiest were 4.6× more likely to see a spending drop.",
    note: "Built on a synthetic (simulated) credit card dataset from IBM TabFormer. The model predicts risk; it does not prove cause.",
    badges: [
      { text: "Airlines −13.9%", tone: "cobalt" },
      { text: "4.6× better", tone: "neutral" },
    ],
    metrics: [
      { value: "−13.9%", label: "Airlines: the main cause", tone: "cobalt" },
      { value: "−0.8%", label: "Total spending drop", tone: "neutral" },
      { value: "4.6×", label: "Better at spotting at-risk merchants", tone: "emerald" },
    ],
    chart: {
      title: "What happened to spending",
      caption: "Change vs the year before",
      bars: [
        { label: "Early 2019 (all)", value: 1.1, display: "+1.1%" },
        { label: "Late 2019 (all)", value: -0.8, display: "−0.8%" },
        { label: "Airlines, late 2019", value: -13.9, display: "−13.9%", highlight: true },
      ],
    },
    tools: ["Python", "LightGBM", "Google Colab"],
    skills: ["Python", "Machine Learning", "Data Cleaning & EDA", "Google Colab", "GitHub"],
    image: "/projects/sv-decline.png",
    // TODO: ganti dengan URL repo project SV setelah repo dibuat public
    link: "https://github.com/MinhajulKhairi/credit-card-spending-volume-diagnostics",
    linkLabel: "View on GitHub",
  },
  {
    id: "absa",
    category: "nlp-vision",
    categoryLabel: "Language AI",
    date: "Oct 2025 — Jan 2026",
    role: "Undergraduate Thesis",
    title: "Reading Student Reviews Automatically",
    short:
      "An AI model that reads student reviews in Indonesian and tells whether each part of campus service is praised or criticized.",
    problem:
      "Reading campus service reviews by hand is slow, and one review often talks about several things at once, like lecturers and facilities. There were also very few labeled examples to learn from.",
    approach:
      "I used an LLM to write 1,000+ realistic practice reviews, then trained an Indonesian language model (IndoBERT) to judge 4 service areas separately. I put the model in a simple web dashboard.",
    result:
      "On real reviews it had never seen before, the model scored 75.49% (F1-score). This shows that practice data written by AI can teach a model to understand real reviews.",
    badges: [
      { text: "75.49% F1", tone: "cobalt" },
      { text: "4 areas", tone: "neutral" },
    ],
    metrics: [
      { value: "75.49%", label: "Score on real reviews (F1)", tone: "cobalt" },
      { value: "1,000+", label: "AI-written practice reviews", tone: "neutral" },
      { value: "4 areas", label: "Service areas checked (12 labels)", tone: "emerald" },
    ],
    tools: ["Python", "IndoBERT", "Hugging Face", "Streamlit"],
    skills: [
      "Python",
      "NLP",
      "Model Fine-Tuning",
      "Prompt Engineering",
      "Streamlit",
      "Google Colab",
      "GitHub",
    ],
    image: "/projects/absa.png",
    link: "https://github.com/MinhajulKhairi/absa-mipa-unhas",
    linkLabel: "View on GitHub",
  },
  {
    id: "classify",
    category: "nlp-vision",
    categoryLabel: "Computer Vision",
    date: "Nov 2024",
    role: "AI Trainer",
    title: "Classify — Face-Based Attendance",
    short:
      "A camera-based attendance system that recognizes students' faces in real time, so no one has to call names.",
    problem:
      "Taking attendance by hand wastes class time and makes it easy for someone to sign in for a friend.",
    approach:
      "I prepared 3,873 face photos taken from different angles and lighting, then trained a face-detection model (YOLOv8) to find faces from a live camera.",
    result:
      "The model scored 0.995 out of 1 on the standard detection accuracy test (mAP@0.5), fast enough to run live in a classroom.",
    badges: [
      { text: "0.995 score", tone: "emerald" },
      { text: "Real-time", tone: "neutral" },
    ],
    metrics: [
      { value: "0.995", label: "Detection score (out of 1)", tone: "emerald" },
      { value: "3,873", label: "Face photos prepared", tone: "neutral" },
      { value: "Live", label: "Works with a live camera", tone: "cobalt" },
    ],
    tools: ["Python", "YOLOv8", "Roboflow"],
    skills: ["Python", "Machine Learning", "GitHub"],
    image: "/projects/classify.png",
    link: "https://github.com/MinhajulKhairi/Classify-Deep-Learning",
    linkLabel: "View on GitHub",
  },
  {
    id: "al-bayyan",
    category: "nlp-vision",
    categoryLabel: "Language AI",
    date: "Dec 2024",
    role: "Dataset Curator",
    title: "Al-Bayyan — Does a Fatwa Match Its Sources?",
    short:
      "Checks how closely a fatwa matches the Qur'an and Hadith by comparing the meaning of the texts, not just the words.",
    problem:
      "Checking by hand whether a fatwa is in line with its religious sources takes a lot of time and expert reading.",
    approach:
      "I collected and cleaned 500+ pairs of texts and prepared them so two AI models (IndoBERT and LSTM) could compare their meaning. Pairs scoring 0.80 or higher were treated as a match.",
    result:
      "Delivered a clean, ready-to-use dataset and a working pipeline for comparing how well the two models understand meaning.",
    badges: [
      { text: "500+ pairs", tone: "cobalt" },
      { text: "2 models", tone: "neutral" },
    ],
    metrics: [
      { value: "500+", label: "Text pairs prepared", tone: "neutral" },
      { value: "0.80", label: "Match threshold", tone: "cobalt" },
      { value: "2", label: "AI models compared", tone: "emerald" },
    ],
    tools: ["Python", "IndoBERT", "LSTM"],
    skills: ["Python", "NLP", "Data Cleaning & EDA"],
    image: "/projects/al-bayyan.png",
    link: "https://drive.google.com/file/d/1anwSQBoekUcsxOAB7OPtAQno_aNs1EhT/view?usp=sharing",
    linkLabel: "View document",
  },
  {
    id: "car-rental",
    category: "web-apps",
    categoryLabel: "Web App",
    date: "Jun 2024",
    role: "Full-stack Developer",
    title: "Car Rental Website",
    short:
      "A website where customers can find, book, and pay for a rental car, while admins manage the cars and bookings.",
    problem:
      "Managing rentals by hand leads to double bookings and slow payment checks.",
    approach:
      "I led the front end (ReactJS) and built the back end (Python Flask), connected through an API so car availability updates right away.",
    result:
      "One platform for sign-up, login, booking, payment, and admin management, with separate views for customers and admins.",
    badges: [
      { text: "React + Flask", tone: "cobalt" },
      { text: "2 user roles", tone: "neutral" },
    ],
    metrics: [
      { value: "2", label: "User roles (customer, admin)", tone: "neutral" },
      { value: "Live", label: "Car availability", tone: "cobalt" },
      { value: "5", label: "Main features", tone: "emerald" },
    ],
    tools: ["ReactJS", "Python Flask", "REST API"],
    skills: ["Python", "GitHub"],
    image: "/projects/car-rental.jpeg",
    link: "https://github.com/MinhajulKhairi/Car-Rental",
    linkLabel: "View on GitHub",
  },
  {
    id: "epicbooks",
    category: "web-apps",
    categoryLabel: "Android App",
    date: "May 2024",
    role: "Full-stack Developer",
    title: "EpicBooks — Book Finder App",
    short:
      "An Android app for looking up books and reading details like the author, publisher, and reviews.",
    problem:
      "Readers wanted a quick way to search for books and see their details on their phone.",
    approach:
      "I built the app in Java with Android Studio and connected it to an online book database using Retrofit.",
    result:
      "A working app that shows each book's title, author, publisher, and reviews in a clean list and detail view.",
    badges: [
      { text: "Android", tone: "cobalt" },
      { text: "Java", tone: "neutral" },
    ],
    metrics: [
      { value: "Android", label: "Platform", tone: "neutral" },
      { value: "Java", label: "Language", tone: "cobalt" },
      { value: "Online", label: "Live book data via API", tone: "emerald" },
    ],
    tools: ["Android Studio", "Java", "Retrofit"],
    skills: ["GitHub"],
    image: "/projects/epicbooks.png",
    link: "https://github.com/MinhajulKhairi/EpicBooks-Project",
    linkLabel: "View on GitHub",
  },
  {
    id: "sweetlife",
    category: "web-apps",
    categoryLabel: "Health + AI",
    date: "2024",
    role: "Machine Learning Developer",
    title: "SweetLife — Diabetes Risk Checker",
    short:
      "A website that estimates a person's diabetes risk from basic health information.",
    problem:
      "Early diabetes screening helps people act sooner, but not everyone can easily get checked.",
    approach:
      "I cleaned and analyzed health data, trained a Random Forest model to classify diabetes risk, and connected it to a website.",
    result:
      "Users enter their health details and get an instant risk estimate on the website.",
    note: "Built for learning purposes. It is not a medical diagnosis.",
    badges: [
      { text: "Random Forest", tone: "emerald" },
      { text: "Web", tone: "neutral" },
    ],
    metrics: [
      { value: "Instant", label: "Risk estimate", tone: "emerald" },
      { value: "Web", label: "Easy to use online", tone: "cobalt" },
      { value: "RF", label: "Random Forest model", tone: "neutral" },
    ],
    tools: ["Python", "Scikit-learn", "Random Forest"],
    skills: ["Python", "Machine Learning", "Data Cleaning & EDA", "GitHub"],
    image: "/projects/sweetlife.jpeg",
    link: "https://github.com/MinhajulKhairi/DM-ML24-Projeck",
    linkLabel: "View on GitHub",
  },
];

/* -------------------------------------------------------------------------- */
/* EXPERIENCE — synced with CV                                                */
/* -------------------------------------------------------------------------- */

const EXPERIENCE = [
  {
    role: "Assistant Data Analytics Intern — Card Product Management",
    org: "Bank Rakyat Indonesia (Persero) Tbk",
    place: "Jakarta, Indonesia",
    period: "Sep 2026 — Present",
    current: true,
    bullets: [
      "Matched 6.5M+ co-branded credit card point records (2022–2026) against partner invoices, processing the data month by month in Excel Power Query.",
      "Found customers who were likely eligible for a Welcome Bonus but missing from partner reports, by cross-checking transaction, card, and SFTP data.",
      "Built an interactive HTML KPI dashboard that brings co-branded card metrics into one place and replaces the team's manual weekly report.",
      "Compared co-branded card performance against targets and last year's results to support partnership reviews.",
    ],
    tags: ["Excel Power Query", "Data Reconciliation", "KPI Dashboard", "Credit Card Analytics"],
  },
  {
    role: "AI Evaluation & Annotation (Freelance)",
    org: "T-Maxx International",
    place: "Beijing, China (Remote)",
    period: "May 2026 — Oct 2026",
    bullets: [
      "Created scoring guides (a 0–1 scale plus written criteria) to test how well AI chatbots handle math, follow instructions, and answer open-ended questions.",
      "Reviewed AI-generated images (text-to-image and image-to-image), ranking them with DCG scoring and flagging safety issues, broken shapes, and made-up details.",
    ],
    tags: ["LLM Evaluation", "Rubric Design", "DCG Scoring"],
  },
  {
    role: "IT Support Intern",
    org: "PT. Tiran Indonesia",
    place: "North Konawe, Indonesia",
    period: "Mar 2025 — Apr 2025",
    bullets: [
      "Wrote daily reports on system and network status for management, and worked with other teams to fix hardware and software problems.",
    ],
    tags: ["Reporting", "Troubleshooting"],
    certificate:
      "https://drive.google.com/file/d/1PrwLCB6zeG1Jon9LybuEJ71dUSJ-Gpkc/view?usp=sharing",
  },
];

/* -------------------------------------------------------------------------- */
/* TOOLKIT — synced with CV skills                                            */
/* -------------------------------------------------------------------------- */

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Data & Analysis",
    skills: ["Python", "SQL", "Excel (Power Query)", "Data Reconciliation", "Data Cleaning & EDA"],
  },
  {
    title: "Machine Learning & AI",
    skills: ["Machine Learning", "NLP", "Model Fine-Tuning", "Prompt Engineering", "LLM Evaluation"],
  },
  {
    title: "Visualization",
    skills: ["Power BI", "Streamlit", "HTML Dashboards"],
  },
  {
    title: "Tools",
    skills: ["Google Colab", "GitHub"],
  },
];

/* -------------------------------------------------------------------------- */
/* CREDENTIALS                                                                */
/* -------------------------------------------------------------------------- */

const COURSES = [
  "Deep Learning",
  "Machine Learning",
  "Business Intelligence",
  "Big Data",
  "Information Visualization",
  "Object-Oriented Programming",
  "Entrepreneurship",
];

const EVENTS = [
  {
    label: "Data Series 19.0 · Dibimbing (2026)",
    link: "https://drive.google.com/file/d/1VYBs_5hy1qjM3KyshnAmHCQpFdQ8pGXJ/view?usp=sharing",
  },
  {
    label: "FIND IT! 2024 · UGM (Data Analytics)",
    link: "https://drive.google.com/file/d/1gH0a2-KgGPA4qzdu3T8h3Vi9ndyWokOi/view?usp=sharing",
  },
  {
    label: "Gemastik XVII (ICT Scientific Paper, 2024)",
    link: "https://drive.google.com/file/d/1A3oMbSeDLHDcEm6wewKSv07Q0ZQLFrlp/view?usp=sharing",
  },
  {
    label: "SwitchFest UI/UX · 'Qerja' (2022)",
    link: "https://drive.google.com/file/d/1jqfwzoR91CIZneS40wMBDSaqts5xDZ6-/view?usp=sharing",
  },
];

/* -------------------------------------------------------------------------- */
/* PAGE                                                                       */
/* -------------------------------------------------------------------------- */

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />

      <main id="top" className="flex-1">
        {/* ================= HERO ================= */}
        <section className="relative">
          <div className="blob left-[-80px] top-24 h-72 w-72 bg-[#93C5FD]" />
          <div
            className="blob right-[-60px] top-56 h-64 w-64 bg-[#6EE7B7]"
            style={{ animationDelay: "-5s" }}
          />

          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-16 pt-32 sm:px-6 sm:pb-24 sm:pt-40 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="space-y-6 lg:col-span-7">
              <Reveal>
                <div className="font-code inline-flex items-center gap-2 rounded-full border border-[#BFDBFE]/70 bg-[#EFF6FF] px-3 py-1 text-xs font-medium text-[#1D4ED8]">
                  Data Analyst &amp; Data Scientist · Jakarta
                </div>
              </Reveal>

              <Reveal delay={60}>
                <p className="text-lg font-medium text-[#475569]">
                  Hi, I&apos;m{" "}
                  <span className="font-semibold text-[#0F172A]">
                    Minhajul Yusri Khairi
                  </span>{" "}
                  👋
                </p>
                <h1 className="font-display mt-3 text-4xl font-extrabold leading-[1.06] text-[#0F172A] sm:text-5xl lg:text-[3.4rem]">
                  Helping teams make{" "}
                  <span className="bg-gradient-to-r from-[#1D4ED8] to-[#059669] bg-clip-text text-transparent">
                    better decisions with data.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={120}>
                <p className="max-w-xl text-base leading-relaxed text-[#475569] sm:text-[17px]">
                  Information Systems graduate from Universitas Hasanuddin (GPA
                  3.90/4.00), now a Data Analytics Intern in Card Product
                  Management at Bank Rakyat Indonesia. I work with Excel, Python,
                  and SQL to turn messy data into numbers people can act on.
                </p>
              </Reveal>

              <Reveal delay={180}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white shadow-[0_8px_20px_rgba(29,78,216,0.25)] transition-colors hover:bg-[#1E40AF]"
                  >
                    See my projects <span className="font-code text-xs">↓</span>
                  </a>
                  <CopyEmailButton email={EMAIL} />
                  <div className="flex items-center gap-2 pl-1">
                    <a
                      href={GITHUB}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="rounded-xl border border-[#E5E7EB] bg-white p-2.5 text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A]"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    </a>
                    <a
                      href={LINKEDIN}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="rounded-xl border border-[#E5E7EB] bg-white p-2.5 text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#1D4ED8]"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={200} className="lg:col-span-5">
              <HeroStats
                impact={[
                  {
                    label: "Credit card records reconciled at BRI",
                    sub: "Excel Power Query",
                    value: "6.5M+",
                    tone: "neutral",
                  },
                  {
                    label: "More profit from smarter retention",
                    sub: "Simulated · churn project",
                    value: "+47.5%",
                    tone: "emerald",
                  },
                  {
                    label: "Better at spotting at-risk merchants",
                    sub: "Spending-drop project",
                    value: "4.6×",
                    tone: "cobalt",
                  },
                ]}
                academic={[
                  {
                    label: "GPA, Bachelor of Computer",
                    sub: "Universitas Hasanuddin",
                    value: "3.90",
                    tone: "neutral",
                  },
                  {
                    label: "Thesis model score (F1)",
                    sub: "Indonesian review analysis",
                    value: "75.49%",
                    tone: "cobalt",
                  },
                  {
                    label: "Face detection score",
                    sub: "3,873 photos",
                    value: "0.995",
                    tone: "emerald",
                  },
                ]}
              />
            </Reveal>
          </div>
        </section>

        {/* ================= PROJECTS ================= */}
        <section
          id="projects"
          className="mx-auto max-w-6xl border-t border-[#E5E7EB] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        >
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <SectionLabel>Portfolio</SectionLabel>
                <h2 className="font-display mt-1 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                  Selected work
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#475569]">
                  Click any card to see the
                  problem, what I did, and the result.
                </p>
              </div>
            </div>
          </Reveal>

          <ProjectExplorer projects={PROJECTS} />
        </section>

        {/* ================= EXPERIENCE ================= */}
        <section
          id="experience"
          className="mx-auto max-w-6xl border-t border-[#E5E7EB] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        >
          <Reveal>
            <div className="mb-10">
              <SectionLabel>Career</SectionLabel>
              <h2 className="font-display mt-1 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                Experience
              </h2>
            </div>
          </Reveal>

          <div className="relative space-y-6 border-l border-[#E5E7EB] pl-6 sm:pl-8">
            {EXPERIENCE.map((job, i) => (
              <Reveal key={job.role} delay={i * 80}>
                <div className="card card-hover relative rounded-3xl p-6 sm:p-7">
                  <span
                    className={`absolute -left-[31px] top-8 h-3 w-3 rounded-full ring-4 ring-[#FAFAFA] sm:-left-[39px] ${
                      job.current ? "bg-[#1D4ED8]" : "bg-[#CBD5E1]"
                    }`}
                  />

                  <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-base font-bold text-[#0F172A] sm:text-lg">
                        {job.role}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-md px-2.5 py-0.5 text-xs font-medium ${
                            job.current
                              ? "bg-[#EFF6FF] text-[#1D4ED8]"
                              : "border border-[#E5E7EB] bg-[#FAFAFA] text-[#475569]"
                          }`}
                        >
                          {job.org}
                        </span>
                        <span className="text-xs text-[#94A3B8]">{job.place}</span>
                      </div>
                    </div>
                    <span className="font-code self-start rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-xs text-[#475569]">
                      {job.period}
                    </span>
                  </div>

                  <ul className="space-y-2 text-sm leading-relaxed text-[#475569]">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span
                          className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${
                            job.current ? "bg-[#1D4ED8]" : "bg-[#94A3B8]"
                          }`}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center gap-1.5">
                    {job.tags.map((t) => (
                      <span
                        key={t}
                        className="font-code rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2 py-0.5 text-[11px] text-[#475569]"
                      >
                        {t}
                      </span>
                    ))}
                    {job.certificate && (
                      <a
                        href={job.certificate}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-code rounded-md bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-medium text-[#059669] hover:underline"
                      >
                        View certificate ↗
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ================= TOOLKIT + CREDENTIALS ================= */}
        <section
          id="toolkit"
          className="mx-auto max-w-6xl border-t border-[#E5E7EB] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        >
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Toolkit */}
            <Reveal className="space-y-6 lg:col-span-6">
              <div>
                <SectionLabel>Skills</SectionLabel>
                <h2 className="font-display mt-1 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                  Toolkit
                </h2>
                <SkillHelper />
              </div>
              <SkillMatrix groups={SKILL_GROUPS} projects={PROJECTS} />
            </Reveal>

            {/* Credentials */}
            <Reveal delay={100} className="space-y-6 lg:col-span-6">
              <div id="credentials">
                <SectionLabel>Education &amp; Recognition</SectionLabel>
                <h2 className="font-display mt-1 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                  Credentials
                </h2>
                <p className="font-code mt-1.5 text-xs text-[#475569]">
                  Degree, publication, certification &amp; competitions
                </p>
              </div>

              <div className="card divide-y divide-[#E5E7EB] overflow-hidden rounded-3xl">
                {/* Degree */}
                <div className="space-y-3 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-bold text-[#0F172A]">
                        Bachelor of Computer
                      </h3>
                      <p className="mt-0.5 text-xs text-[#475569]">
                        Universitas Hasanuddin · Aug 2022 — May 2026
                      </p>
                    </div>
                    <span className="font-code shrink-0 rounded-md bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold tabular-nums text-[#059669]">
                      GPA 3.90 / 4.00
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {COURSES.map((c) => (
                      <span
                        key={c}
                        className="rounded-md bg-[#F1F5F9] px-2 py-0.5 text-[11px] text-[#475569]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Publication */}
                <a
                  href="https://journal.ininnawaparaedu.com/healthsense/article/view/149"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 p-5 transition-colors hover:bg-[#FAFAFA]"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#1D4ED8]">
                      Published Paper (First Author) ↗
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                      A review of deep learning for medical image analysis in
                      Indonesia, in <em>HealthSense: Journal of Public Health
                      Perspective</em>
                    </p>
                  </div>
                  <span className="font-code shrink-0 rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-xs text-[#475569]">
                    2024
                  </span>
                </a>

                {/* Certification */}
                <a
                  href="https://www.udemy.com/certificate/UC-b82146d1-a793-4bd3-a59b-5ab5e716a6d0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 p-5 transition-colors hover:bg-[#FAFAFA]"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#1D4ED8]">
                      Certification ↗
                    </h3>
                    <p className="mt-0.5 text-xs text-[#475569]">
                      The Complete Machine Learning Course: From Zero to Expert
                    </p>
                  </div>
                  <span className="font-code shrink-0 rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-xs text-[#475569]">
                    Udemy · 2025
                  </span>
                </a>

                {/* Competitions & events */}
                <div className="space-y-2.5 p-5">
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    Competitions &amp; Events
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {EVENTS.map((e) => (
                      <a
                        key={e.label}
                        href={e.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-code rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-xs text-[#0F172A] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                      >
                        {e.label} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ================= CONTACT / FOOTER ================= */}
      <footer id="contact" className="border-t border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-[#E5E7EB] bg-gradient-to-br from-[#EFF6FF] via-white to-[#ECFDF5] p-6 sm:p-10">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="space-y-2">
                  <SectionLabel>Contact</SectionLabel>
                  <h2 className="font-display text-2xl font-bold text-[#0F172A] sm:text-4xl">
                    Let&apos;s talk about data.
                  </h2>
                  <p className="max-w-md text-sm leading-relaxed text-[#475569]">
                    Open to full-time Data Analyst and Data Scientist roles.
                    The fastest way to reach me is by email.
                  </p>
                  <div className="font-code flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 text-xs text-[#475569] sm:text-sm">
                    <span>Jakarta, Indonesia</span>
                    <span className="text-[#CBD5E1]">·</span>
                    <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-[#1D4ED8]">
                      LinkedIn ↗
                    </a>
                    <span className="text-[#CBD5E1]">·</span>
                    <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="hover:text-[#1D4ED8]">
                      GitHub ↗
                    </a>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <a
                    href={GMAIL_COMPOSE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-4 py-3 text-sm font-medium text-[#0F172A] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-md"
                  >
                    <GmailIcon className="h-5 w-6" />
                    <span className="font-code">{EMAIL}</span>
                    <span className="text-[#94A3B8]">↗</span>
                  </a>
                  <a
                    href={CV_PDF}
                    download
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#0F172A] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    Download CV
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="font-code mt-8 flex flex-col items-center justify-between gap-2 text-xs text-[#94A3B8] sm:flex-row">
            <span>© {new Date().getFullYear()} Minhajul Yusri Khairi</span>
            <span>Built with Next.js</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-code text-xs font-medium uppercase tracking-wider text-[#1D4ED8]">
      {children}
    </span>
  );
}
