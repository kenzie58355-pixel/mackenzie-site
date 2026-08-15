import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import ExperienceCard from "@/components/ExperienceCard";

type Role = {
company: string;
title: string;
dates: string;
bullets: string[];
tags: string[];
};

const roles: Role[] = [
{
company: "Independent",
title: "Web, Data & App Developer",
dates: "ONGOING",
bullets: [
"Design and build websites, tools, and applications independently, from concept through launch \u2014 resulting in three shipped products (a mobile app submitted to the App Store, a live production website, and an in-development app).",
"Write and troubleshoot code to create functional products and custom solutions around real user needs.",
"Work with structured and unstructured data \u2014 organizing, cleaning, analyzing, and presenting it clearly.",
"Learn new languages, frameworks, and platforms independently as projects require them.",
],
tags: ["Web Development", "Data", "Self-Directed", "Problem Solving"],
},
{
company: "Amplify Education",
title: "Education Support Analyst",
dates: "MAY 2026 \u2014 SEP 2026 \u00b7 CONTRACT",
bullets: [
"Investigate technical and operational issues across multiple digital learning platforms for school districts nationwide, resolving cases to keep classroom systems running without disruption.",
"Perform data validation and quality assurance to maintain accurate student and educator records.",
"Troubleshoot account provisioning, rostering, licensing, and platform access.",
"Collaborate with engineers, product teams, and customer success managers to resolve escalated issues.",
],
tags: ["EdTech", "Salesforce", "Data Validation", "Troubleshooting"],
},
{
company: "Dominique Nock / The UGC Me Club",
title: "Social Media Manager & Marketing Coordinator",
dates: "SUMMER 2025 \u00b7 ~6 MONTHS",
bullets: [
"Managed cross-platform content strategy, scheduling, and community growth for a personal brand and affiliated nonprofit.",
"Planned and coordinated marketing campaigns and content calendars to grow audience engagement and brand consistency.",
"Supported nonprofit-related communications, promotional materials, and community outreach.",
"Collaborated directly with the founder on brand voice, content planning, and growth strategy.",
],
tags: ["Social Media Strategy", "Marketing", "Content Planning", "Brand Management"],
},
{
company: "Gaggle / ReachOut",
title: "Virtual Crisis Counselor",
dates: "MAY 2026 \u2014 AUG 2026 \u00b7 REMOTE",
bullets: [
"Provided real-time support to individuals experiencing emotional distress, using active listening and de-escalation to keep situations safe.",
"Assessed situations and identified appropriate safety and support needs.",
"Maintained composure and professionalism through high-intensity conversations.",
"Documented interactions accurately while maintaining strict confidentiality.",
],
tags: ["Crisis Intervention", "Risk Assessment", "Documentation", "Remote"],
},
{
company: "The Trevor Project",
title: "Crisis Line Counselor",
dates: "JAN 2023 \u2014 PRESENT \u00b7 REMOTE",
bullets: [
"Provide real-time crisis support by phone and chat to individuals in distress, sustaining the role for over two years.",
"Apply safety planning, crisis intervention, and de-escalation techniques under pressure.",
"Communicate effectively across diverse backgrounds and circumstances.",
"Maintain confidentiality and follow established crisis-support protocols.",
],
tags: ["Crisis Support", "Safety Planning", "Communication"],
},
{
company: "Discovery Behavioral Health",
title: "Group Facilitator, Behavioral Health",
dates: "JUL 2025 \u2014 DEC 2025",
bullets: [
"Facilitated therapeutic groups of 8\u201315 clients experiencing mood and anxiety disorders, maintaining consistent engagement across sessions.",
"Provided crisis intervention and de-escalation using trauma-informed approaches.",
"Documented client progress and safety assessments in EHR systems.",
"Collaborated with therapists, psychiatrists, and case managers on multidisciplinary care.",
],
tags: ["Group Facilitation", "EHR Documentation", "Trauma-Informed Care"],
},
{
company: "ApplePie English",
title: "Virtual English Teacher",
dates: "MAY 2026 \u2014 PRESENT \u00b7 REMOTE",
bullets: [
"Provide English instruction to students through online learning platforms, adapting lessons to keep engagement high across skill levels.",
"Adapt lessons and communication to individual student needs and levels.",
"Maintain engagement in a fully remote, cross-cultural classroom environment.",
],
tags: ["Remote Teaching", "Adaptability", "Cross-Cultural Communication", "~10-20 hrs/week"],
},
{
company: "Sine Education",
title: "English Teacher \u2014 Thailand",
dates: "MAY 2025 \u2014 OCT 2025",
bullets: [
"Taught English in a classroom setting to students across a range of learning levels.",
"Managed classroom behavior and built an inclusive learning environment.",
"Communicated with students, teachers, and staff across cultural and language differences.",
"Adapted quickly to a new educational system and international work environment \u2014 a pattern that now defines how I approach any new role.",
],
tags: ["Classroom Teaching", "International", "Adaptability"],
},
];

const additional = [
{ role: "Visitation Writer & Moderator", org: "Unity Visitation", dates: "Dec 2023 \u2013 Jul 2025" },
{ role: "Direct Support Specialist", org: "SPAG Support Services", dates: "Jan 2023 \u2013 Jun 2024" },
{ role: "Residential Support Staff", org: "Hidden Cove Residential Center", dates: "Jan \u2013 Aug 2024" },
{ role: "Big Brother Big Sister Mentor", org: "Big Brothers Big Sisters", dates: "Dec 2024 \u2013 Present" },
{ role: "Preschool Basketball Coach", org: "Youth Basketball Program", dates: "Dec 2025 \u2013 Mar 2026" },
{ role: "Collegiate Wrestler", org: "Texas Woman's University", dates: "First TWU Nationals qualifier" },
];

export default function Experience() {
return (
<main>
<Nav active="Experience" />

<section className="bg-paper-card border-t border-line px-[6vw] py-16 md:py-20">
<div className="font-mono text-xs uppercase tracking-wider text-accent mb-4">
Experience
</div>
<h1 className="font-display font-medium text-[clamp(30px,4.5vw,48px)] leading-[1.08] tracking-tight max-w-[16ch]">
Where I&apos;ve Put This to Work
</h1>
<p className="mt-5 text-[17px] text-ink-soft max-w-[52ch]">
A mix of behavioral health, education, and independent technical
work &mdash; different environments, the same core skill set. Tap any
role to see the details.
</p>
</section>

<section className="px-[6vw] py-16">
<div className="flex flex-col gap-5">
{roles.map((role, i) => (
<Reveal key={role.company + role.title} delay={i * 0.06}>
<ExperienceCard role={role} index={i} />
</Reveal>
))}
</div>
</section>

<section className="px-[6vw] pb-24">
<h2 className="font-display font-medium text-[22px] mb-5">
Additional Experience
</h2>
<div className="border border-line rounded-lg divide-y divide-line">
{additional.map((a) => (
<div
key={a.role}
className="flex justify-between items-baseline gap-4 flex-wrap px-5 py-3.5"
>
<div>
<span className="text-[15px] text-ink">{a.role}</span>
<span className="text-[14px] text-ink-soft"> &mdash; {a.org}</span>
</div>
<span className="font-mono text-[11px] text-ink-soft whitespace-nowrap">
{a.dates}
</span>
</div>
))}
</div>
</section>
</main>
);
}