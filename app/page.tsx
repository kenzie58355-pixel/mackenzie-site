import Nav from "@/components/Nav";
import Link from "next/link";
import { SITE } from "@/lib/site";

const stats = [
{ label: "Seeking", value: "Behavioral Health · Remote" },
{ label: "Base", value: "Dallas, TX (Relocating)" },
{ label: "Eligibility", value: "US Citizen" },
{ label: "Availability", value: "Any Time Zone" },
{ label: "Hours", value: "Part-time, ~10–20/role" },
];

const recentExperience = [
{
company: "Amplify Education",
role: "Education Support Analyst",
dates: "MAY 2026 — PRESENT",
},
{
company: "Gaggle ReachOut",
role: "Remote Crisis Counselor",
dates: "MAY — AUG 2026",
},
{
company: "English Teacher",
role: "Thailand — International Education",
dates: "EARLIER",
},
];

export default function Home() {
return (
<main>
<Nav active="Home" />

{/* Hero */}
<section className="bg-paper-card border-t border-line px-[6vw] py-16 md:py-20 relative overflow-hidden grid md:grid-cols-[1.4fr_1fr] gap-12 items-start">
<div>
<div className="font-mono text-xs uppercase tracking-wider text-accent mb-4">
People · Data · Systems · Technology
</div>
<h1 className="font-display font-semibold text-[clamp(36px,6vw,60px)] leading-[1.03] tracking-tight max-w-[14ch]">
<span className="text-ink">Mackenzie</span>{" "}
<span className="italic font-normal text-accent">Peterson</span>
</h1>
<p className="mt-6 text-[18px] text-ink-soft max-w-[48ch]">
I work where <span className="mark-highlight text-ink font-medium">people</span>,{" "}
<span className="mark-highlight text-ink font-medium">data</span>, and{" "}
<span className="mark-highlight text-ink font-medium">systems</span> meet.
Psychology-trained, data-minded, and technically self-directed —
I figure out what&apos;s actually happening, find the pattern in
it, and build something that makes it work better.
</p>

<div className="mt-7 flex gap-2.5 flex-wrap">
<span className="font-mono text-[11px] tracking-wide px-3.5 py-2 rounded-full border border-line bg-paper text-ink-soft">
→ Behavioral Health
</span>
<span className="font-mono text-[11px] tracking-wide px-3.5 py-2 rounded-full border border-line bg-paper text-ink-soft">
→ EdTech
</span>
<span className="font-mono text-[11px] tracking-wide px-3.5 py-2 rounded-full border border-line bg-paper text-ink-soft">
→ Remote Operations
</span>
</div>

<div className="mt-8 flex gap-3.5 flex-wrap">
<a
href={SITE.resume}
className="font-mono text-[13px] px-5 py-3 rounded border border-ink bg-ink text-paper-card"
>
Download Résumé
</a>
<a
href={SITE.linkedin}
target="_blank"
rel="noopener noreferrer"
className="font-mono text-[13px] px-5 py-3 rounded border border-ink text-ink"
>
LinkedIn ↗
</a>
<Link
href="/projects"
className="font-mono text-[13px] px-5 py-3 rounded border border-ink text-ink"
>
See What I&apos;ve Built
</Link>
</div>
</div>

{/* photo-clip element with translucent label strip */}
<div className="relative self-start mt-2 max-w-[280px] md:max-w-none mx-auto md:mx-0">
<span className="absolute -top-3 -left-2 bg-accent text-paper-card font-mono text-[10px] tracking-wider px-2.5 py-1 rounded z-20 -rotate-3">
FILE 001
</span>
<div className="relative bg-white border border-line p-3.5 pb-11 rotate-[2.5deg] shadow-[0_14px_30px_-12px_rgba(36,35,32,0.35)]">
<svg
viewBox="0 0 24 40"
className="absolute -top-5 left-6 w-[30px] h-[50px] -rotate-[8deg] z-10"
fill="none"
>
<path
d="M6 10 V28 a6 6 0 0 0 12 0 V8 a4 4 0 0 0-8 0 V26"
stroke="#8a8578"
strokeWidth="2.4"
strokeLinecap="round"
/>
</svg>
<div className="relative">
<img
src="/headshot.jpg"
alt="Mackenzie Peterson"
className="w-full aspect-[4/5] object-cover"
/>
<div className="absolute bottom-0 left-0 right-0 bg-ink py-2.5 px-2">
<div className="flex flex-col gap-[3px] items-center">
{["PSYCHOLOGY", "DATA", "SYSTEMS", "BUILDING"].map((w) => (
<span
key={w}
className="font-mono text-[9px] tracking-[0.15em] text-paper-card"
>
{w}
</span>
))}
</div>
</div>
</div>
<div
className="absolute bottom-3 left-3.5 right-3.5 text-center text-ink-soft text-[19px]"
style={{ fontFamily: "var(--font-caveat)" }}
>
M. Peterson — current
</div>
</div>
</div>

{/* stats card */}
<div className="relative bg-paper border border-line rounded-lg p-6 self-start md:col-span-2 max-w-[420px]">
<span className="absolute -top-[11px] left-5 bg-accent text-paper-card font-mono text-[10px] tracking-wider px-2 py-[3px] rounded">
AT A GLANCE
</span>
<ul>
{stats.map((s) => (
<li
key={s.label}
className="flex justify-between py-2.5 dashed-divider last:border-b-0 text-[13px]"
>
<span className="text-ink-soft">{s.label}</span>
<span className="font-mono font-medium">{s.value}</span>
</li>
))}
</ul>
</div>

{/* Let's Talk stamp — confident CTA, not a LinkedIn badge */}
<Link
href="/contact"
className="hidden md:flex absolute top-14 right-[8vw] w-[110px] h-[110px] rounded-full border-[3px] border-[#A8432F] items-center justify-center text-center -rotate-[14deg] opacity-90 hover:opacity-100 hover:scale-105 transition-all z-10"
>
<span className="font-mono font-bold text-[12px] tracking-wider text-[#A8432F] leading-[1.5]">
LET&apos;S
<br />
TALK
<br />
→
</span>
</Link>
</section>

{/* Visual arc strip — fills space with information, not more text */}
<section className="px-[6vw] py-12 border-b border-line">
<div className="flex items-center gap-2 flex-wrap font-mono text-[13px] text-accent">
<span className="bg-accent-soft px-3 py-1.5 rounded">Psychology</span>
<span className="text-line">→</span>
<span className="bg-accent-soft px-3 py-1.5 rounded">People</span>
<span className="text-line">→</span>
<span className="bg-accent-soft px-3 py-1.5 rounded">Systems</span>
<span className="text-line">→</span>
<span className="bg-accent-soft px-3 py-1.5 rounded">Data</span>
<span className="text-line">→</span>
<span className="bg-accent-soft px-3 py-1.5 rounded">Technology</span>
</div>
</section>

{/* About teaser */}
<section className="px-[6vw] py-20 grid md:grid-cols-[2fr_1fr] gap-14">
<div>
<h2 className="font-display font-semibold text-[30px] mb-6">
My Story
</h2>
<p className="text-[16px] text-ink-soft max-w-[62ch] mb-4">
My path started with psychology — wanting to understand how
people think, communicate, and heal. That led into behavioral
health, where I learned to stay calm under pressure and support
people through crisis.
</p>
<p className="text-[16px] text-ink-soft max-w-[62ch] mb-4">
From there I moved into education technology: instead of
navigating emotional problems, I began navigating technical
ones — data validation, platform troubleshooting, cross-team
collaboration to fix what&apos;s broken.
</p>
<Link
href="/about"
className="font-mono text-[13px] text-accent underline underline-offset-4"
>
Read the full story →
</Link>
</div>
<div className="border-l-2 border-accent pl-[18px] font-mono text-[12.5px] text-accent leading-[1.7] self-start">
Case notes from the field —
<br />
trauma-informed communication
<br />
doesn&apos;t stop mattering just
<br />
because the problem is technical.
</div>
</section>

{/* Experience preview */}
<section className="px-[6vw] pb-20">
<h2 className="font-display font-semibold text-[30px] mb-7">
Recent Experience
</h2>
{recentExperience.map((job, i) => (
<div
key={job.company}
className="bg-paper-card border border-line rounded-lg px-6 py-5 mb-3.5 flex justify-between items-baseline gap-5 flex-wrap"
style={{
borderLeft: `4px solid ${i % 2 === 0 ? "#3F5B45" : "#A8432F"}`,
}}
>
<div>
<h3 className="font-display font-medium text-[19px]">
{job.company}
</h3>
<p className="text-ink-soft text-sm mt-1">{job.role}</p>
</div>
<div
className="font-mono text-[11px] px-2.5 py-1.5 rounded whitespace-nowrap"
style={{
color: i % 2 === 0 ? "#3F5B45" : "#A8432F",
backgroundColor: i % 2 === 0 ? "#DDE5D9" : "#F0DCD4",
}}
>
{job.dates}
</div>
</div>
))}
<Link
href="/experience"
className="font-mono text-[13px] text-accent underline underline-offset-4"
>
View full experience →
</Link>
</section>
</main>
);
}