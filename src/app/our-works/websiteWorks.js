import { WORKS } from "../ui-ux/lib/data";

// Reuse the approved project links and local screenshots from the UI/UX page.
const projects = [
  ["Asha Education", "Education"],
  ["Aurex Builders", "Real estate"],
  ["CIDBI", "Real estate"],
  ["Abe Services", "Study abroad"],
  ["RecruitNet", "Recruitment"],
  ["AlphaArc", "Study abroad"],
  ["Abe Education", "Education"],
  ["Hermes EV", "Electric vehicles"],
  ["Hybermach", "Industrial equipment"],
  ["Classic Homes", "Real estate"],
  ["Classic Insides", "Interior design"],
];

export const websiteWorks = projects.map(([name, category]) => {
  const project = WORKS.find((work) => work.name === name);
  return { ...project, category, domain: new URL(project.href).hostname.replace(/^www\./, "") };
});
