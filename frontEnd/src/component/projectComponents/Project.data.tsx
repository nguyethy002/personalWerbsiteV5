import {
  ApheleiaImage,
  JamaImage,
  StockwiseImage,
  TrumpImage,
  AnimeImage,
} from "../../assets";

export type ProjectItem = {
  title: string;
  summary: string;
  tags: string[];
  image: string;
  href?: string; // live site; leave out when there isn't one
  status?: string; // shown instead of a link, e.g. "Private"
};

export const mainProjectList: ProjectItem[] = [
  {
    title: "Apheleia",
    summary:
      "Websites for a startup technology company, built together with a team of graphic designers.",
    tags: ["React", "WordPress", "Divi", "CSS"],
    image: ApheleiaImage,
    href: "https://www.apheleia.me/home",
  },
  {
    title: "Stockwise",
    summary: "Marketing site for a new stock app company, built from a design.",
    tags: ["TypeScript", "React", "Sass"],
    image: StockwiseImage,
    href: "https://stockwise.io/",
  },
  {
    title: "Jama × Jira",
    summary:
      "PSU capstone: a plugin that links Jama Connect and Jira. I built the Jama sign-in and linking and syncing items between the two.",
    tags: ["React", "Python", "Jama API", "Atlassian SDK"],
    image: JamaImage,
    status: "Private",
  },
];

export const sideProjectList: ProjectItem[] = [
  {
    title: "Since Trump Left",
    summary:
      "Charts and stats pulled from several public APIs and drawn with Chart.js.",
    tags: ["React", "TypeScript", "Chart.js"],
    image: TrumpImage,
    status: "Discontinued",
  },
  {
    title: "Anime Dashboard",
    summary:
      "Anime stats and rankings: my final project for a front-end engineering class.",
    tags: ["Front end", "Class project"],
    image: AnimeImage,
    href: "https://final-project-cs410p-93e67.web.app/",
  },
];
