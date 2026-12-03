/** Small formatting helpers shared by the v1 (original-design) pages. */
export const dur = (min: number) => (min >= 60 ? `${Math.floor(min / 60)}h${min % 60 ? ` ${min % 60}m` : ""}` : `${min}m`);
export const COURSE_ICON: Record<string, string> = { "Software Engineering": "💻", Leadership: "🧭", "Core Competency": "💬" };
