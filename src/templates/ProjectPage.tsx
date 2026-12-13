import { useState, useEffect, type ReactElement } from 'react';
import { SiteHeader, SiteFooter, LinkButton, CommandExample } from '@helms-ai/ui';
import type { ProjectProps } from '../types';
import { FeatureExplorer } from '../organisms/FeatureExplorer';

export function ProjectPage({ project }: ProjectProps): ReactElement {
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('helms-project-theme', theme);
    } catch {
      /* Keep the current session usable without storage. */
    }
  }, [theme]);
  const { name, repository, summary, overview, features, quickstart, resources } = project;
  const repoUrl = 'https://github.com/' + repository;
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader
        brandName={name}
        brandHref="#overview"
        repositoryUrl={repoUrl}
        theme={theme}
        onToggleTheme={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))}
        navLinks={[
          { label: 'Overview', href: '#overview' },
          { label: 'Quickstart', href: '#quickstart' },
          { label: 'Resources', href: '#resources' },
          { label: 'Open Source', href: `https://helms.ai/open-source/#${project.slug}` },
        ]}
      />
      <main id="main" tabIndex={-1}>
        <section className="projectHero" id="overview">
          <div className="frame split">
            <div className="intro">
              <a href="https://helms.ai/" className="kicker">
                Helms AI <span aria-hidden="true">/</span> Projects
              </a>
              <h1>{name}</h1>
              <p className="lead">{summary}</p>
              <p>{overview}</p>
              <div className="actions">
                <LinkButton href="#quickstart" size="lg" variant="primary" tone="brand">
                  Get started <span aria-hidden="true">↓</span>
                </LinkButton>
                <LinkButton href={repoUrl} size="lg">
                  View source <span aria-hidden="true">↗</span>
                </LinkButton>
              </div>
            </div>
            <FeatureExplorer features={features} />
          </div>
        </section>
        <section id="quickstart" className="band" aria-labelledby="start-heading">
          <div className="frame split">
            <div>
              <span className="kicker">Quickstart</span>
              <h2 id="start-heading">{quickstart.title}</h2>
              <p>{quickstart.description}</p>
            </div>
            <CommandExample label={quickstart.title} harnessPrompt={quickstart.harnessPrompt} command={quickstart.command} />
          </div>
        </section>
        <section id="resources" className="band" aria-labelledby="resource-heading">
          <div className="frame">
            <h2 id="resource-heading">Resources</h2>
            <div className="resourceList">
              {resources.map((resource) => (
                <a key={resource.url} href={resource.url}>
                  <strong>
                    {resource.label} <span aria-hidden="true">↗</span>
                  </strong>
                  <span>{resource.description}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter
        statusLabel="Project"
        stateLabel={repository}
        stateTone="neutral"
        statusItems={[]}
        links={[
          { label: 'Helms AI', href: 'https://helms.ai/' },
          { label: 'Back to top', href: '#overview' },
        ]}
      />
    </>
  );
}
