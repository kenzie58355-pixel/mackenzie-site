import Nav from "@/components/Nav";

type Project = {
name: string;
tagline: string;
status: string;
description: string;
impact: string;
tags: string[];
link?: string;
screenshots?: string[];
};

const projects: Project[] = [
{
name: "PawPass",
tagline: "Dog-travel companion app",
status: "In active development",
description:
"Designing and building a cross-platform mobile app (React Native / Expo) that helps pet owners manage international travel logistics \u2014 vaccination records, document expiry tracking, vet visit prep, and community trip-sharing. Implemented Firebase Authentication and Firestore for real-time cloud sync, plus push notifications for document renewal deadlines.",
impact:
"Solo-built a functional cross-platform app from concept through active development, including authentication, cloud sync, and notifications.",
tags: ["React Native", "Expo", "Firebase", "Firestore", "Push Notifications", "Mobile Development"],
},
{
name: "MMAatHome",
tagline: "Fitness content brand & mobile app",
status: "Live \u00b7 App Store submission",
description:
"Founded and built a fitness education brand spanning a structured 30-day ebook program, a companion iOS app with AI-powered pose detection for rep counting, and an AI coaching assistant. Managed content strategy and distribution across five platforms simultaneously, and independently submitted the app to the Apple App Store via EAS CLI.",
impact:
"Took a fitness brand from concept to a submitted iOS app with AI-powered features, built and shipped independently.",
tags: ["Product Development", "iOS", "AI Integration", "Content Strategy", "Brand Building"],
screenshots: ["/mma6.jpeg", "/mma5.png", "/mma4.png", "/mma3.png"],
},
{
name: "Where's Home?",
tagline: "Unified brand website",
status: "Live",
description:
"Designed and built a multi-brand hub website from scratch using Next.js, TypeScript, and custom CSS, deployed via GitHub and Vercel with continuous deployment. Built component by component to unify three separate product lines under one coherent site architecture.",
impact:
"Shipped and deployed a live, production website independently, unifying three product lines into one architecture.",
tags: ["Next.js", "TypeScript", "Vercel", "Web Development"],
link: "https://wheres-home.vercel.app",
},
];

export default function Projects() {
return (
<main>
<Nav active="Projects" />

<section className="bg-paper-card border-t border-line px-[6vw] py-16 md:py-20">
<div className="font-mono text-xs uppercase tracking-wider text-accent mb-4">
Projects
</div>
<h1 className="font-display font-medium text-[clamp(30px,4.5vw,48px)] leading-[1.08] tracking-tight max-w-[18ch]">
Things I&apos;ve Built
</h1>
<p className="mt-5 text-[17px] text-ink-soft max-w-[52ch]">
Independent products, from idea to shipped &mdash; the technical and
strategic work behind them.
</p>
</section>

<section className="px-[6vw] py-16">
<div className="grid md:grid-cols-2 gap-5">
{projects.map((p, i) => (
<div
key={p.name}
className="bg-paper-card border border-line rounded-lg p-6 flex flex-col"
style={{
borderLeft: `4px solid ${i % 2 === 0 ? "#3F5B45" : "#A8432F"}`,
}}
>
<div className="flex justify-between items-start gap-3 mb-2">
<div>
<h3 className="font-display font-medium text-[20px]">
{p.name}
</h3>
<p className="text-ink-soft text-sm mt-1">{p.tagline}</p>
</div>
</div>
{p.screenshots && p.screenshots.length > 0 && (
<div className="mb-4 flex gap-2 overflow-x-auto">
{p.screenshots.map((src, idx) => (
<div
key={src}
className="flex-shrink-0 w-[90px] rounded-lg overflow-hidden border border-line"
>
<img
src={src}
alt={`${p.name} screenshot ${idx + 1}`}
className="w-full block"
/>
</div>
))}
</div>
)}
<div className="font-mono text-[11px] text-accent bg-accent-soft px-2.5 py-1.5 rounded inline-block w-fit mb-4">
{p.status}
</div>
<p className="text-[15px] text-ink-soft mb-4">
{p.description}
</p>
<div className="border-l-2 border-accent pl-3 mb-4">
<p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-1">
Impact
</p>
<p className="text-[13.5px] text-ink-soft">{p.impact}</p>
</div>
<div className="flex flex-wrap gap-2 mb-4">
{p.tags.map((tag) => (
<span
key={tag}
className="font-mono text-[11px] text-ink-soft border border-line px-2.5 py-1 rounded"
>
{tag}
</span>
))}
</div>
{p.link && (
<a
href={p.link}
target="_blank"
rel="noopener noreferrer"
className="font-mono text-[13px] text-accent underline underline-offset-4 w-fit"
>
View Live &rarr;
</a>
)}
</div>
))}
</div>
</section>
</main>
);
}