import Link from "next/link";

const links = [
{ href: "/", label: "Home" },
{ href: "/about", label: "About" },
{ href: "/experience", label: "Experience" },
{ href: "/projects", label: "Projects" },
{ href: "/contact", label: "Contact" },
];

export default function Nav({ active }: { active: string }) {
return (
<nav className="flex gap-[2px] px-[6vw] pt-6 overflow-x-auto">
{links.map((link) => (
<Link
key={link.href}
href={link.href}
className={`whitespace-nowrap font-mono text-xs uppercase tracking-wider px-4 py-2.5 rounded-t-md border border-b-0 ${
active === link.label
? "bg-ink text-paper-card border-ink"
: "bg-paper-card text-ink-soft border-line"
}`}
>
{link.label}
</Link>
))}
</nav>
);
}
