// Replace each href / handle with your real profile.
export type Social = { name: string; href: string; handle: string };

export const social: Social[] = [
  { name: "Instagram", href: "#", handle: "@your-handle" },
  { name: "LinkedIn", href: "#", handle: "/in/your-handle" },
  { name: "GitHub", href: "#", handle: "@your-handle" },
  { name: "YouTube", href: "#", handle: "@your-handle" },
];

export const linkedin = social.find((s) => s.name === "LinkedIn")!;
