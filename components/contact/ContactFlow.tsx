"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import RobotGuide from "@/components/contact/RobotGuide";

const WHATSAPP_NUMBER = "2348142962299";

type Option = { value: string; label: string; hint?: string };

type Step =
  | { key: string; kind: "text"; label: string; prompt: string; placeholder: string }
  | { key: string; kind: "choice"; label: string; prompt: string; options: Option[] }
  | { key: string; kind: "note"; label: string; prompt: string; placeholder: string }
  | { key: "summary"; kind: "summary"; label: string; prompt: string };

type Answers = Record<string, string>;

const opts = (...labels: string[]): Option[] =>
  labels.map((l) => ({ value: l, label: l }));

const GOALS: Option[] = [
  { value: "sms", label: "A school management system", hint: "Alfirdaus SMS, one system for your whole school" },
  { value: "hifz", label: "Hifz and Tahfeez management", hint: "For Qur'an memorisation schools" },
  { value: "flagship", label: "A flagship website or store", hint: "3D websites and online stores for businesses" },
  { value: "website", label: "A website", hint: "School, scholar or business website" },
  { value: "custom", label: "Custom software", hint: "A system built around your process" },
  { value: "eduhire", label: "EduHire Nigeria", hint: "Teacher recruitment, coming soon" },
  { value: "jamb", label: "JAMB Forge", hint: "JAMB practice and preparation" },
  { value: "hello", label: "Just saying hello" },
];

const GOAL_LABEL = Object.fromEntries(GOALS.map((g) => [g.value, g.label]));

const PRESETS: Record<string, { goal: string; answers?: Answers }> = {
  sms: { goal: "sms" },
  hifz: { goal: "hifz" },
  "flagship-website": { goal: "flagship" },
  "school-website": { goal: "website", answers: { web_type: "A school website" } },
  "scholar-website": { goal: "website", answers: { web_type: "A scholar or professor portfolio" } },
  "custom-software": { goal: "custom" },
  "eduhire-school": { goal: "eduhire", answers: { eduhire_role: "I run a school and want to hire" } },
  "eduhire-teacher": { goal: "eduhire", answers: { eduhire_role: "I am an educator looking for work" } },
  "jamb-forge": { goal: "jamb" },
};

const TIMING = opts(
  "As soon as possible",
  "Within a month",
  "In two or three months",
  "I am just exploring",
);

function detailSteps(goal: string): Step[] {
  switch (goal) {
    case "sms":
      return [
        { key: "school_type", kind: "choice", label: "School type", prompt: "What kind of school do you run?", options: opts("Islamic or Tahfeez school", "Nursery and primary", "Secondary", "Primary and secondary") },
        { key: "boarding", kind: "choice", label: "Boarding", prompt: "Does your school have boarders?", options: opts("Yes, we have boarders", "Day students only", "Both day and boarding") },
      ];
    case "hifz":
      return [
        { key: "hifz_size", kind: "choice", label: "Hifz students", prompt: "Roughly how many students memorise the Qur'an with you?", options: opts("Under 50", "50 to 150", "More than 150") },
        { key: "hifz_now", kind: "choice", label: "Tracking today", prompt: "How do you track their progress today?", options: opts("Paper and registers", "Spreadsheets", "Another software", "We are not tracking yet") },
      ];
    case "flagship":
      return [
        { key: "biz_type", kind: "choice", label: "Business", prompt: "What kind of business do you run?", options: opts("Car dealership", "Real estate", "Watches and luxury", "Gadgets and electronics", "Something else") },
        { key: "biz_need", kind: "choice", label: "Needs", prompt: "What do you need?", options: opts("A 3D website", "An online store", "Both", "I am not sure yet") },
        { key: "biz_assistant", kind: "choice", label: "Customer assistant", prompt: "Would you like an assistant that answers your customers' questions?", options: opts("Yes", "Maybe", "No") },
      ];
    case "website":
      return [
        { key: "web_type", kind: "choice", label: "Website", prompt: "Which website do you need?", options: opts("A school website", "A scholar or professor portfolio", "A business website") },
      ];
    case "custom":
      return [
        { key: "custom_type", kind: "choice", label: "Build", prompt: "What would you like to build?", options: opts("A management system", "A booking system", "An online store or marketplace", "A learning platform", "Something else") },
      ];
    case "eduhire":
      return [
        { key: "eduhire_role", kind: "choice", label: "You are", prompt: "EduHire is coming soon. Which describes you?", options: opts("I run a school and want to hire", "I am an educator looking for work") },
      ];
    case "jamb":
      return [
        { key: "jamb_who", kind: "choice", label: "For", prompt: "Who would use JAMB Forge?", options: opts("My school", "A group of students", "Just me") },
      ];
    default:
      return [];
  }
}

function buildSteps(a: Answers): Step[] {
  const name = a.name?.trim() || "there";
  const goal = a.goal;
  const steps: Step[] = [
    { key: "name", kind: "text", label: "Name", prompt: "Assalamu alaikum! I am Firdy. What is your name?", placeholder: "Your first name" },
    { key: "goal", kind: "choice", label: "Interested in", prompt: `Nice to meet you, ${name}! What would you like to do?`, options: GOALS },
  ];
  if (goal) {
    steps.push(...detailSteps(goal));
    if (!["hello", "eduhire", "jamb"].includes(goal)) {
      steps.push({ key: "timing", kind: "choice", label: "Start", prompt: "When would you like to start?", options: TIMING });
    }
    steps.push({
      key: "note",
      kind: "note",
      label: "Note",
      prompt: goal === "hello" ? "Go ahead, what would you like to say?" : "Anything else you would like us to know?",
      placeholder: goal === "hello" ? "Write your message" : "Optional. Skip if you are happy to continue.",
    });
  }
  steps.push({ key: "summary", kind: "summary", label: "Summary", prompt: `Here is what I will pass on, ${name}. Ready to send?` });
  return steps;
}

function buildMessage(a: Answers, steps: Step[]): string {
  const lines = [`Assalamu alaikum, my name is ${a.name?.trim() || "a visitor"}.`];
  lines.push(`I would like to talk about: ${GOAL_LABEL[a.goal] ?? "your services"}.`);
  for (const s of steps) {
    if (s.kind !== "choice" || s.key === "goal" || !a[s.key]) continue;
    lines.push(`${s.label}: ${a[s.key]}`);
  }
  if (a.note?.trim()) lines.push(`Note: ${a.note.trim()}`);
  return lines.join("\n");
}

function Typed({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" key={text}>
        {Array.from(text).map((ch, i) => (
          <span key={i} className="type-char" style={{ ["--t" as string]: `${i * 16}ms` }}>
            {ch}
          </span>
        ))}
      </span>
    </>
  );
}

export default function ContactFlow({ interest }: { interest?: string }) {
  const preset = interest && Object.hasOwn(PRESETS, interest) ? PRESETS[interest] : undefined;

  const [answers, setAnswers] = useState<Answers>(() => ({
    name: "",
    note: "",
    ...(preset ? { goal: preset.goal, ...preset.answers } : {}),
  }));
  const [index, setIndex] = useState(0);
  const [doneTyping, setDoneTyping] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const skip = new Set<string>(preset ? ["goal", ...Object.keys(preset.answers ?? {})] : []);
  const allSteps = buildSteps(answers);
  const steps = allSteps.filter((s) => !skip.has(s.key));
  const step = steps[Math.min(index, steps.length - 1)];

  const headingRef = useRef<HTMLHeadingElement>(null);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [step.key]);

  // The robot "talks" while the question types out, then goes quiet.
  useEffect(() => {
    const t = setTimeout(() => setDoneTyping(step.key), step.prompt.length * 16 + 250);
    return () => clearTimeout(t);
  }, [step.key, step.prompt]);

  useEffect(() => () => {
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
  }, []);

  const talking = doneTyping !== step.key;
  const set = (key: string, value: string) => setAnswers((a) => ({ ...a, [key]: value }));
  const next = () => setIndex((i) => Math.min(i + 1, steps.length - 1));
  const back = () => setIndex((i) => Math.max(i - 1, 0));

  const pick = (key: string, value: string) => {
    set(key, value);
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    advanceTimer.current = setTimeout(next, 220);
  };

  const submitText = (e: FormEvent) => {
    e.preventDefault();
    if (step.kind === "text" && !answers[step.key]?.trim()) return;
    next();
  };

  const message = buildMessage(answers, allSteps);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  const progress = Math.round((index / (steps.length - 1)) * 100);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: ignore */
    }
  };

  const restart = () => {
    setAnswers({ name: "", note: "", ...(preset ? { goal: preset.goal, ...preset.answers } : {}) });
    setIndex(0);
    setSent(false);
  };

  return (
    <div className="rounded-3xl border border-white/[0.08] bg-ink-soft p-5 sm:p-8 lg:p-10">
      <div className="grid gap-6 md:grid-cols-[10rem_1fr] md:gap-10">
        <div className="mx-auto w-24 md:sticky md:top-28 md:w-40 md:self-start">
          <RobotGuide talking={talking} />
          <p className="mt-3 text-center text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
            Firdy, your guide
          </p>
        </div>

        <div className="min-w-0">
          <div
            role="progressbar"
            aria-label="Progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="h-1 w-full overflow-hidden rounded-full bg-white/10"
          >
            <div
              className="h-full rounded-full bg-gold-light"
              style={{ width: `${progress}%`, transition: "width 400ms var(--ease-out)" }}
            />
          </div>
          <p className="mt-3 text-xs text-muted">
            Step {index + 1} of {steps.length}
          </p>

          <div key={step.key} className="card-in mt-6">
            <div className="rounded-2xl rounded-tl-sm border border-white/[0.08] bg-ink-raised px-5 py-4">
              <h2
                ref={headingRef}
                tabIndex={-1}
                className="text-xl font-light leading-8 tracking-[-0.02em] text-ivory outline-none sm:text-2xl"
              >
                <Typed text={step.prompt} />
              </h2>
            </div>

            <div className="mt-6">
              {step.kind === "text" && (
                <form onSubmit={submitText} className="flex flex-col gap-4 sm:flex-row">
                  <input
                    aria-label={step.label}
                    value={answers[step.key] ?? ""}
                    onChange={(e) => set(step.key, e.target.value)}
                    placeholder={step.placeholder}
                    maxLength={40}
                    autoComplete="given-name"
                    className="h-14 w-full rounded-2xl border border-white/15 bg-ink px-5 text-lg text-ivory placeholder:text-white/45"
                  />
                  <button
                    type="submit"
                    disabled={!answers[step.key]?.trim()}
                    className="inline-flex min-h-14 shrink-0 items-center justify-center rounded-full border border-gold-light bg-gold-light px-8 text-[0.8rem] font-semibold text-black disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Continue
                  </button>
                </form>
              )}

              {step.kind === "choice" && (
                <div role="group" aria-label={step.label} className="grid gap-3 sm:grid-cols-2">
                  {step.options.map((o, i) => {
                    const selected = answers[step.key] === o.value;
                    return (
                      <button
                        key={o.value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => pick(step.key, o.value)}
                        className={`card-lift card-in flex w-full flex-col items-start rounded-2xl border px-5 py-4 text-left ${
                          selected
                            ? "border-gold/70 bg-gold/[0.1]"
                            : "border-white/[0.1] bg-ink"
                        }`}
                        style={{ ["--d" as string]: `${120 + i * 45}ms` }}
                      >
                        <span className="text-[0.95rem] font-medium text-ivory">{o.label}</span>
                        {o.hint && <span className="mt-1 text-xs leading-5 text-muted">{o.hint}</span>}
                      </button>
                    );
                  })}
                </div>
              )}

              {step.kind === "note" && (
                <form onSubmit={submitText} className="flex flex-col gap-4">
                  <textarea
                    aria-label={step.label}
                    value={answers[step.key] ?? ""}
                    onChange={(e) => set(step.key, e.target.value)}
                    placeholder={step.placeholder}
                    rows={4}
                    maxLength={600}
                    className="w-full resize-none rounded-2xl border border-white/15 bg-ink px-5 py-4 text-base text-ivory placeholder:text-white/45"
                  />
                  <div>
                    <button
                      type="submit"
                      className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold-light bg-gold-light px-8 text-[0.8rem] font-semibold text-black"
                    >
                      {answers[step.key]?.trim() ? "Continue" : "Skip"}
                    </button>
                  </div>
                </form>
              )}

              {step.kind === "summary" && (
                <div>
                  <dl className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-ink px-5">
                    <div className="flex justify-between gap-6 py-3.5 text-sm">
                      <dt className="text-muted">Name</dt>
                      <dd className="text-right text-ivory">{answers.name.trim()}</dd>
                    </div>
                    <div className="flex justify-between gap-6 py-3.5 text-sm">
                      <dt className="text-muted">Interested in</dt>
                      <dd className="text-right text-ivory">{GOAL_LABEL[answers.goal] ?? "Saying hello"}</dd>
                    </div>
                    {allSteps
                      .filter((s) => s.kind === "choice" && s.key !== "goal" && answers[s.key])
                      .map((s) => (
                        <div key={s.key} className="flex justify-between gap-6 py-3.5 text-sm">
                          <dt className="text-muted">{s.label}</dt>
                          <dd className="text-right text-ivory">{answers[s.key]}</dd>
                        </div>
                      ))}
                    {answers.note?.trim() && (
                      <div className="flex justify-between gap-6 py-3.5 text-sm">
                        <dt className="text-muted">Note</dt>
                        <dd className="max-w-[16rem] break-words text-right text-ivory">{answers.note.trim()}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setSent(true)}
                      className="inline-flex min-h-14 items-center justify-center rounded-full border border-[#25D366]/35 bg-[#25D366] px-7 text-[0.8rem] font-semibold text-[#07150c]"
                    >
                      Send on WhatsApp <span className="ml-3" aria-hidden="true">↗</span>
                    </a>
                    <button
                      type="button"
                      onClick={copy}
                      className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/[0.16] px-7 text-[0.8rem] font-medium text-ivory hover:bg-white/[0.06]"
                    >
                      {copied ? "Copied" : "Copy message"}
                    </button>
                  </div>

                  <p className="mt-4 text-xs leading-6 text-muted" aria-live="polite">
                    {sent
                      ? "WhatsApp should now be open with your message. If it did not open, tap the button again."
                      : "Nothing is sent until you tap the button. You can edit the message in WhatsApp before sending."}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-8 flex items-center gap-6">
              {index > 0 && (
                <button
                  type="button"
                  onClick={back}
                  className="text-sm font-medium text-muted hover:text-ivory"
                >
                  ← Back
                </button>
              )}
              {step.kind === "summary" && (
                <button
                  type="button"
                  onClick={restart}
                  className="text-sm font-medium text-muted hover:text-ivory"
                >
                  Start over
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <noscript>
        <p className="mt-6 text-sm text-muted">
          This guided form needs JavaScript. You can reach us directly on WhatsApp at +234 814 296 2299.
        </p>
      </noscript>
    </div>
  );
}
