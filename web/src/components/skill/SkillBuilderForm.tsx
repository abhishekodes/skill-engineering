// SkillBuilderForm.jsx
'use client'
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Alert, AlertDescription } from "@/components/ui/alert";

import { API_ROUTES } from "@/lib/api-config";

// ── ZOD SCHEMA ─────────────────────────────────────────────────────────────
const skillSchema = z.object({
    name: z
        .string()
        .min(3, "Skill name must be at least 3 characters")
        .max(60, "Keep the name under 60 characters")
        .regex(/^[a-zA-Z0-9\s\-_]+$/, "Only letters, numbers, spaces, hyphens, and underscores"),
    triggerPhrase: z
        .string()
        .min(10, "Describe when the agent should trigger this skill")
        .max(200, "Keep it concise"),
    platform: z.enum(["claude_code", "claude_cowork", "openai", "google", "other"]),
    goal: z
        .string()
        .min(20, "Define the skill's goal clearly")
        .max(1000, "Keep the goal focused"),
});

type SkillFormData = z.infer<typeof skillSchema>;

// ── PLATFORM LABELS ────────────────────────────────────────────────────────
const platformLabels: Record<string, string> = {
    claude_code: "Claude Code",
    claude_cowork: "Claude Co-work",
    openai: "OpenAI / ChatGPT",
    google: "Google Gemini",
    other: "Other",
};

// ── SKILL.MD GENERATOR ─────────────────────────────────────────────────────
function generateSkillMd(data: any): string {
    const steps = data.steps
        ?.map(
            (s: any, i: number) => `### Step ${i + 1}: ${s.title}
${s.description}
- **Human-in-the-loop**: ${s.humanInLoop ? `Yes (${s.humanInLoopType.replace("_", " ")})` : "No"}
- **Reference file**: ${s.referenceFile || "None"}
- **Expected output**: ${s.expectedOutput}`
        )
        .join("\n\n") || "No steps defined.";

    const refs =
        data.referenceFiles && data.referenceFiles.length > 0
            ? data.referenceFiles
                .map((f: any) => `- \`${f.name}\` [${f.type}]: ${f.description}`)
                .join("\n")
            : "None";

    return `---
name: ${data.name}
description: >
  Triggered when: ${data.triggerPhrase}
platform: ${platformLabels[data.platform] ?? data.platform}
---

# ${data.name}

## Goal
${data.goal}

## Tools & Connectors
${data.tools || "None specified"}
${data.mcpConnectors ? `\n**MCP Connectors**: ${data.mcpConnectors}` : ""}

## Process

${steps}

## Reference Files
${refs}

## Rules
${data.rules || "None specified"}

## Output
- Format: ${data.outputFormat}
- Multiple variations: ${data.multipleVariations ? "Yes" : "No"}

## Self-Improvement
${data.selfImproving ? `Enabled. ${data.selfImprovingNote || "Update rules when user flags recurring issues."}` : "Disabled"}
`;
}

// ── MAIN COMPONENT ─────────────────────────────────────────────────────────
export default function SkillBuilderForm() {
    const [submitted, setSubmitted] = useState(false);
    const [generatedMd, setGeneratedMd] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [copied, setCopied] = useState(false);

    const form = useForm<SkillFormData>({
        resolver: zodResolver(skillSchema),
        defaultValues: {
            name: "",
            triggerPhrase: "",
            platform: "claude_code",
            goal: "",
        },
        mode: "onChange",
    });

    const { name, goal, triggerPhrase } = form.watch();

    async function onAiGenerate() {
        const isValid = await form.trigger(["name", "goal", "triggerPhrase"]);
        if (!isValid) return;

        setIsGenerating(true);
        try {
            const response = await fetch(API_ROUTES.GENERATE_SKILL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, goal, triggerPhrase }),
            });

            if (!response.ok) throw new Error("Failed to generate skill");

            const data = await response.json();
            setGeneratedMd(generateSkillMd(data));
            setSubmitted(true);
            window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (error) {
            console.error("AI Generation error:", error);
            alert("Failed to generate skill with AI. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    }

    const onCopyMd = () => {
        navigator.clipboard.writeText(generatedMd);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // ── OUTPUT VIEW ───────────────────────────────────────────────────────────
    if (submitted) {
        return (
            <div className="min-h-screen bg-[#f5f3ee] py-12 px-4 font-['DM_Sans']">
                <div className="max-w-2xl mx-auto">
                    <div className="mb-6 flex items-center justify-between">
                        <Badge className="bg-green-600 text-white px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold">
                            ✅ Skill Generated
                        </Badge>
                        <div className="flex items-center gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setSubmitted(false)}
                                className="border-[#0a0a0f] text-[#0a0a0f] hover:bg-[#0a0a0f] hover:text-white transition-all"
                            >
                                ← Back
                            </Button>
                            <Button
                                size="sm"
                                onClick={onCopyMd}
                                className="bg-[#0a0a0f] text-white hover:bg-[#ff3c00] transition-all"
                            >
                                {copied ? "Copied!" : "Copy MD"}
                            </Button>
                        </div>
                    </div>

                    <Card className="border-2 border-[#0a0a0f] overflow-hidden shadow-[8px_8px_0px_0px_rgba(10,10,15,1)]">
                        <CardHeader className="bg-[#0a0a0f] text-white p-6 border-b-2 border-white/10">
                            <CardTitle className="font-['Syne'] text-xl font-bold tracking-tight">📄 SKILL.md — Output</CardTitle>
                            <CardDescription className="text-gray-400 text-xs mt-1">
                                Save this into your skill folder or paste it when prompting Claude.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0 bg-white max-h-[500px] overflow-y-auto">
                            <pre className="text-[0.8rem] leading-relaxed p-8 overflow-x-auto font-['DM_Mono'] text-[#0a0a0f] whitespace-pre-wrap">
                                {generatedMd}
                            </pre>
                        </CardContent>
                    </Card>

                    <Alert className="mt-8 border-[#0051ff] bg-[#0051ff]/5 p-6 rounded-xl border-2">
                        <AlertDescription className="text-sm text-[#0a0a0f] leading-relaxed">
                            <strong className="block mb-2 text-[#0051ff] font-['Syne'] uppercase text-xs tracking-widest">
                                Next steps:
                            </strong>
                            Save this as{" "}
                            <code className="bg-white border rounded px-1.5 py-0.5 font-['DM_Mono']">SKILL.md</code> in a
                            folder named after your skill. Add your reference files to the same folder. Then tell Claude:{" "}
                            <em>"Import this skill folder and add it to my library."</em>
                        </AlertDescription>
                    </Alert>
                </div>
            </div>
        );
    }

    // ── FORM VIEW ─────────────────────────────────────────────────────────────
    return (
        <div className="min-h-screen bg-[#f5f3ee] py-12 px-4 font-['DM_Sans']" id="skill-form">
            <div className="max-w-2xl mx-auto">

                {/* HEADER */}
                <div className="mb-10 text-center">
                    <Badge className="mb-4 bg-[#0a0a0f] text-white font-['DM_Mono'] text-[10px] px-3 py-1 rounded-full uppercase tracking-widest">
                        Skill Builder · 2026
                    </Badge>
                    <h1 className="text-5xl font-black tracking-tight text-[#0a0a0f] mb-3 leading-none" style={{ fontFamily: "Syne, sans-serif" }}>
                        Engineer Your Skill
                    </h1>
                    <p className="text-[#6b6860] text-lg max-w-md mx-auto">
                        Transform documentation into production-ready{" "}
                        <code className="bg-white border-2 border-[#0a0a0f]/10 rounded-md px-1.5 font-['DM_Mono'] text-sm">
                            SKILL.md
                        </code>.
                    </p>
                </div>

                {/* FORM */}
                <Form {...form}>
                    <form onSubmit={(e) => { e.preventDefault(); onAiGenerate(); }} className="space-y-8">
                        <Card className="border-2 border-[#0a0a0f] shadow-[8px_8px_0px_0px_rgba(10,10,15,0.05)] overflow-hidden">
                            <CardHeader className="p-8 border-b-2 border-[#0a0a0f]/5">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[#ff3c00] text-white flex items-center justify-center font-['Syne'] text-xl font-bold italic">
                                        AI
                                    </div>
                                    <div>
                                        <CardTitle className="text-2xl font-['Syne'] font-bold">AI Skill Blueprint</CardTitle>
                                        <CardDescription className="text-sm mt-1">
                                            Provide the core details and let AI architect the full skill.
                                        </CardDescription>
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="p-8 space-y-8">
                                <FormField control={form.control} name="name" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#0a0a0f] font-bold tracking-tight text-base">
                                            Skill Name <span className="text-[#ff3c00]">*</span>
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="e.g. Infographic-Generator"
                                                {...field}
                                                className="h-14 border-2 border-[#0a0a0f]/10 focus:border-[#ff3c00] focus:ring-0 transition-all text-lg px-6 rounded-2xl"
                                            />
                                        </FormControl>
                                        <FormDescription className="text-xs text-[#6b6860]">A unique name for your skill folder.</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )} />

                                <FormField control={form.control} name="triggerPhrase" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#0a0a0f] font-bold tracking-tight text-base">
                                            Activation Phrase <span className="text-[#ff3c00]">*</span>
                                        </FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="e.g. Triggered when the user wants to generate a visual infographic from data..."
                                                {...field}
                                                rows={3}
                                                className="border-2 border-[#0a0a0f]/10 focus:border-[#ff3c00] focus:ring-0 transition-all text-lg p-6 rounded-2xl resize-none"
                                            />
                                        </FormControl>
                                        <FormDescription className="text-xs text-[#6b6860]">When should Claude use this skill?</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )} />

                                <FormField control={form.control} name="goal" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#0a0a0f] font-bold tracking-tight text-base">
                                            Main Objective <span className="text-[#ff3c00]">*</span>
                                        </FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="e.g. To architect premium, high-converting infographics that simplify complex data points..."
                                                {...field}
                                                rows={4}
                                                className="border-2 border-[#0a0a0f]/10 focus:border-[#ff3c00] focus:ring-0 transition-all text-lg p-6 rounded-2xl resize-none"
                                            />
                                        </FormControl>
                                        <FormDescription className="text-xs text-[#6b6860]">What is the ultimate result of this skill?</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )} />

                                <FormField control={form.control} name="platform" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#0a0a0f] font-bold tracking-tight text-base">
                                            Target Platform <span className="text-[#ff3c00]">*</span>
                                        </FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger className="h-14 border-2 border-[#0a0a0f]/10 focus:border-[#ff3c00] rounded-2xl px-6 text-lg">
                                                    <SelectValue placeholder="Select platform" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent className="border-2 border-[#0a0a0f] rounded-2xl">
                                                <SelectItem value="claude_code">Claude Code</SelectItem>
                                                <SelectItem value="claude_cowork">Claude Co-work</SelectItem>
                                                <SelectItem value="openai">OpenAI / ChatGPT</SelectItem>
                                                <SelectItem value="google">Google Gemini</SelectItem>
                                                <SelectItem value="other">Other</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                            </CardContent>
                        </Card>

                        <Button
                            type="submit"
                            disabled={isGenerating}
                            className="w-full bg-[#ff3c00] hover:bg-[#0a0a0f] text-white font-['Syne'] font-black text-xl py-8 rounded-2xl transition-all shadow-[8px_8px_0px_0px_rgba(255,60,0,0.2)] active:translate-x-1 active:translate-y-1 active:shadow-none flex items-center justify-center gap-4"
                        >
                            {isGenerating ? <Loader2 className="w-8 h-8 animate-spin" /> : <Sparkles className="w-8 h-8" />}
                            {isGenerating ? "ARCHITECTING SKILL..." : "GENERATE PRODUCTION SKILL.MD"}
                        </Button>
                    </form>
                </Form>

                <p className="text-center text-[10px] text-[#0a0a0f]/20 mt-12 font-['DM_Mono'] uppercase tracking-widest">
                    Local processing · No data shared · Private Blueprinting
                </p>
            </div>
        </div>
    );
}