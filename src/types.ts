export interface Feature {
  readonly title: string;
  readonly description: string;
}
export interface Resource {
  readonly label: string;
  readonly description: string;
  readonly url: string;
}
export interface Quickstart extends Feature {
  readonly command: string;
  readonly harnessPrompt: string;
}
export interface Project {
  readonly slug: string;
  readonly repository: string;
  readonly name: string;
  readonly summary: string;
  readonly overview: string;
  readonly features: readonly Feature[];
  readonly quickstart: Quickstart;
  readonly resources: readonly Resource[];
}
export interface ProjectProps {
  readonly project: Project;
}

// The JSON import is checked by TypeScript. Enforce content and URL constraints before rendering or building.
export function validateProject(project: Project): Project {
  const { slug, name, repository, summary, overview, features, quickstart, resources } = project;
  if (!/^[a-z0-9][a-z0-9_-]*$/.test(slug) || repository !== 'Helms-AI/' + slug)
    throw new Error('Invalid Helms-AI project identity.');
  const words = [
    name,
    summary,
    overview,
    quickstart.title,
    quickstart.description, quickstart.harnessPrompt,
    quickstart.command,
    ...features.flatMap((f) => [f.title, f.description]),
    ...resources.flatMap((r) => [r.label, r.description]),
  ];
  if (
    words.some((value) => !value.trim()) ||
    !features.length ||
    !resources.length ||
    new Set(features.map((f) => f.title)).size !== features.length ||
    new Set(resources.map((r) => r.url)).size !== resources.length
  )
    throw new Error('Supply complete, distinct project features and resources.');
  for (const item of resources) {
    const url = new URL(item.url);
    if (url.protocol !== 'https:' || url.username || url.password)
      throw new Error('Resources require HTTPS URLs without credentials.');
  }
  return project;
}
