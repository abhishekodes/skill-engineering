'use client'

import { useState, useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";

// ── TYPES ─────────────────────────────────────────────────────────────────
interface SectionProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
}

interface StatItemProps {
    num: string;
    label: string;
}

interface StepCardProps {
    num: string;
    title: string;
    desc: string;
    delay: number;
}

interface GiftCardProps {
    icon: string;
    tag: string;
    title: string;
    delay: number;
}

interface TestimonialCardProps {
    quote: string;
    name: string;
    role: string;
    delay: number;
}

// ── NOISE OVERLAY ──────────────────────────────────────────────────────────
const NoiseOverlay: React.FC = () => (
    <div
        className="pointer-events-none fixed inset-0 z-[999] opacity-[0.025]"
        style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
    />
);

// ── FADE-UP HOOK ───────────────────────────────────────────────────────────
function useFadeUp(delay = 0) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
            { threshold: 0.15 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    return {
        ref,
        style: {
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
        } as React.CSSProperties,
    };
}

// ── PULSE DOT ──────────────────────────────────────────────────────────────
const PulseDot: React.FC = () => (
    <span className="relative inline-flex h-2 w-2 mr-2 align-middle">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
    </span>
);

// ── SECTION WRAPPER ────────────────────────────────────────────────────────
const Section: React.FC<SectionProps> = ({ children, className = "", id = "" }) => (
    <section id={id} className={`px-5 py-20 ${className}`}>
        <div className="container mx-auto">{children}</div>
    </section>
);

// ── STAT ITEM ──────────────────────────────────────────────────────────────
const StatItem: React.FC<StatItemProps> = ({ num, label }) => (
    <div className="text-center">
        <div className="font-['Syne'] text-[2rem] font-black tracking-tight text-[#0a0a0f]">{num}</div>
        <div className="font-['DM_Mono'] text-[11px] text-[#6b6860] mt-0.5">{label}</div>
    </div>
);

// ── STEP CARD ──────────────────────────────────────────────────────────────
const StepCard: React.FC<StepCardProps> = ({ num, title, desc, delay }) => {
    const fade = useFadeUp(delay);
    return (
        <div
            ref={fade.ref}
            style={fade.style}
            className="border border-[#0a0a0f]/10 rounded-lg p-7 bg-white hover:border-[#0051ff]/50 hover:-translate-y-1 transition-all duration-200"
        >
            <div className="font-['Syne'] text-[2.5rem] font-black text-[#ff3c00] leading-none mb-3">{num}</div>
            <h3 className="font-['Syne'] text-[1rem] font-bold mb-2 text-[#0a0a0f]">{title}</h3>
            <p className="text-[0.875rem] text-[#6b6860] leading-relaxed">{desc}</p>
        </div>
    );
};

// ── GIFT CARD ──────────────────────────────────────────────────────────────
const GiftCard: React.FC<GiftCardProps> = ({ icon, tag, title, delay }) => {
    const fade = useFadeUp(delay);
    return (
        <div
            ref={fade.ref}
            style={fade.style}
            className="bg-white/10 border border-white/20 rounded-lg p-6 backdrop-blur-sm hover:bg-white/20 hover:-translate-y-1 transition-all duration-200"
        >
            <div className="text-[1.8rem] mb-2.5">{icon}</div>
            <div className="font-['DM_Mono'] text-[11px] uppercase tracking-widest opacity-70 mb-1.5">{tag}</div>
            <h3 className="font-['Syne'] text-[0.95rem] font-bold text-white">{title}</h3>
        </div>
    );
};

// ── TESTIMONIAL CARD ───────────────────────────────────────────────────────
const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, name, role, delay }) => {
    const fade = useFadeUp(delay);
    return (
        <div
            ref={fade.ref}
            style={fade.style}
            className="border border-[#0a0a0f]/10 rounded-lg p-7 bg-white hover:border-[#e8c84a] hover:-translate-y-1 transition-all duration-200"
        >
            <div className="text-[#e8c84a] text-base mb-3">★★★★★</div>
            <blockquote className="text-[0.93rem] italic text-[#0a0a0f] mb-4 leading-relaxed">"{quote}"</blockquote>
            <div className="font-['DM_Mono'] text-[0.8rem] font-semibold text-[#0a0a0f]">{name}</div>
            <div className="font-['DM_Mono'] text-[0.75rem] text-[#6b6860]">{role}</div>
        </div>
    );
};

// ── MAIN LANDING PAGE ──────────────────────────────────────────────────────
export default function SkillEngineeringLanding() {
    const heroH1 = useFadeUp(200);
    const heroP = useFadeUp(350);
    const heroCta = useFadeUp(500);
    const heroBadge = useFadeUp(100);

    return (
        <div className="min-h-screen bg-[#f5f3ee] text-[#0a0a0f] font-['DM_Sans'] text-[17px] leading-relaxed overflow-x-hidden">
            <NoiseOverlay />

            {/* ── ANNOUNCEMENT BAR ── */}
            <div className="bg-[#ff3c00] text-white text-center px-5 py-2.5 text-[13.5px] font-medium tracking-[0.01em]">
                <PulseDot />
                🎁 Free today: Skill Builder Form + Infographic Template — Usually $47 · No signup required
            </div>

            {/* ── HERO ── */}
            <Section className="text-center pt-[90px] pb-20">
                <div ref={heroBadge.ref} style={heroBadge.style}>
                    <Badge className="bg-[#0a0a0f] text-[#f5f3ee] font-['DM_Mono'] text-[11px] uppercase tracking-widest px-4 py-1 rounded-full mb-7 hover:bg-[#0a0a0f]">
                        Skill Engineering · 2026
                    </Badge>
                </div>

                <h1
                    className="font-['Syne'] font-black tracking-[-0.03em] leading-[1.05] mx-auto mb-6"
                    style={{
                        ...heroH1.style,
                        fontSize: "clamp(2.6rem, 7vw, 5.2rem)"
                    }}
                >
                    <div ref={heroH1.ref}>
                        Stop{" "}
                        <s className="text-[#6b6860] decoration-[#ff3c00] decoration-2">
                            prompting randomly.
                        </s>
                        <br />
                        Build AI skills that{" "}
                        <mark className="bg-[#e8c84a] text-[#0a0a0f] px-2 pb-0.5 rounded not-italic">
                            actually work.
                        </mark>
                    </div>
                </h1>

                <p
                    ref={heroP.ref}
                    style={heroP.style}
                    className="text-[#6b6860] text-[1.12rem] max-w-[560px] mx-auto mb-9"
                >
                    The simple framework for building agent skills that self-improve,
                    stay on-brand, and can be shared across your entire team — in Claude
                    Code, Co-work, or any AI platform.
                </p>

                <div ref={heroCta.ref} style={heroCta.style} className="flex flex-col items-center gap-4">
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button
                            asChild
                            className="bg-[#0a0a0f] hover:bg-[#ff3c00] text-[#f5f3ee] font-['Syne'] font-bold text-base px-9 py-6 rounded-md transition-all duration-200 hover:-translate-y-0.5"
                        >
                            <Link href="/skill-builder-form">✨ Build My First Skill — Free</Link>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="bg-transparent border-2 border-[#0a0a0f] hover:bg-[#0a0a0f] hover:text-[#f5f3ee] text-[#0a0a0f] font-['Syne'] font-bold text-base px-9 py-6 rounded-md transition-all duration-200 hover:-translate-y-0.5"
                        >
                            <Link href="/chat">💬 Chat with Assistant</Link>
                        </Button>
                    </div>
                    <p className="mt-3 text-[12.5px] text-[#6b6860] font-['DM_Mono']">
                        ⚡ Takes 5 minutes · No AI experience needed · Works with any platform
                    </p>
                </div>
            </Section>

            {/* ── SOCIAL PROOF STRIP ── */}
            <div className="border-t border-b border-[#0a0a0f]/10 py-7 px-5">
                <div className="max-w-[820px] mx-auto flex flex-wrap justify-around gap-4">
                    <StatItem num="12,000+" label="Skills Created" />
                    <StatItem num="4.9★" label="Average Rating" />
                    <StatItem num="5×" label="Output Quality Gain" />
                    <StatItem num="100%" label="Free to Start" />
                </div>
            </div>

            {/* ── DEMO / VISUAL ── */}
            <Section>
                {(() => {
                    const fade = useFadeUp(0); return (
                        <h2 ref={fade.ref} style={fade.style} className="font-['Syne'] text-[2rem] font-black tracking-[-0.03em] text-center mb-10">
                            Same input. Wildly different outputs.
                        </h2>
                    );
                })()}

                <div className="flex items-center justify-center md:flex-row flex-col gap-3">
                    {/* BAD */}
                    <Card className="border border-[#0a0a0f]/10 hover:border-[#ff3c00]/50 hover:-translate-y-1 transition-all duration-200 shadow-none">
                        <CardContent className="p-6">
                            <span className="font-['DM_Mono'] text-[11px] text-[#ff3c00] tracking-widest uppercase block mb-3">
                                ❌ Quick Skill (5 min)
                            </span>
                            <h3 className="font-['Syne'] text-[0.97rem] font-bold mb-2">Generic infographic output</h3>
                            <p className="text-[0.875rem] text-[#6b6860] leading-relaxed">
                                Off-brand colors, inconsistent layout, ignores your ICP. Gets
                                the job done — barely. No self-improvement.
                            </p>
                        </CardContent>
                    </Card>

                    <div className="text-[1.6rem] text-[#6b6860] text-center rotate-90 md:rotate-0">→</div>

                    {/* GOOD */}
                    <Card className="border border-[#0a0a0f]/10 hover:border-[#0051ff]/50 hover:-translate-y-1 transition-all duration-200 shadow-none">
                        <CardContent className="p-6">
                            <span className="font-['DM_Mono'] text-[11px] text-[#18a349] tracking-widest uppercase block mb-3">
                                ✅ Engineered Skill (30 min)
                            </span>
                            <h3 className="font-['Syne'] text-[0.97rem] font-bold mb-2">On-brand, QA checkpoints, self-learning</h3>
                            <p className="text-[0.875rem] text-[#6b6860] leading-relaxed">
                                Follows your exact brand style, asks for approval at every
                                step, and saves approved outputs as training examples
                                automatically.
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* ANATOMY BLOCK */}
                <div className="mt-12 bg-[#0d0d12] rounded-lg p-8 font-['DM_Mono'] text-[0.78rem] leading-[1.9]">
                    <div className="text-[#e8c84a] font-medium">📁 /infographic-skill</div>
                    <div className="text-[#7dd3fc] ml-5">
                        📄 SKILL.md{" "}
                        <span className="text-[#6b7280]">← core SOP (process steps, rules, human-in-the-loop)</span>
                    </div>
                    <div className="text-[#7dd3fc] ml-5">
                        📄 brand-guide.txt{" "}
                        <span className="text-[#6b7280]">← reference file: your voice &amp; colors</span>
                    </div>
                    <div className="text-[#7dd3fc] ml-5">
                        📄 icp-context.txt{" "}
                        <span className="text-[#6b7280]">← reference file: who you're talking to</span>
                    </div>
                    <div className="text-[#7dd3fc] ml-5">
                        📁 good-examples/{" "}
                        <span className="text-[#6b7280]">← asset folder: approved past outputs</span>
                    </div>
                    <div className="text-[#7dd3fc] ml-5">
                        🐍 nanobanner-api.py{" "}
                        <span className="text-[#6b7280]">← code script: API call to image renderer</span>
                    </div>
                </div>
            </Section>

            {/* ── PROBLEM / AGITATE ── */}
            <section className="bg-[#0d0d12] text-[#f0ede8] px-5 py-20">
                <div className="max-w-[820px] mx-auto">
                    {(() => {
                        const fade = useFadeUp(0); return (
                            <h2
                                ref={fade.ref}
                                className="font-['Syne'] font-black tracking-[-0.03em] mb-6 text-white"
                                style={{ ...fade.style, fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
                            >
                                Your AI agent is powerful.
                                <br />
                                <span className="text-[#ff3c00]">Your instructions are the bottleneck.</span>
                            </h2>
                        );
                    })()}
                    {(() => {
                        const fade = useFadeUp(100); return (
                            <p ref={fade.ref} style={fade.style} className="text-[#f0ede8]/60 max-w-[620px] mb-4 text-[1.05rem]">
                                Custom GPTs and Projects are isolated. You're jumping between
                                windows, re-explaining context every session, watching the AI
                                drift off-brand with every response. It never gets better.
                            </p>
                        );
                    })()}
                    {(() => {
                        const fade = useFadeUp(200); return (
                            <p ref={fade.ref} style={fade.style} className="text-[#f0ede8]/60 max-w-[620px] text-[1.05rem]">
                                Traditional automation (n8n, Zapier) locks you into rigid,
                                deterministic flows — terrible for the messy, judgment-heavy
                                work that makes up 80% of your day. Without a real skill layer,
                                you're leaving enormous productivity on the table — and falling
                                further behind every week.
                            </p>
                        );
                    })()}
                </div>
            </section>

            {/* ── HOW IT WORKS ── */}
            <Section>
                {(() => {
                    const fade = useFadeUp(0); return (
                        <h2 ref={fade.ref} style={fade.style} className="font-['Syne'] text-[2rem] font-black tracking-[-0.03em] text-center mb-12">
                            Three steps to a production-ready skill.
                        </h2>
                    );
                })()}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <StepCard
                        num="01"
                        title="Design your process"
                        desc="Map the ideal step-by-step workflow. Decide where human-in-the-loop checkpoints belong and what reference files the agent needs."
                        delay={0}
                    />
                    <StepCard
                        num="02"
                        title="Build your SKILL.md"
                        desc="Define the name, trigger, goal, tools, step-by-step process, and rules. Keep it clean — move everything extra into reference files."
                        delay={100}
                    />
                    <StepCard
                        num="03"
                        title="Iterate & self-improve"
                        desc="Run the skill, approve good outputs (they auto-save as examples), update rules, and watch quality compound with every use."
                        delay={200}
                    />
                </div>
            </Section>

            {/* ── FREE GIFTS ── */}
            <section className="bg-[#0051ff] px-5 py-[72px]">
                <div className="max-w-[820px] mx-auto">
                    {(() => {
                        const fade = useFadeUp(0); return (
                            <h2 ref={fade.ref} style={fade.style} className="font-['Syne'] text-[1.8rem] font-black tracking-[-0.02em] text-white text-center mb-2">
                                Right now you also get these for free
                            </h2>
                        );
                    })()}
                    {(() => {
                        const fade = useFadeUp(80); return (
                            <p ref={fade.ref} style={fade.style} className="text-white/70 text-center text-[0.93rem] mb-10">
                                Limited time — usually part of the paid AI Accelerator
                            </p>
                        );
                    })()}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <GiftCard icon="📋" tag="🎁 Free gift #1" title="Skill Builder Form" delay={0} />
                        <GiftCard icon="🖼️" tag="🎁 Free gift #2" title="Infographic Skill Template" delay={80} />
                        <GiftCard icon="📝" tag="🎁 Free gift #3" title="Newsletter Writer Skill" delay={160} />
                        <GiftCard icon="🔬" tag="🎁 Free gift #4" title="Sales Research Skill" delay={240} />
                    </div>
                </div>
            </section>

            {/* ── TESTIMONIALS ── */}
            <Section>
                {(() => {
                    const fade = useFadeUp(0); return (
                        <h2 ref={fade.ref} style={fade.style} className="font-['Syne'] text-[2rem] font-black tracking-[-0.03em] text-center mb-10">
                            From people who've shipped real skills.
                        </h2>
                    );
                })()}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <TestimonialCard
                        quote="I built my infographic skill in an afternoon. By the third iteration it was producing on-brand visuals I was proud to post. My team now uses it daily."
                        name="Sarah K."
                        role="Head of Content, SaaS Startup"
                        delay={0}
                    />
                    <TestimonialCard
                        quote="The framework clicked immediately. The part about keeping SKILL.md clean and pushing context into reference files alone improved my outputs 3×."
                        name="Marcus T."
                        role="AI Automation Consultant"
                        delay={100}
                    />
                    <TestimonialCard
                        quote="We onboarded our entire sales team to a custom outreach skill in one week. New reps sound like 5-year veterans from day one."
                        name="Priya N."
                        role="Revenue Operations, B2B Tech"
                        delay={200}
                    />
                </div>
            </Section>

            {/* ── FAQ ── */}
            <section className="bg-[#0d0d12] text-[#f0ede8] px-5 py-20">
                <div className="max-w-[820px] mx-auto">
                    {(() => {
                        const fade = useFadeUp(0); return (
                            <h2 ref={fade.ref} style={fade.style} className="font-['Syne'] text-[2rem] font-black tracking-[-0.03em] text-center text-white mb-10">
                                Quick answers.
                            </h2>
                        );
                    })()}
                    <Accordion type="multiple" className="space-y-2.5">
                        {[
                            {
                                q: "Is this free to use?",
                                a: "Yes. The Skill Builder Form and starter templates are completely free. No email required. The AI Accelerator community with advanced skills and weekly workshops is a paid program.",
                            },
                            {
                                q: "Do I need to know how to code?",
                                a: "No. Skills are built by prompting an AI agent. You describe the process, the tools, and the rules — the agent writes the SKILL.md for you. Code scripts are optional for advanced API integrations.",
                            },
                            {
                                q: "Which platforms do skills work on?",
                                a: "Skills work with Claude Code, Claude Co-work, OpenAI custom GPTs (with adaptation), and Google's agent framework. The SKILL.md format is platform-agnostic.",
                            },
                            {
                                q: "How long does it take to build a good skill?",
                                a: "A basic skill takes 20–30 minutes to build. A great skill takes 3–5 iterations over a few days of real use. Skills are never finished — they compound and self-improve as you use them.",
                            },
                            {
                                q: "Can I share skills with my team?",
                                a: "Yes. Ask Claude to zip the skill folder and send it to teammates. They import it via Settings → Capabilities. You can also deploy via GitHub for version-controlled team updates.",
                            },
                            {
                                q: "What's a plugin vs a skill?",
                                a: "A skill handles one specific process. A plugin bundles multiple skills, commands, agents, and connectors into a shareable package — think of it like a department-specific SaaS module for your AI agent.",
                            },
                        ].map(({ q, a }, i) => (
                            <AccordionItem
                                key={i}
                                value={`faq-${i}`}
                                className="border border-white/10 rounded-lg px-5 data-[state=open]:bg-white/[0.06] transition-colors"
                            >
                                <AccordionTrigger className="font-['Syne'] text-[0.95rem] font-bold text-white hover:no-underline py-4 [&>svg]:text-[#ff3c00]">
                                    {q}
                                </AccordionTrigger>
                                <AccordionContent className="text-[#f0ede8]/60 text-[0.9rem] leading-relaxed pb-4">
                                    {a}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </section>

            {/* ── FINAL CTA ── */}
            <section id="form" className="bg-[#0a0a0f] text-[#f0ede8] px-5 py-[90px] text-center">
                <div className="max-w-[820px] mx-auto">
                    {(() => {
                        const fade = useFadeUp(0); return (
                            <h2
                                ref={fade.ref}
                                style={{ ...fade.style, fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
                                className="font-['Syne'] font-black tracking-[-0.03em] text-white mb-5"
                            >
                                Build your first skill.{" "}
                                <mark className="bg-[#ff3c00] text-white px-2 pb-0.5 rounded not-italic">
                                    Today.
                                </mark>
                            </h2>
                        );
                    })()}
                    {(() => {
                        const fade = useFadeUp(100); return (
                            <p ref={fade.ref} style={fade.style} className="text-[#f0ede8]/50 max-w-[440px] mx-auto mb-9">
                                Use the form below to engineer your skill step-by-step — then
                                copy the output straight into Claude.
                            </p>
                        );
                    })()}
                    {(() => {
                        const fade = useFadeUp(200); return (
                            <div ref={fade.ref} style={fade.style}>
                                <Button
                                    asChild
                                    className="bg-[#f5f3ee] hover:bg-[#e8c84a] text-[#0a0a0f] font-['Syne'] font-bold text-base px-9 py-6 rounded-md transition-all duration-200 hover:-translate-y-0.5"
                                >
                                    <Link href="/skill-builder-form">✨ Open Skill Builder Form</Link>
                                </Button>
                            </div>
                        );
                    })()}
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer className="px-5 py-6 text-center text-[12.5px] text-[#6b6860] border-t border-[#0a0a0f]/10 font-['DM_Mono']">
                © 2026 Skill Engineering Guide · Not affiliated with Anthropic · Built for humans who build with AI
            </footer>
        </div>
    );
}