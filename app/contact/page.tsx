import Nav from "@/components/Nav";
import { SITE } from "@/lib/site";

const links = [
{ label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
{ label: "LinkedIn", value: SITE.linkedin.replace("https://www.", "").replace("https://", ""), href: SITE.linkedin },
{ label: "Résumé", value: "Download PDF", href: SITE.resume },
];

export default function Contact() {
return (
<main>
<Nav active="Contact" />

<section className="bg-paper-card border-t border-line px-[6vw] py-16 md:py-24">
<div className="font-mono text-xs uppercase tracking-wider text-accent mb-4">
Contact
</div>
<h1 className="font-display font-medium text-[clamp(32px,4.5vw,50px)] leading-[1.08] tracking-tight max-w-[18ch]">
Let&apos;s Build Something Useful.
</h1>
<p className="mt-5 text-[17px] text-ink-soft max-w-[52ch]">
I&apos;m open to remote and contract roles across behavioral
health, psychology, data, operations, product, and technology &mdash;
wherever people, information, and systems intersect.
</p>
</section>

<section className="px-[6vw] py-20">
<div className="border border-line rounded-lg divide-y divide-line max-w-[520px]">
{links.map((l) => (
<a
key={l.label}
href={l.href}
target={l.href.startsWith("http") ? "_blank" : undefined}
rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
className="flex justify-between items-center px-6 py-5 hover:bg-paper-card transition-colors"
>
<span className="font-mono text-xs uppercase tracking-wider text-ink-soft">
{l.label}
</span>
<span className="text-[15px] text-ink font-medium">
{l.value} &rarr;
</span>
</a>
))}
</div>

<div className="mt-10 max-w-[520px] font-mono text-[12px] text-ink-soft border-l-2 border-accent pl-4">
Based in Dallas, TX &mdash; relocating internationally, available any
time zone. Currently part-time across two contract roles
(~10&ndash;20 hrs/week each), actively looking for a primary remote
position.
</div>
</section>
</main>
);
}