"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export type Tone = "neutral" | "cobalt" | "emerald";

export type Metric = {
  value: string;
  label: string;
  /** Plain-language explanation so the number is not just a promo figure. */
  detail?: string;
  tone: Tone;
};

export type LineChart = {
  kind: "line";
  title: string;
  caption: string;
  xLabel: string;
  yLabel: string;
  /** Formats a y value, e.g. 129.9 -> "€129.9K" */
  yPrefix?: string;
  ySuffix?: string;
  series: { key: "a" | "b"; name: string; color: string }[];
  points: { x: number; a: number; b: number }[];
  markers: { x: number; label: string }[];
};

export type BarChart = {
  kind: "bars";
  title: string;
  caption: string;
  bars: { label: string; value: number; display: string; highlight?: boolean }[];
};

export type TableChart = {
  kind: "table";
  title: string;
  caption: string;
  columns: string[];
  rows: { cells: string[]; highlight?: boolean }[];
};

export type Chart = LineChart | BarChart | TableChart;

export type ProjectGroup = "business" | "ml" | "additional";

export type Project = {
  id: string;
  group: ProjectGroup;
  categoryLabel: string;
  date: string;
  role: string;
  title: string;
  short: string;
  /** e.g. "Simulated" or "Synthetic data" — shown on card and drawer */
  dataLabel?: string;
  badges: { text: string; tone: Tone; title?: string }[];

  /** Business Overview: Problem → Approach → Findings → Results → Impact */
  overview: {
    problem: string;
    approach: string[];
    /** Max 3 key insights */
    findings?: string[];
    findingCharts?: Chart[];
    /** Success metrics with baseline/context in `detail` */
    results: Metric[];
    resultCharts?: Chart[];
    impact?: string[];
  };

  /** Technical Deep Dive (main projects) or short technical notes (additional) */
  technical: {
    dataset: string;
    target?: string;
    features?: string[];
    modelSelection?: string[];
    validation?: string[];
    errorHandling?: string[];
    assumptions?: string[];
    limitations?: string[];
  };

  tools: string[];
  skills: string[];
  image: string;
  link: string;
  linkLabel: string;
};

export type SkillGroup = { title: string; skills: string[] };

/* -------------------------------------------------------------------------- */
/* SHARED SKILL FILTER STATE (Projects grid <-> Toolkit section)              */
/* -------------------------------------------------------------------------- */

let activeSkillState: string | null = null;
const listeners = new Set<() => void>();

function setActiveSkill(skill: string | null) {
  activeSkillState = skill;
  listeners.forEach((listener) => listener());
}

function useActiveSkill() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => activeSkillState,
    () => null
  );
}

/* -------------------------------------------------------------------------- */
/* SMALL HELPERS                                                              */
/* -------------------------------------------------------------------------- */

const toneText: Record<Tone, string> = {
  neutral: "text-[#0F172A]",
  cobalt: "text-[#1D4ED8]",
  emerald: "text-[#059669]",
};

function Badge({ text, tone, title }: { text: string; tone: Tone; title?: string }) {
  const styles: Record<Tone, string> = {
    emerald: "bg-[#ECFDF5] text-[#059669]",
    cobalt: "bg-[#EFF6FF] text-[#1D4ED8]",
    neutral: "border border-[#E5E7EB] bg-[#FAFAFA] text-[#475569]",
  };
  return (
    <span
      title={title}
      className={`font-code rounded-md px-2 py-0.5 text-[11px] font-medium tabular-nums ${styles[tone]}`}
    >
      {text}
    </span>
  );
}

function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export function GmailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="52 42 88 66" aria-hidden="true">
      <path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" />
      <path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" />
      <path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" />
      <path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" />
      <path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* HERO STATS (tab toggle)                                                    */
/* -------------------------------------------------------------------------- */

type HeroStat = { label: string; sub: string; value: string; tone: Tone };

export function HeroStats({
  impact,
  academic,
}: {
  impact: HeroStat[];
  academic: HeroStat[];
}) {
  const [tab, setTab] = useState<"impact" | "academic">("impact");
  const rows = tab === "impact" ? impact : academic;

  const rowStyle: Record<Tone, string> = {
    neutral: "bg-[#FAFAFA] border-[#E5E7EB]",
    emerald: "bg-[#ECFDF5]/70 border-[#A7F3D0]/70",
    cobalt: "bg-[#EFF6FF]/70 border-[#BFDBFE]/70",
  };

  return (
    <div className="card rounded-3xl p-5 sm:p-6">
      <div
        role="tablist"
        className="mb-5 flex w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-1"
      >
        {(
          [
            ["impact", "Work Impact"],
            ["academic", "Academic & AI"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              tab === key
                ? "border border-[#E5E7EB] bg-white text-[#0F172A] shadow-sm"
                : "border border-transparent text-[#475569] hover:text-[#0F172A]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className={`flex items-center justify-between gap-4 rounded-2xl border p-4 ${rowStyle[row.tone]}`}
          >
            <div>
              <p className="text-sm font-medium text-[#0F172A]">{row.label}</p>
              <p className="font-code mt-0.5 text-[11px] text-[#64748B]">{row.sub}</p>
            </div>
            <span
              className={`font-code shrink-0 text-xl font-semibold tabular-nums sm:text-2xl ${toneText[row.tone]}`}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* COPY EMAIL BUTTON + TOAST                                                  */
/* -------------------------------------------------------------------------- */

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const el = document.createElement("textarea");
      el.value = email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        title={`Copy ${email}`}
        className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1]"
      >
        <svg
          className="h-4 w-4 text-[#475569]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
        {copied ? "Copied!" : "Copy email"}
      </button>

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-5 right-5 z-50 transition-all duration-300 ${
          copied ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
        }`}
      >
        <div className="font-code flex items-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs text-white shadow-lg">
          <span className="h-2 w-2 rounded-full bg-[#059669]" />
          Copied! {email}
        </div>
      </div>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* PROJECT EXPLORER (filters + grouped cards + drawer)                        */
/* -------------------------------------------------------------------------- */

const GROUPS: { key: ProjectGroup; letter: string; title: string; blurb: string }[] = [
  {
    key: "business",
    letter: "A",
    title: "Business & Banking Analytics",
    blurb: "Customer value, KPI decomposition, and decisions a business can act on.",
  },
  {
    key: "ml",
    letter: "B",
    title: "Machine Learning & AI",
    blurb: "Language models, computer vision, and how well the models really perform.",
  },
  {
    key: "additional",
    letter: "C",
    title: "Additional Technical Projects",
    blurb: "Supporting work in web, mobile, and applied machine learning.",
  },
];

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [group, setGroup] = useState<ProjectGroup | "all">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const activeSkill = useActiveSkill();

  const visible = projects.filter(
    (p) =>
      (group === "all" || p.group === group) &&
      (!activeSkill || p.skills.includes(activeSkill))
  );

  const countFor = (key: ProjectGroup | "all") =>
    key === "all" ? projects.length : projects.filter((p) => p.group === key).length;

  const resetAll = () => {
    setGroup("all");
    setActiveSkill(null);
  };

  const open = (id: string) => setOpenIndex(projects.findIndex((p) => p.id === id));
  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpenIndex((i) =>
        i === null ? i : (i + delta + projects.length) % projects.length
      ),
    [projects.length]
  );

  const pills: { key: ProjectGroup | "all"; label: string }[] = [
    { key: "all", label: "All" },
    { key: "business", label: "Business & Banking" },
    { key: "ml", label: "ML & AI" },
    { key: "additional", label: "Additional" },
  ];

  return (
    <>
      {/* Filter pills */}
      <div className="flex flex-wrap items-center gap-2">
        {pills.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setGroup(key);
              setActiveSkill(null);
            }}
            className={`font-code rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              group === key && !activeSkill
                ? "bg-[#0F172A] text-white"
                : "border border-[#E5E7EB] bg-white text-[#475569] hover:text-[#0F172A]"
            }`}
          >
            {label} ({countFor(key)})
          </button>
        ))}

        {activeSkill && (
          <button
            type="button"
            onClick={resetAll}
            className="font-code inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-medium text-[#1D4ED8] transition-colors hover:bg-[#DBEAFE]"
          >
            Skill: {activeSkill} ({visible.length}) <span>✕ Reset</span>
          </button>
        )}
      </div>

      {visible.length === 0 && (
        <div className="card mt-10 space-y-3 rounded-3xl p-10 text-center">
          <p className="text-sm font-medium text-[#0F172A]">No projects match this filter.</p>
          <button
            type="button"
            onClick={resetAll}
            className="font-code rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs text-white"
          >
            Reset filter
          </button>
        </div>
      )}

      {/* Grouped sections */}
      <div className="mt-10 space-y-14">
        {GROUPS.map((g) => {
          const items = visible.filter((p) => p.group === g.key);
          if (items.length === 0) return null;
          const compact = g.key === "additional";

          return (
            <div key={g.key}>
              <div className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F172A] text-xs font-bold text-white">
                  {g.letter}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0F172A] sm:text-xl">
                  {g.title}
                </h3>
                <p className="w-full text-sm text-[#64748B] sm:w-auto">{g.blurb}</p>
              </div>

              {compact ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {items.map((p) => (
                    <CompactCard key={p.id} project={p} onOpen={() => open(p.id)} />
                  ))}
                </div>
              ) : (
                <div
                  className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${
                    g.key === "business" ? "" : "lg:grid-cols-3"
                  }`}
                >
                  {items.map((p) => (
                    <ProjectCard key={p.id} project={p} onOpen={() => open(p.id)} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {openIndex !== null && (
        <ProjectDrawer project={projects[openIndex]} onClose={close} onStep={step} />
      )}
    </>
  );
}

function cardKeys(onOpen: () => void) {
  return {
    role: "button" as const,
    tabIndex: 0,
    onClick: onOpen,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onOpen();
      }
    },
  };
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article
      {...cardKeys(onOpen)}
      className="card card-hover group flex cursor-pointer flex-col overflow-hidden rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-[#E5E7EB] bg-[#F1F5F9]">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-center transition duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="font-code absolute left-3 top-3 rounded-full border border-white/60 bg-white/85 px-2.5 py-1 text-[11px] font-medium text-[#1D4ED8] backdrop-blur">
          {project.categoryLabel}
        </span>
        {project.dataLabel && (
          <span className="font-code absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-[#FDE68A] bg-[#FFFBEB]/95 px-2.5 py-1 text-[11px] font-medium text-[#B45309] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
            {project.dataLabel}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="font-code text-[11px] text-[#94A3B8]">
          {project.role} · {project.date}
        </div>
        <h4 className="font-display mt-2 text-lg font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-[#1D4ED8]">
          {project.title}
        </h4>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#475569]">
          {project.short}
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[#E5E7EB] bg-[#FAFAFA]/60 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {project.badges.map((b) => (
            <Badge key={b.text} text={b.text} tone={b.tone} title={b.title} />
          ))}
        </div>
        <span className="font-code shrink-0 text-xs font-medium text-[#0F172A] transition-all group-hover:translate-x-0.5 group-hover:text-[#1D4ED8]">
          Case study →
        </span>
      </div>
    </article>
  );
}

function CompactCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article
      {...cardKeys(onOpen)}
      className="card card-hover group flex cursor-pointer items-center gap-4 rounded-2xl p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
    >
      <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F1F5F9]">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="96px"
          className="object-cover object-center"
        />
      </div>
      <div className="min-w-0">
        <div className="font-code text-[11px] text-[#94A3B8]">
          {project.categoryLabel} · {project.date}
        </div>
        <h4 className="mt-0.5 truncate text-sm font-bold text-[#0F172A] group-hover:text-[#1D4ED8]">
          {project.title}
        </h4>
        <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#64748B]">
          {project.short}
        </p>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* PROJECT DETAIL DRAWER — Business Overview / Technical Deep Dive            */
/* -------------------------------------------------------------------------- */

type Section = { title: string; body: React.ReactNode };

function ProjectDrawer({
  project,
  onClose,
  onStep,
}: {
  project: Project;
  onClose: () => void;
  onStep: (delta: number) => void;
}) {
  const [tab, setTab] = useState<"overview" | "deep">("overview");
  const bodyRef = useRef<HTMLDivElement>(null);
  const isMain = project.group !== "additional";

  useEffect(() => {
    setTab("overview");
    bodyRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onStep]);

  const ov = project.overview;
  const tech = project.technical;
  const isGitHub = project.link.includes("github.com");

  /* ---------- Business overview sections ---------- */
  const overview: Section[] = [
    {
      title: "The business problem",
      body: <p className="text-sm leading-relaxed text-[#475569]">{ov.problem}</p>,
    },
    { title: isMain ? "The analytical approach" : "What I built", body: <StepList items={ov.approach} /> },
  ];

  if (ov.findings?.length || ov.findingCharts?.length) {
    overview.push({
      title: "Key findings",
      body: (
        <div className="space-y-4">
          {ov.findings && <NumberedInsights items={ov.findings} />}
          {ov.findingCharts?.map((c) => <ChartBlock key={c.title} chart={c} />)}
        </div>
      ),
    });
  }

  overview.push({
    title: "The results",
    body: (
      <div className="space-y-4">
        <MetricGrid metrics={ov.results} />
        {ov.resultCharts?.map((c) => <ChartBlock key={c.title} chart={c} />)}
      </div>
    ),
  });

  if (ov.impact?.length) {
    overview.push({
      title: "Business impact",
      body: <BulletList items={ov.impact} />,
    });
  }

  /* ---------- Technical deep dive rows ---------- */
  const techRows = (
    <div className="space-y-5">
      <TechRow label="Data source">
        <p className="text-sm leading-relaxed text-[#475569]">{tech.dataset}</p>
      </TechRow>
      {tech.target && (
        <TechRow label="Target">
          <p className="text-sm leading-relaxed text-[#475569]">{tech.target}</p>
        </TechRow>
      )}
      {tech.features && (
        <TechRow label="Features & preprocessing">
          <BulletList items={tech.features} />
        </TechRow>
      )}
      {tech.modelSelection && (
        <TechRow label="Model selection">
          <BulletList items={tech.modelSelection} />
        </TechRow>
      )}
      {tech.validation && (
        <TechRow label="Validation & evaluation vs baseline">
          <BulletList items={tech.validation} />
        </TechRow>
      )}
      {tech.errorHandling && (
        <TechRow label="Handling wrong predictions">
          <BulletList items={tech.errorHandling} />
        </TechRow>
      )}
      {tech.assumptions && (
        <TechRow label="Simulation assumptions">
          <BulletList items={tech.assumptions} />
        </TechRow>
      )}
      {tech.limitations && (
        <TechRow label="Limitations">
          <BulletList items={tech.limitations} muted />
        </TechRow>
      )}
      <TechRow label="Tools">
        <div className="flex flex-wrap gap-1.5">
          {project.tools.map((t) => (
            <span
              key={t}
              className="font-code rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs text-[#0F172A]"
            >
              {t}
            </span>
          ))}
        </div>
      </TechRow>
      <TechRow label="Repository">
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-[#1D4ED8] hover:underline"
        >
          {project.linkLabel} ↗
        </a>
      </TechRow>
    </div>
  );

  const deepDive: Section = {
    title: isMain ? "Technical details & limitations" : "Technical notes",
    body: techRows,
  };

  // Additional projects: one short page, no tabs.
  const sections: Section[] = isMain
    ? tab === "overview"
      ? overview
      : [deepDive]
    : [...overview, deepDive];
  const offset = isMain && tab === "deep" ? overview.length : 0;

  return (
    <div className="fixed inset-0 z-50">
      <div onClick={onClose} className="fixed inset-0 bg-[#0F172A]/30 backdrop-blur-[4px]" />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className={`drawer-in fixed inset-y-0 right-0 z-10 flex w-full flex-col overflow-hidden border-l border-[#E5E7EB] bg-white shadow-2xl ${
          isMain ? "max-w-3xl" : "max-w-2xl"
        }`}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#FAFAFA] px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onStep(-1)}
              className="font-code rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1]"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => onStep(1)}
              className="font-code rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1]"
            >
              Next →
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="font-code rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]"
          >
            Close ✕
          </button>
        </div>

        <div ref={bodyRef} key={project.id} className="flex-1 space-y-8 overflow-y-auto p-6 sm:p-8">
          {/* Header */}
          <div className="space-y-3">
            <div className="font-code flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-[#EFF6FF] px-2.5 py-0.5 font-medium text-[#1D4ED8]">
                {project.categoryLabel}
              </span>
              {project.dataLabel && <DataLabel text={project.dataLabel} />}
              <span className="text-[#475569]">{project.role}</span>
              <span className="text-[#94A3B8]">·</span>
              <span className="text-[#475569]">{project.date}</span>
            </div>
            <h3 id="drawer-title" className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              {project.title}
            </h3>
            <p className="text-base leading-relaxed text-[#475569]">{project.short}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
              >
                {isGitHub ? (
                  <GitHubIcon />
                ) : (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 3h7v7M21 3l-9 9M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" />
                  </svg>
                )}
                {project.linkLabel}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* Image */}
          <div
            className={`relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F1F5F9] ${
              isMain ? "aspect-[16/9]" : "aspect-[16/7]"
            }`}
          >
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(min-width: 768px) 720px, 100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Tabs (main projects only) */}
          {isMain && (
            <div
              role="tablist"
              className="sticky top-[-24px] z-10 -mx-1 flex rounded-xl border border-[#E5E7EB] bg-[#FAFAFA]/95 p-1 backdrop-blur sm:top-[-32px]"
            >
              {(
                [
                  ["overview", "Business Overview", "For analysts & managers"],
                  ["deep", "Technical Deep Dive", "For data scientists"],
                ] as const
              ).map(([key, label, sub]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={tab === key}
                  onClick={() => setTab(key)}
                  className={`flex-1 rounded-lg px-3 py-2 text-left transition-all ${
                    tab === key
                      ? "border border-[#E5E7EB] bg-white shadow-sm"
                      : "border border-transparent hover:bg-white/60"
                  }`}
                >
                  <span className={`block text-sm font-semibold ${tab === key ? "text-[#0F172A]" : "text-[#475569]"}`}>
                    {label}
                  </span>
                  <span className="block text-[11px] text-[#94A3B8]">{sub}</span>
                </button>
              ))}
            </div>
          )}

          {/* Numbered sections */}
          <div className="space-y-9">
            {sections.map((s, i) => (
              <section key={s.title} className="grid gap-3 sm:grid-cols-[132px_1fr] sm:gap-6">
                <div>
                  <div className="font-display text-2xl font-extrabold text-[#CBD5E1]">
                    {String(i + 1 + offset).padStart(2, "0")}
                  </div>
                  <h4 className="font-code mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                    {s.title}
                  </h4>
                </div>
                <div className="min-w-0">{s.body}</div>
              </section>
            ))}
          </div>

          {isMain && tab === "overview" && (
            <button
              type="button"
              onClick={() => {
                setTab("deep");
                bodyRef.current?.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex w-full items-center justify-between rounded-2xl border border-dashed border-[#CBD5E1] px-5 py-4 text-left transition-colors hover:border-[#1D4ED8] hover:bg-[#EFF6FF]/50"
            >
              <span>
                <span className="block text-sm font-semibold text-[#0F172A]">
                  Technical Deep Dive
                </span>
                <span className="block text-xs text-[#64748B]">
                  Target, features, model choice, validation vs baseline, and limitations
                </span>
              </span>
              <span className="font-code text-sm text-[#1D4ED8]">→</span>
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}

function MetricGrid({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {metrics.map((m) => (
        <div key={m.label} className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-4">
          <div className={`font-code text-xl font-semibold tabular-nums ${toneText[m.tone]}`}>
            {m.value}
          </div>
          <div className="mt-1 text-xs font-medium leading-snug text-[#0F172A]">{m.label}</div>
          {m.detail && (
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#64748B]">{m.detail}</p>
          )}
        </div>
      ))}
    </div>
  );
}

function NumberedInsights({ items }: { items: string[] }) {
  return (
    <div className="space-y-2.5">
      {items.map((item, i) => (
        <div
          key={item}
          className="flex gap-3 rounded-xl border border-[#E5E7EB] bg-white p-3.5 text-sm leading-relaxed text-[#0F172A]"
        >
          <span className="font-code mt-0.5 shrink-0 text-[11px] font-semibold text-[#059669]">
            INSIGHT {i + 1}
          </span>
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}
function DataLabel({ text }: { text: string }) {
  return (
    <span
      title="Results come from a simulation or a synthetic dataset, not from a live business."
      className="inline-flex items-center gap-1 rounded-md border border-[#FDE68A] bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-medium text-[#B45309]"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
      {text}
    </span>
  );
}

function StepList({ items }: { items: string[] }) {
  return (
    <ol className="space-y-2.5">
      {items.map((item, i) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#475569]">
          <span className="font-code mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[10px] font-semibold text-[#1D4ED8]">
            {i + 1}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

function BulletList({
  items,
  strong = false,
  muted = false,
}: {
  items: string[];
  strong?: boolean;
  muted?: boolean;
}) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
          <span
            className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${
              muted ? "bg-[#CBD5E1]" : strong ? "bg-[#059669]" : "bg-[#1D4ED8]"
            }`}
          />
          <span
            className={
              strong ? "text-[#0F172A]" : muted ? "text-[#64748B]" : "text-[#475569]"
            }
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function TechRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <div className="font-code text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
        {label}
      </div>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* CHARTS                                                                     */
/* -------------------------------------------------------------------------- */

function ChartBlock({ chart }: { chart: Chart }) {
  return (
    <div className="space-y-4 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E7EB] pb-3">
        <h5 className="text-sm font-bold text-[#0F172A]">{chart.title}</h5>
        <span className="text-[11px] text-[#64748B]">{chart.caption}</span>
      </div>
      {chart.kind === "line" && <LineChartView chart={chart} />}
      {chart.kind === "bars" && <BarChartView chart={chart} />}
      {chart.kind === "table" && <TableView chart={chart} />}
    </div>
  );
}

function BarChartView({ chart }: { chart: BarChart }) {
  const max = Math.max(...chart.bars.map((b) => Math.abs(b.value)));
  const hasNegative = chart.bars.some((b) => b.value < 0);

  return (
    <div className="space-y-3">
      {chart.bars.map((bar) => {
        const pct = (Math.abs(bar.value) / max) * (hasNegative ? 50 : 100);
        const negative = bar.value < 0;
        const color = bar.highlight
          ? negative
            ? "bg-[#1D4ED8]"
            : "bg-[#059669]"
          : "bg-[#CBD5E1]";

        return (
          <div
            key={bar.label}
            className="grid grid-cols-[96px_1fr_64px] items-center gap-3 sm:grid-cols-[140px_1fr_76px]"
          >
            <span className="text-xs text-[#475569]">{bar.label}</span>
            <div className="relative h-3 rounded-full bg-[#E5E7EB]/70">
              {hasNegative && (
                <span className="absolute left-1/2 top-[-4px] h-5 w-px bg-[#94A3B8]" />
              )}
              <div
                className={`absolute top-0 h-3 rounded-full ${color}`}
                style={
                  hasNegative
                    ? negative
                      ? { right: "50%", width: `${pct}%` }
                      : { left: "50%", width: `${pct}%` }
                    : { left: 0, width: `${pct}%` }
                }
              />
            </div>
            <span
              className={`font-code text-right text-xs font-semibold ${
                bar.highlight ? "text-[#0F172A]" : "text-[#64748B]"
              }`}
            >
              {bar.display}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function TableView({ chart }: { chart: TableChart }) {
  return (
    <div className="-mx-1 overflow-x-auto">
      <table className="w-full min-w-[460px] text-left text-xs">
        <thead>
          <tr className="text-[#94A3B8]">
            {chart.columns.map((c, i) => (
              <th
                key={c}
                className={`px-2 pb-2 font-medium ${i === 0 ? "" : "text-right"}`}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {chart.rows.map((row) => (
            <tr
              key={row.cells[0]}
              className={`border-t border-[#E5E7EB] ${
                row.highlight ? "font-semibold text-[#0F172A]" : "text-[#475569]"
              }`}
            >
              {row.cells.map((cell, i) => (
                <td
                  key={i}
                  className={`font-code px-2 py-2 ${i === 0 ? "" : "text-right"} ${
                    row.highlight && i === row.cells.length - 1 ? "text-[#059669]" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LineChartView({ chart }: { chart: LineChart }) {
  const W = 640;
  const H = 300;
  const pad = { l: 52, r: 16, t: 16, b: 40 };
  const svgRef = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  const xs = chart.points.map((p) => p.x);
  const ys = chart.points.flatMap((p) => [p.a, p.b]);
  const xMax = Math.max(...xs);
  const yMax = Math.ceil(Math.max(...ys) / 50) * 50;
  const yMin = Math.min(0, Math.floor(Math.min(...ys) / 50) * 50);

  const sx = (x: number) => pad.l + (x / xMax) * (W - pad.l - pad.r);
  const sy = (y: number) => pad.t + (1 - (y - yMin) / (yMax - yMin)) * (H - pad.t - pad.b);
  const fmt = (v: number) => `${chart.yPrefix ?? ""}${v.toFixed(1)}${chart.ySuffix ?? ""}`;

  const path = (key: "a" | "b") =>
    chart.points.map((p, i) => `${i ? "L" : "M"}${sx(p.x).toFixed(1)},${sy(p[key]).toFixed(1)}`).join(" ");

  const yTicks: number[] = [];
  for (let v = yMin; v <= yMax; v += 50) yTicks.push(v);
  const xTicks = [0, 500, 1000, 1500, 2000].filter((v) => v <= xMax);

  const onMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const value = ((x - pad.l) / (W - pad.l - pad.r)) * xMax;
    let best = 0;
    chart.points.forEach((p, i) => {
      if (Math.abs(p.x - value) < Math.abs(chart.points[best].x - value)) best = i;
    });
    setHover(best);
  };

  const hp = hover !== null ? chart.points[hover] : null;

  return (
    <div className="space-y-3">
      {/* Legend */}
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-[#475569]">
        {chart.series.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 rounded" style={{ background: s.color }} />
            {s.name}
          </span>
        ))}
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-px border-l border-dashed border-[#94A3B8]" />
          Decision points
        </span>
      </div>

      <div className="relative">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full"
          onMouseMove={onMove}
          onMouseLeave={() => setHover(null)}
          role="img"
          aria-label={chart.title}
        >
          {/* grid + y axis */}
          {yTicks.map((v) => (
            <g key={v}>
              <line x1={pad.l} x2={W - pad.r} y1={sy(v)} y2={sy(v)} stroke={v === 0 ? "#94A3B8" : "#E5E7EB"} />
              <text x={pad.l - 8} y={sy(v) + 4} textAnchor="end" fontSize="11" fill="#94A3B8">
                {chart.yPrefix}
                {v}
                {chart.ySuffix}
              </text>
            </g>
          ))}
          {xTicks.map((v) => (
            <text key={v} x={sx(v)} y={H - pad.b + 18} textAnchor="middle" fontSize="11" fill="#94A3B8">
              {v.toLocaleString("en-US")}
            </text>
          ))}
          <text x={(pad.l + W - pad.r) / 2} y={H - 4} textAnchor="middle" fontSize="11" fill="#64748B">
            {chart.xLabel}
          </text>

          {/* markers */}
          {chart.markers.map((m, i) => (
            <g key={m.x}>
              <line
                x1={sx(m.x)}
                x2={sx(m.x)}
                y1={pad.t}
                y2={H - pad.b}
                stroke="#94A3B8"
                strokeDasharray="4 4"
              />
              <text
                x={sx(m.x) + 5}
                y={H - pad.b - 8 - (chart.markers.length - 1 - i) * 15}
                fontSize="10.5"
                fill="#475569"
                stroke="#FAFAFA"
                strokeWidth="3"
                paintOrder="stroke"
              >
                {m.label}
              </text>
            </g>
          ))}

          {/* series */}
          {chart.series.map((s) => (
            <path
              key={s.key}
              d={path(s.key)}
              fill="none"
              stroke={s.color}
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}

          {/* hover */}
          {hp && (
            <g>
              <line x1={sx(hp.x)} x2={sx(hp.x)} y1={pad.t} y2={H - pad.b} stroke="#0F172A" strokeOpacity="0.2" />
              {chart.series.map((s) => (
                <circle key={s.key} cx={sx(hp.x)} cy={sy(hp[s.key])} r="4" fill={s.color} stroke="#fff" strokeWidth="1.5" />
              ))}
            </g>
          )}
        </svg>

        {hp && (
          <div
            className="pointer-events-none absolute top-2 rounded-lg border border-[#E5E7EB] bg-white/95 px-3 py-2 text-[11px] shadow-md"
            style={{
              left: `${(sx(hp.x) / W) * 100}%`,
              transform: sx(hp.x) > W * 0.6 ? "translateX(calc(-100% - 10px))" : "translateX(10px)",
            }}
          >
            <div className="font-medium text-[#0F172A]">
              {hp.x.toLocaleString("en-US")} customers contacted
            </div>
            {chart.series.map((s) => (
              <div key={s.key} className="font-code flex items-center gap-1.5 text-[#475569]">
                <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                {s.name}: <span className="font-semibold text-[#0F172A]">{fmt(hp[s.key])}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-[11px] text-[#94A3B8]">{chart.yLabel}. Hover over the chart to read values.</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SKILL MATRIX (filters projects above)                                      */
/* -------------------------------------------------------------------------- */

export function SkillMatrix({
  groups,
  projects,
}: {
  groups: SkillGroup[];
  projects: Project[];
}) {
  const activeSkill = useActiveSkill();

  const pick = (skill: string, count: number) => {
    if (count === 0) {
      const caseStudy = document.getElementById("internship");
      if (caseStudy instanceof HTMLDetailsElement) caseStudy.open = true;
      caseStudy?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (activeSkill === skill) {
      setActiveSkill(null);
      return;
    }
    setActiveSkill(skill);
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="card space-y-5 rounded-3xl p-6">
      {groups.map((group, gi) => (
        <div
          key={group.title}
          className={`space-y-2.5 ${gi > 0 ? "border-t border-[#E5E7EB] pt-4" : ""}`}
        >
          <span className="font-code block text-xs uppercase tracking-wider text-[#94A3B8]">
            {group.title}
          </span>
          <div className="flex flex-wrap gap-2">
            {group.skills.map((skill) => {
              const count = projects.filter((p) => p.skills.includes(skill)).length;
              const selected = activeSkill === skill;
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => pick(skill, count)}
                  title={
                    count === 0
                      ? "Used in my BRI internship. Click to see how I worked"
                      : `Used in ${count} project${count === 1 ? "" : "s"}. Click to filter`
                  }
                  className={`font-code inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    selected
                      ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                      : "border-[#E5E7EB] bg-[#FAFAFA] text-[#0F172A] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                  }`}
                >
                  {skill}
                  <span className="text-[10px] opacity-70">
                    {count === 0 ? "(work)" : `(${count})`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkillHelper() {
  const activeSkill = useActiveSkill();
  return (
    <p
      className={`font-code mt-1.5 text-xs ${
        activeSkill ? "font-medium text-[#1D4ED8]" : "text-[#475569]"
      }`}
    >
      {activeSkill
        ? `Showing projects that use ${activeSkill}, see above`
        : "Click a skill to see the projects that use it"}
    </p>
  );
}
