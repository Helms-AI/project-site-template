import { render, screen, fireEvent, within } from '@testing-library/react';
import { describe, test, expect } from 'vitest';
import { App } from './App';
import content from '../project.site.json';
import { validateProject } from './types';
describe('Project site', () => {
  test('links the primary navigation to the configured project in Open Source', () => {
    render(<App />);
    const nav = within(screen.getByRole('navigation', { name: 'Primary' }));
    const directory = nav.getByRole('link', { name: 'Open Source' });
    expect(directory).toHaveAttribute('href', `https://helms.ai/open-source/#${content.slug}`);
    expect(directory).not.toHaveAttribute('target');
  });

  test('shows the project and working quickstart and resource links', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: content.name })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Get started' })).toHaveAttribute('href', '#quickstart');
    expect(screen.getByText(content.quickstart.harnessPrompt)).toBeVisible();
    fireEvent.click(screen.getByRole('tab', { name: 'CLI' }));
    expect(screen.getByText(content.quickstart.command)).toBeVisible();
    for (const resource of content.resources)
      expect(screen.getByText(resource.label).closest('a')).toHaveAttribute('href', resource.url);
  });
  test('selects each capability independently', () => {
    render(<App />);
    for (const feature of content.features) {
      const button = screen.getByRole('button', { name: feature.title });
      fireEvent.click(button);
      expect(button).toHaveAttribute('aria-pressed', 'true');
      expect(screen.getByText(feature.description)).toBeVisible();
    }
  });
  test('rejects a mismatched project, empty guides and executable links', () => {
    expect(() => validateProject({ ...content, repository: 'Helms-AI/another-project' })).toThrow();
    expect(() => validateProject({ ...content, features: [] })).toThrow();
    expect(() =>
      validateProject({
        ...content,
        resources: [{ label: 'link', description: 'example', url: 'javascript:alert(1)' }],
      }),
    ).toThrow();
  });
});
