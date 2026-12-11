// Replace each href / handle with your real profile.
export type Social = { name: string; href: string; handle: string };

export const social: Social[] = [
  { name: "Instagram", href: "https://www.instagram.com/kg.13.12/", handle: "@kg.13.12" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/keyur-gohil-13122k", handle: "/in/keyur-gohil-13122k" },
  { name: "GitHub", href: "https://github.com/keyurgohil13", handle: "@keyurgohil13" },
  { name: "YouTube", href: "#", handle: "@your-handle" },
];

export const linkedin = social.find((s) => s.name === "LinkedIn")!;
