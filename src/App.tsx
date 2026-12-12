import type { ReactElement } from 'react';
import content from '../project.site.json';
import { validateProject } from './types';
import { ProjectPage } from './templates/ProjectPage';
const project = validateProject(content);
export function App(): ReactElement {
  return <ProjectPage project={project} />;
}
