export type SkillGroup = {
  label: string;
  skills: string[];
};

export type ExperienceDetails = {
  company: string;
  position: string;
  currentlyWorkHere?: boolean;
  startDate: Date;
  endDate?: Date;
  summary: string[];
};

export type ProjectStat = {
  value: string;
  label: string;
};

export type FeaturedProject = {
  name: string;
  tagline: string;
  description: string;
  stats: ProjectStat[];
  technologies: string[];
  liveUrl?: string;
  codeUrl?: string;
  codeLabel?: string;
  caseStudyUrl?: string;
  video: { src: string; poster: string };
};

export type ProjectDetails = {
  name: string;
  description: string;
  technologies: string[];
  url: string;
  year: string;
};

export type Principle = {
  title: string;
  description: string;
};
