"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export type Tone = "neutral" | "cobalt" | "emerald";

export type Project = {
  id: string;
  category: "banking" | "nlp-vision" | "web-apps";
  categoryLabel: string;
  date: string;
  role: string;
  title: string;
  short: string;
  problem: string;
  approach: string;
  result: string;
  note?: string;
  badges: { text: string; tone: Tone }[];
  metrics: { value: string; label: string; tone: Tone }[];
  /** Optional simple bar comparison shown inside the detail drawer. */
  chart?: {
    title: string;
    caption: string;
    bars: { label: string; value: number; display: string; highlight?: boolean }[];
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

function Badge({ text, tone }: { text: string; tone: Tone }) {
  const styles: Record<Tone, string> = {
    emerald: "bg-[#ECFDF5] text-[#059669]",
    cobalt: "bg-[#EFF6FF] text-[#1D4ED8]",
    neutral: "border border-[#E5E7EB] bg-[#FAFAFA] text-[#475569]",
  };
  return (
    <span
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
/* PROJECT EXPLORER (filters + cards + drawer)                                */
/* -------------------------------------------------------------------------- */

const CATEGORIES = [
  ["all", "All"],
  ["banking", "Banking & Risk"],
  ["nlp-vision", "AI: Language & Vision"],
  ["web-apps", "Web & Apps"],
] as const;

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<string>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const activeSkill = useActiveSkill();

  const filtered = projects.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (!activeSkill || p.skills.includes(activeSkill))
  );

  const countFor = (key: string) =>
    key === "all" ? projects.length : projects.filter((p) => p.category === key).length;

  const resetAll = () => {
    setCategory("all");
    setActiveSkill(null);
  };

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpenIndex((i) =>
        i === null ? i : (i + delta + projects.length) % projects.length
      ),
    [projects.length]
  );

  return (
    <>
      {/* Filter pills */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setCategory(key);
              setActiveSkill(null);
            }}
            className={`font-code rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              category === key && !activeSkill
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
            Skill: {activeSkill} ({filtered.length}) <span>✕ Reset</span>
          </button>
        )}
      </div>

      {/* Card grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 && (
          <div className="card col-span-full space-y-3 rounded-3xl p-10 text-center">
            <p className="text-sm font-medium text-[#0F172A]">
              No projects match this filter.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="font-code rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs text-white"
            >
              Reset filter
            </button>
          </div>
        )}

        {filtered.map((project) => {
          const index = projects.findIndex((p) => p.id === project.id);
          return (
            <article
              key={project.id}
              role="button"
              tabIndex={0}
              onClick={() => setOpenIndex(index)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setOpenIndex(index);
                }
              }}
              className="card card-hover group flex cursor-pointer flex-col overflow-hidden rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              {/* Image */}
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
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-5">
                <div className="font-code text-[11px] text-[#94A3B8]">
                  {project.role} · {project.date}
                </div>
                <h3 className="font-display mt-2 text-lg font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-[#1D4ED8]">
                  {project.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#475569]">
                  {project.short}
                </p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between gap-2 border-t border-[#E5E7EB] bg-[#FAFAFA]/60 px-5 py-3.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {project.badges.map((b) => (
                    <Badge key={b.text} text={b.text} tone={b.tone} />
                  ))}
                </div>
                <span className="font-code shrink-0 text-xs font-medium text-[#0F172A] transition-all group-hover:translate-x-0.5 group-hover:text-[#1D4ED8]">
                  Details →
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {openIndex !== null && (
        <ProjectDrawer
          project={projects[openIndex]}
          onClose={close}
          onStep={step}
        />
      )}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* PROJECT DETAIL DRAWER                                                      */
/* -------------------------------------------------------------------------- */

function ProjectDrawer({
  project,
  onClose,
  onStep,
}: {
  project: Project;
  onClose: () => void;
  onStep: (delta: number) => void;
}) {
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

  const isGitHub = project.link.includes("github.com");

  return (
    <div className="fixed inset-0 z-50">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#0F172A]/30 backdrop-blur-[4px]"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="drawer-in fixed inset-y-0 right-0 z-10 flex w-full max-w-2xl flex-col overflow-hidden border-l border-[#E5E7EB] bg-white shadow-2xl"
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

        {/* Body */}
        <div key={project.id} className="flex-1 space-y-7 overflow-y-auto p-6 sm:p-8">
          {/* Header */}
          <div className="space-y-3">
            <div className="font-code flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-[#EFF6FF] px-2.5 py-0.5 font-medium text-[#1D4ED8]">
                {project.categoryLabel}
              </span>
              <span className="text-[#475569]">{project.role}</span>
              <span className="text-[#94A3B8]">·</span>
              <span className="text-[#475569]">{project.date}</span>
            </div>

            <h3
              id="drawer-title"
              className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl"
            >
              {project.title}
            </h3>

            <p className="text-base leading-relaxed text-[#475569]">{project.short}</p>

            {/* GitHub / project link */}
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
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F1F5F9]">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(min-width: 672px) 640px, 100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-3.5"
              >
                <div
                  className={`font-code text-lg font-semibold tabular-nums sm:text-xl ${toneText[m.tone]}`}
                >
                  {m.value}
                </div>
                <div className="mt-1 text-[11px] leading-snug text-[#475569]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Optional chart */}
          {project.chart && <MiniBarChart chart={project.chart} />}

          {/* Story */}
          <div className="space-y-5 border-t border-[#E5E7EB] pt-6">
            <StoryBlock label="The problem" color="text-[#1D4ED8]" text={project.problem} />
            <StoryBlock label="What I did" color="text-[#1D4ED8]" text={project.approach} />
            <StoryBlock label="The result" color="text-[#059669]" text={project.result} strong />
          </div>

          {/* Tools */}
          <div className="space-y-2">
            <span className="font-code text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              Tools used
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.tools.map((t) => (
                <span
                  key={t}
                  className="font-code rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-xs text-[#0F172A]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {project.note && (
            <p className="rounded-xl border border-dashed border-[#E5E7EB] bg-[#FAFAFA] px-4 py-3 text-xs leading-relaxed text-[#64748B]">
              Note: {project.note}
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}

function StoryBlock({
  label,
  color,
  text,
  strong = false,
}: {
  label: string;
  color: string;
  text: string;
  strong?: boolean;
}) {
  return (
    <div className="space-y-1">
      <span className={`font-code text-[11px] font-semibold uppercase tracking-wider ${color}`}>
        {label}
      </span>
      <p
        className={`text-sm leading-relaxed ${
          strong ? "font-medium text-[#0F172A]" : "text-[#475569]"
        }`}
      >
        {text}
      </p>
    </div>
  );
}

function MiniBarChart({ chart }: { chart: NonNullable<Project["chart"]> }) {
  const max = Math.max(...chart.bars.map((b) => Math.abs(b.value)));
  const hasNegative = chart.bars.some((b) => b.value < 0);

  return (
    <div className="space-y-4 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3">
        <h4 className="text-sm font-bold text-[#0F172A]">{chart.title}</h4>
        <span className="font-code text-[11px] text-[#64748B]">{chart.caption}</span>
      </div>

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
            <div key={bar.label} className="grid grid-cols-[110px_1fr_64px] items-center gap-3 sm:grid-cols-[150px_1fr_72px]">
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
                className={`font-code text-right text-xs font-semibold tabular-nums ${
                  bar.highlight ? "text-[#0F172A]" : "text-[#64748B]"
                }`}
              >
                {bar.display}
              </span>
            </div>
          );
        })}
      </div>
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
      document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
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
                      ? "Used in my work experience"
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
