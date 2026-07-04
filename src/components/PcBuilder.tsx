"use client";

import { useState } from "react";

import {
  DB,
  LOADING_MSGS,
  META,
  ORDER,
  STEPS,
  type Build,
  type Part,
  type UserAnswers,
} from "@/data/products";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import Link from "next/link";

// ─── Build Logic ──────────────────────────────────────────────────────────────
function generateBuild(a: UserAnswers): Build {
  const budget = parseInt(a.budget);
  const isWork = a.useCase === "workstation";
  const isStream = a.useCase === "streaming";
  const is4K = a.resolution === "4k";
  const is1080 = a.resolution === "1080p";
  const isQuiet = a.priority === "quiet";
  const isRGB = a.priority === "aesthetic";

  let cpu, gpu, mb, ram, ssd, psu, cas, cool, name, summary;

  if (budget <= 600) {
    cpu = DB.cpu[0];
    gpu = DB.gpu[0];
    mb = DB.motherboard[0];
    ram = DB.ram[0];
    ssd = DB.storage[0];
    psu = DB.psu[0];
    cas = DB.case[0];
    cool = DB.cooler[0];
    name = "Budget Champion";
    summary =
      "A smart 1080p build that maximizes every dollar. Handles modern titles at high settings without overspending.";
  } else if (budget <= 1000) {
    cpu = isStream ? DB.cpu[1] : DB.cpu[0];
    gpu = is1080 ? DB.gpu[1] : DB.gpu[2];
    mb = DB.motherboard[0];
    ram = DB.ram[1];
    ssd = DB.storage[2];
    psu = DB.psu[1];
    cas = isRGB ? DB.case[2] : DB.case[1];
    cool = isQuiet ? DB.cooler[1] : DB.cooler[2];
    name = isStream ? "Stream & Game Rig" : "1440p Sweet Spot";
    summary = isStream
      ? "Built for gaming and streaming simultaneously. Extra cores handle OBS without hurting in-game performance."
      : "The classic mid-range build that hits the sweet spot for 1440p gaming at excellent value.";
  } else if (budget <= 2000) {
    cpu = isWork ? DB.cpu[2] : DB.cpu[4];
    gpu = is4K ? DB.gpu[4] : isWork ? DB.gpu[6] : DB.gpu[3];
    mb = DB.motherboard[2];
    ram = DB.ram[2];
    ssd = DB.storage[3];
    psu = DB.psu[2];
    cas = isRGB ? DB.case[2] : DB.case[1];
    cool = isQuiet ? DB.cooler[1] : DB.cooler[3];
    name = isWork ? "Creator Powerhouse" : "High-End Performer";
    summary = isWork
      ? "An uncompromising creative workstation. Handles 4K editing, 3D rendering, and heavy multitasking."
      : "Dominates at 1440p, handles 4K beautifully. Built for those who want serious performance.";
  } else {
    cpu = isWork ? DB.cpu[2] : DB.cpu[5];
    gpu = isWork ? DB.gpu[6] : DB.gpu[4];
    mb = DB.motherboard[3];
    ram = DB.ram[3];
    ssd = DB.storage[3];
    psu = DB.psu[3];
    cas = isRGB ? DB.case[2] : DB.case[3];
    cool = DB.cooler[3];
    name = isWork ? "Workstation Beast" : "Enthusiast 4K Monster";
    summary = isWork
      ? "No-compromise workstation. Runs every creative application simultaneously at full throttle."
      : "The ultimate gaming rig. Crushes every title at 4K max settings. Absolutely no bottlenecks.";
  }

  const parts = {
    cpu,
    gpu,
    motherboard: mb,
    ram,
    storage: ssd,
    psu,
    case: cas,
    cooler: cool,
  };
  const totalPrice = Object.values(parts).reduce((s, p) => s + p.price, 0);
  return { ...parts, totalPrice, buildName: name, summary };
}

export function PcBuilder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<UserAnswers>>({});
  const [extras, setExtras] = useState("");
  const [build, setBuild] = useState<Build | null>(null);
  const [loading, setLoading] = useState(false);
  const [lStep, setLStep] = useState(0);

  const TOTAL = STEPS.length; // 4 question steps
  const isQ = step < TOTAL;
  const isExtra = step === TOTAL;
  const isResult = step === TOTAL + 1;
  const progress = isResult ? 100 : Math.round((step / (TOTAL + 1)) * 100);

  const pick = (id: string, val: string) => {
    setAnswers((p) => ({ ...p, [id]: val }));
    setTimeout(() => setStep((s) => s + 1), 200);
  };

  const generate = async () => {
    setStep(TOTAL + 1);
    setLoading(true);
    setBuild(null);
    setLStep(0);
    const iv = setInterval(
      () => setLStep((s) => (s + 1) % LOADING_MSGS.length),
      700,
    );
    await new Promise((r) => setTimeout(r, 2800));
    clearInterval(iv);
    setBuild(generateBuild({ ...answers, extras } as UserAnswers));
    setLoading(false);
  };

  const restart = () => {
    setStep(0);
    setAnswers({});
    setExtras("");
    setBuild(null);
  };

  return (
    <main className="min-h-screen bg-[#080c10] text-white">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,255,150,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,150,0.025) 1px,transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-175 h-75 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse,rgba(0,255,120,0.05) 0%,transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-10 md:py-16">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00ff88]/20 bg-[#00ff88]/5 text-[#00ff88] text-xs tracking-widest uppercase mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-pulse" />
            Choose PC Parts With AI
          </div>
          <h1>
            <Logo />
          </h1>
          <p className="text-[#6c8698] text-xs mt-3 tracking-wide">
            Answer 4 quick questions · Get a fully compatible parts list · Buy
            directly on Amazon
          </p>
        </div>

        {/* ── Progress ── */}
        {!isResult && (
          <div className="mb-10">
            <div className="flex justify-between text-[#5f788a] text-xs mb-2">
              <span>
                {isExtra
                  ? "One last thing"
                  : `Question ${step + 1} of ${TOTAL + 1}`}
              </span>
              <span className="text-[#00ff88]">{progress}%</span>
            </div>
            <div className="w-full h-px bg-[#0d1a22] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg,#00ff88,#00cc6a)",
                }}
              />
            </div>
            <div className="flex gap-2 mt-4 justify-center">
              {Array.from({ length: TOTAL + 1 }).map((_, i) => (
                <div
                  key={i}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === step ? "20px" : "6px",
                    height: "6px",
                    background:
                      i < step ? "#00ff88" : i === step ? "#00ff88" : "#0d1a22",
                    opacity: i <= step ? 1 : 0.3,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* ── Question Step ── */}
        {isQ &&
          (() => {
            const s = STEPS[step];
            return (
              <div
                key={step}
                className="animate-in fade-in slide-in-from-right-4 duration-300"
              >
                <div className="text-center mb-8">
                  <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
                    {s.question}
                  </h2>
                  <p className="text-[#6c8698] text-xs tracking-wide">
                    {s.subtitle}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {s.options.map((opt) => {
                    const sel =
                      answers[s.id as keyof UserAnswers] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        onClick={() => pick(s.id, opt.value)}
                        className="group text-left p-4 rounded-2xl border transition-all duration-200 hover:scale-[1.02] active:scale-[0.99]"
                        style={{
                          background: sel
                            ? "rgba(0,255,136,0.07)"
                            : "linear-gradient(135deg,#0d1420,#080c10)",
                          borderColor: sel ? "rgba(0,255,136,0.35)" : "#1a2332",
                        }}
                      >
                        <div className="flex items-start gap-3">
                          <span className="text-xl shrink-0 mt-0.5">
                            {opt.icon}
                          </span>
                          <div className="flex-1">
                            <div className="text-white text-sm font-medium mb-0.5">
                              {opt.label}
                            </div>
                            <div className="text-[#6c8698] text-xs">
                              {opt.desc}
                            </div>
                          </div>
                          {sel && (
                            <div
                              className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                              style={{ background: "#00ff88" }}
                            >
                              <svg
                                width="9"
                                height="7"
                                viewBox="0 0 9 7"
                                fill="none"
                              >
                                <path
                                  d="M1 3.5L3.5 6L8 1"
                                  stroke="#050a07"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
                {step > 0 && (
                  <div className="flex justify-center mt-6">
                    <button
                      onClick={() => setStep((s) => s - 1)}
                      className="text-[#6c8698] text-xs hover:text-[#00ff88] transition-colors flex items-center gap-1"
                    >
                      ← Back
                    </button>
                  </div>
                )}
              </div>
            );
          })()}

        {/* ── Extras Step ── */}
        {isExtra && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            {/* Answer summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
              {STEPS.map((s) => {
                const val = answers[s.id as keyof UserAnswers];
                const opt = s.options.find((o) => o.value === val);
                return opt ? (
                  <div
                    key={s.id}
                    className="p-3 rounded-xl border border-[#1a2332] text-center"
                    style={{
                      background: "linear-gradient(135deg,#0d1420,#080c10)",
                    }}
                  >
                    <div className="text-xl mb-1">{opt.icon}</div>
                    <div className="text-white text-xs font-medium leading-tight">
                      {opt.label}
                    </div>
                  </div>
                ) : null;
              })}
            </div>

            <div className="text-center mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
                Anything specific to add?
              </h2>
              <p className="text-[#6c8698] text-xs tracking-wide">
                Optional — mention specific brands, extra requirements, or
                preferences
              </p>
            </div>

            <div
              className="rounded-2xl border border-[#1a2332] overflow-hidden mb-4"
              style={{ background: "linear-gradient(135deg,#0d1420,#080c10)" }}
            >
              <div className="flex items-start gap-3 p-4">
                <span className="text-[#00ff88] text-sm mt-0.5 shrink-0">
                  {">"}
                </span>
                <textarea
                  value={extras}
                  onChange={(e) => setExtras(e.target.value)}
                  placeholder="e.g. Prefer AMD CPU, need built-in WiFi, want at least 2TB storage, no RGB please..."
                  rows={3}
                  className="flex-1 bg-transparent text-white placeholder-[#587181] resize-none outline-none text-sm leading-relaxed"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep((s) => s - 1)}
                className="px-4 py-3 rounded-xl border border-[#1a2332] text-[#6c8698] text-sm hover:border-[#00ff88]/30 hover:text-[#00ff88] transition-all"
              >
                ← Back
              </button>
              <button
                onClick={generate}
                className="flex-1 py-3 rounded-xl text-sm font-bold tracking-wide transition-all hover:scale-[1.02] active:scale-[0.99]"
                style={{
                  background: "linear-gradient(135deg,#00ff88,#00cc6a)",
                  color: "#050a07",
                }}
              >
                Generate My Build →
              </button>
            </div>
          </div>
        )}

        {/* ── Result Step ── */}
        {isResult && (
          <div>
            {loading ? (
              <div className="flex flex-col items-center gap-6 py-20">
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 rounded-full border-2 border-[#00ff88]/20" />
                  <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#00ff88] animate-spin" />
                  <div className="absolute inset-3 rounded-full border border-[#00ff88]/10 animate-ping" />
                </div>
                <div className="text-center">
                  <p className="text-[#00ff88] text-sm tracking-widest">
                    {LOADING_MSGS[lStep]}
                  </p>
                  <div className="flex gap-1 justify-center mt-3">
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                      <div
                        key={i}
                        className="w-1 h-1 rounded-full bg-[#00ff88]/40 animate-pulse"
                        style={{ animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : build ? (
              <div className="animate-in fade-in duration-500">
                {/* Build header */}
                <div
                  className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6 p-5 rounded-2xl border border-[#1a2332]"
                  style={{
                    background: "linear-gradient(135deg,#0d1420,#080c10)",
                  }}
                >
                  <div>
                    <div className="text-[#00ff88] text-xs tracking-widest uppercase mb-1">
                      Your Build
                    </div>
                    <h2 className="text-2xl font-bold text-white">
                      {build.buildName}
                    </h2>
                    <p className="text-[#738c9d] text-xs mt-1.5 max-w-sm leading-relaxed">
                      {build.summary}
                    </p>
                  </div>
                  <div className="shrink-0 md:text-right">
                    <div className="text-[#6c8698] text-xs tracking-widest uppercase">
                      Est. Total
                    </div>
                    <div className="text-3xl font-bold text-[#00ff88]">
                      ${build.totalPrice.toLocaleString()}
                    </div>
                    <div className="text-[#587181] text-xs mt-1">
                      prices may vary on Amazon
                    </div>
                  </div>
                </div>

                {/* Parts grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                  {ORDER.map((cat) => {
                    const part = build[cat] as Part;
                    const m = META[cat];
                    return (
                      <div
                        key={cat}
                        className="p-4 rounded-2xl border border-[#1a2332] hover:border-[#00ff88]/20 transition-all duration-200"
                        style={{
                          background: "linear-gradient(135deg,#0d1420,#080c10)",
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-1.5 h-10 rounded-full shrink-0"
                            style={{
                              background: `${m.color}25`,
                              borderLeft: `2px solid ${m.color}`,
                            }}
                          />
                          <div className="flex-1 min-w-0">
                            <div
                              className="text-xs mb-0.5"
                              style={{ color: m.color }}
                            >
                              {m.label}
                            </div>
                            <div className="text-white text-sm font-medium truncate">
                              {part.brand} {part.name}
                            </div>
                            <div className="text-[#5f788a] text-xs mt-0.5 truncate">
                              {part.specs}
                            </div>
                          </div>
                          <div className="shrink-0 text-right">
                            <div className="text-white font-bold text-sm mb-1.5">
                              ${part.price}
                            </div>
                            <Link
                              href={part.amazonUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all hover:scale-105"
                              style={{ background: "#ff9900", color: "#111" }}
                            >
                              Buy ↗
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* CTA bar */}
                <div
                  className="flex flex-col sm:flex-row gap-3 items-center justify-between p-5 rounded-2xl border border-[#00ff88]/15"
                  style={{ background: "rgba(0,255,136,0.03)" }}
                >
                  <div>
                    <div className="text-white font-medium text-sm">
                      Ready to order?
                    </div>
                    <div className="text-[#6c8698] text-xs mt-0.5">
                      Each button opens the part directly on Amazon
                    </div>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={restart}
                      className="px-4 py-2 rounded-xl border border-[#1a2332] text-[#6c8698] text-xs hover:border-[#00ff88]/30 hover:text-[#00ff88] transition-all"
                    >
                      ← Start Over
                    </button>
                    <button
                      onClick={() =>
                        ORDER.forEach((cat) =>
                          window.open((build[cat] as Part).amazonUrl, "_blank"),
                        )
                      }
                      className="px-5 py-2 rounded-xl text-xs font-bold tracking-wide transition-all hover:scale-105"
                      style={{
                        background: "linear-gradient(135deg,#ff9900,#ff7700)",
                        color: "#111",
                      }}
                    >
                      Open All on Amazon ↗
                    </button>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        )}

        <section className="mt-16" aria-labelledby="how-it-works-title">
          <div className="text-center mb-6">
            <p className="text-[#00ff88] text-xs tracking-widest uppercase mb-2">
              How it works
            </p>
            <h2
              id="how-it-works-title"
              className="text-xl md:text-2xl font-bold text-white"
            >
              How our AI PC builder picks compatible parts
            </h2>
            <p className="text-[#6c8698] text-xs mt-3 leading-5 max-w-xl mx-auto">
              A quick AI PC part picker for gaming, streaming, and custom PC
              builds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              {
                step: "01",
                title: "Set your budget",
                text: "Tell the PC builder your price range, use case, and target resolution.",
              },
              {
                step: "02",
                title: "Get compatible parts",
                text: "The AI PC part picker balances the main components for your build.",
              },
              {
                step: "03",
                title: "Review and shop",
                text: "Check your gaming PC parts list, estimated price, and product links.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#1a2332] p-4"
                style={{
                  background: "linear-gradient(135deg,#0d1420,#080c10)",
                }}
              >
                <div className="text-[#00ff88] text-xs tracking-widest mb-3">
                  {item.step}
                </div>
                <h3 className="text-white text-sm font-bold mb-2">
                  {item.title}
                </h3>
                <p className="text-[#6c8698] text-xs leading-5">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
