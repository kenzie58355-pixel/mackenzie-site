"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Role = {
company: string;
title: string;
dates: string;
bullets: string[];
tags: string[];
};

export default function ExperienceCard({
role,
index,
}: {
role: Role;
index: number;
}) {
const [open, setOpen] = useState(false);
const color = index % 2 === 0 ? "#3F5B45" : "#A8432F";
const soft = index % 2 === 0 ? "#DDE5D9" : "#F0DCD4";

return (
<div
className="bg-paper-card border border-line rounded-lg overflow-hidden"
style={{ borderLeft: `4px solid ${color}` }}
>
<button
onClick={() => setOpen(!open)}
className="w-full text-left p-6 flex justify-between items-baseline gap-4 flex-wrap"
>
<div>
<h3 className="font-display font-medium text-[20px]">
{role.company}
</h3>
<p className="text-ink-soft text-sm mt-1">{role.title}</p>
</div>
<div className="flex items-center gap-3">
<div
className="font-mono text-[11px] px-2.5 py-1.5 rounded whitespace-nowrap"
style={{ color, backgroundColor: soft }}
>
{role.dates}
</div>
<motion.span
animate={{ rotate: open ? 180 : 0 }}
transition={{ duration: 0.2 }}
className="text-ink-soft text-sm"
>
&#9662;
</motion.span>
</div>
</button>
<AnimatePresence initial={false}>
{open && (
<motion.div
initial={{ height: 0, opacity: 0 }}
animate={{ height: "auto", opacity: 1 }}
exit={{ height: 0, opacity: 0 }}
transition={{ duration: 0.3, ease: "easeInOut" }}
className="overflow-hidden"
>
<div className="px-6 pb-6">
<ul className="space-y-2 mb-4">
{role.bullets.map((b) => (
<li
key={b}
className="text-[15px] text-ink-soft pl-4 relative before:content-['\2014'] before:absolute before:left-0 before:text-accent"
>
{b}
</li>
))}
</ul>
<div className="flex flex-wrap gap-2">
{role.tags.map((tag) => (
<span
key={tag}
className="font-mono text-[11px] text-ink-soft border border-line px-2.5 py-1 rounded"
>
{tag}
</span>
))}
</div>
</div>
</motion.div>
)}
</AnimatePresence>
</div>
);
}