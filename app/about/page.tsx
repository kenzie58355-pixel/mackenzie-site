import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";

const strengths = [
{ label: "Comfortable with", value: "Ambiguity" },
{ label: "Built for", value: "Remote-first" },
{ label: "Fluent in", value: "Human + Technical" },
{ label: "Track record", value: "Ships independently" },
];

export default function About() {
return (
<main>
<Nav active="About" />

<section className="bg-paper-card border-t border-line px-[6vw] py-16 md:py-20">
<div className="font-mono text-xs uppercase tracking-wider text-accent mb-4">
About
</div>
<h1 className="font-display font-medium text-[clamp(30px,4.5vw,48px)] leading-[1.08] tracking-tight max-w-[16ch]">
The Story So Far
</h1>
<p className="mt-5 text-[17px] text-ink-soft max-w-[52ch]">
I don&apos;t think a career has to fit neatly inside one box. Mine
hasn&apos;t, and I&apos;ve stopped apologizing for that &mdash; it&apos;s
exactly why I&apos;m good at the parts of a job most people find
hardest.
</p>
<p className="mt-4 text-[15px] text-ink font-medium max-w-[52ch]">
Today that shows up as work across behavioral health, education
technology, data support, and independent software projects.
</p>
</section>

<section className="px-[6vw] py-20 grid md:grid-cols-[2fr_1fr] gap-14">
<div className="max-w-[62ch] space-y-5 text-[16px] text-ink-soft">
<p>
It started with psychology, because I wanted to understand
people &mdash; really understand them. How they think, what they
avoid saying, what actually helps when someone is struggling.
That curiosity turned out to be more practical than I expected.
</p>
<p>
It led me into behavioral health, where the stakes were real
and immediate. I sat with people through some of the worst
moments of their lives &mdash; crisis, grief, fear &mdash; and learned
something you can&apos;t get from a textbook: how to stay calm
when someone else can&apos;t, how to listen for what&apos;s
underneath the words, and how to hold steady under pressure
without making it about me.
</p>
<p>
Then I moved into education technology, and I expected the
skills to reset. They didn&apos;t. Troubleshooting a broken
rostering system for a school district turned out to need the
same core instinct as de-escalating a crisis call: stay calm,
find the actual problem instead of the symptom, and communicate
clearly with someone who&apos;s frustrated and just wants it
fixed. The tools changed. The way I work didn&apos;t.
</p>
<p>
Eventually I realized I wasn&apos;t only interested in
understanding systems &mdash; I wanted to change them. That&apos;s
when I started building websites, applications, and
data-driven tools independently, and I&apos;m currently in the
early stages of founding{" "}
<span className="text-ink font-medium">
Infinite Wisdom Sanctuary
</span>
, a mental health nonprofit &mdash; still young, still forming, but
built on the same belief that&apos;s run through everything
else: people deserve spaces that actually see them.
</p>
<p>
What I&apos;m looking for now is a team that needs someone who
can move between the human side of a problem and the technical
side of it without missing a beat &mdash; and who does their best
work with autonomy, not a script. Remote, contract,
project-based, ongoing &mdash; I&apos;m flexible on the shape.
I&apos;m not flexible on doing the work well.
</p>
</div>

<div className="border-l-2 border-accent pl-[18px] font-mono text-[12.5px] text-accent leading-[1.7] self-start">
The through-line isn&apos;t a
<br />
job title. It&apos;s how I
<br />
show up when something
<br />
is broken and someone
<br />
is counting on me to fix it.
</div>
</section>

<section className="px-[6vw] pb-20">
<h2 className="font-display font-medium text-[24px] mb-2">
How I Think
</h2>
<p className="text-ink-soft text-[15px] mb-8">
The same approach, applied across every environment I&apos;ve
worked in.
</p>
<div className="flex flex-col">
{[
{
n: "01",
title: "Understand",
role: "Human behavior",
tags: "Psychology \u00b7 Behavioral health \u00b7 Communication \u00b7 Education",
},
{
n: "02",
title: "Analyze",
role: "Information & patterns",
tags: "Data validation \u00b7 Organization \u00b7 Research \u00b7 Problem solving",
},
{
n: "03",
title: "Design",
role: "Systems & solutions",
tags: "Process improvement \u00b7 Product thinking \u00b7 UX \u00b7 Strategy",
},
{
n: "04",
title: "Build",
role: "Technology",
tags: "Websites \u00b7 Apps \u00b7 Digital products \u00b7 Independent development",
},
{
n: "05",
title: "Execute",
role: "Make it real",
tags: "Remote collaboration \u00b7 Cross-functional communication \u00b7 Ownership",
},
].map((step, i) => (
<div
key={step.n}
className="grid grid-cols-[56px_1fr] gap-5 py-6 border-b dashed-divider last:border-b-0"
style={{
borderLeftWidth: "4px",
borderLeftStyle: "solid",
borderLeftColor: i % 2 === 0 ? "#3F5B45" : "#A8432F",
paddingLeft: "20px",
}}
>
<div
className="font-display text-[26px] font-medium"
style={{ color: i % 2 === 0 ? "#3F5B45" : "#A8432F" }}
>
{step.n}
</div>
<div>
<h3 className="font-display font-medium text-[19px] mb-1">
{step.title}
</h3>
<p className="text-ink-soft text-sm mb-2">{step.role}</p>
<p className="font-mono text-[11.5px] text-ink-soft">
{step.tags}
</p>
</div>
</div>
))}
</div>
</section>

<section className="px-[6vw] pb-20">
<h2 className="font-display font-medium text-[24px] mb-2">
Tools & Platforms
</h2>
<p className="text-ink-soft text-[15px] mb-8">
What I build with and work in day to day.
</p>
<div className="grid sm:grid-cols-3 gap-6">
{[
{
category: "Development & Code",
color: "#3F5B45",
soft: "#DDE5D9",
tools: ["VS Code", "PowerShell", "Git & GitHub", "Node.js / npm", "React Native & Expo", "Next.js", "Firebase"],
},
{
category: "Cloud & Platforms",
color: "#A8432F",
soft: "#F0DCD4",
tools: ["Vercel", "Salesforce", "Apple (iOS / macOS)", "Windows"],
},
{
category: "Productivity & Comms",
color: "#3F5B45",
soft: "#DDE5D9",
tools: ["Google Workspace", "Slack", "Zoom", "Microsoft Office"],
},
].map((group) => (
<div
key={group.category}
className="bg-paper-card border border-line rounded-lg p-5"
style={{ borderTop: `3px solid ${group.color}` }}
>
<h3
className="font-mono text-[11px] uppercase tracking-wider mb-3"
style={{ color: group.color }}
>
{group.category}
</h3>
<div className="flex flex-wrap gap-2">
{group.tools.map((tool) => (
<span
key={tool}
className="font-mono text-[11.5px] px-2.5 py-1.5 rounded"
style={{ backgroundColor: group.soft, color: group.color }}
>
{tool}
</span>
))}
</div>
</div>
))}
</div>
</section>

<section className="px-[6vw] pb-20">
<div className="bg-paper-card border border-line rounded-lg p-6 grid sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4">
{strengths.map((s) => (
<div key={s.value}>
<div className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
{s.label}
</div>
<div className="font-display text-[17px] mt-1">{s.value}</div>
</div>
))}
</div>
</section>

<section className="px-[6vw] pb-24">
<h2 className="font-display font-medium text-[24px] mb-4">
Beyond Work
</h2>
<p className="text-[16px] text-ink-soft max-w-[62ch]">
Outside of the job hunt and day-to-day work, I&apos;m usually
planning the next project, building something independently, or
figuring out how to make remote work sustainable across
different environments and time zones. Curiosity, adaptability,
and discipline show up the same way whether I&apos;m debugging
code or adjusting to a new country &mdash; I move a lot, and I still
show up on time.
</p>
</section>
</main>
);
}