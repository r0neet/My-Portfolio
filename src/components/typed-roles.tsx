"use client";
import { useEffect, useState } from "react";

const ROLES = [
  "Data Engineer",
  "Kafka wrangler",
  "Full-Stack Builder",
  "Query-plan whisperer",
  "Beginner photographer",
];

// Types a role, pauses, deletes it, moves to the next
export default function TypedRoles() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = ROLES[roleIndex];
    let delay = deleting ? 35 : 70;
    if (!deleting && text === full) delay = 1800;
    if (deleting && text === "") delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === full) return setDeleting(true);
      if (deleting && text === "") {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % ROLES.length);
        return;
      }
      setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, roleIndex]);

  return (
    <span className="font-mono">
      <span className="text-gray-500" aria-hidden>&gt; </span>
      <span className="text-gray-100" aria-hidden>{text}</span>
      <span className="inline-block w-[0.55em] h-[1.05em] -mb-[0.15em] ml-0.5 bg-blue-400 animate-pulse" aria-hidden />
      {/* Screen readers get the full list instead of the animation */}
      <span className="sr-only">{ROLES.join(", ")}</span>
    </span>
  );
}
