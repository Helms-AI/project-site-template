import { useState, type ReactElement, type ComponentType } from 'react';
import * as components from '@helms-ai/ui';
import type { Feature } from '../types';
interface ExplorerProps {
  readonly features: readonly Feature[];
}
interface ProjectKit {
  readonly SiteHeader: typeof components.SiteHeader;
  readonly CapabilityExplorer?: ComponentType<ExplorerProps & { readonly label?: string }>;
}
// Keep the lockfile on the published kit until the shared explorer ships.
const kit: ProjectKit = components;
export function FeatureExplorer({ features }: ExplorerProps): ReactElement {
  const Explorer = kit.CapabilityExplorer;
  return Explorer && features.length <= 3 ? (
    <Explorer features={features} label="What you can do" />
  ) : (
    <ListExplorer features={features} />
  );
}
function ListExplorer({ features }: ExplorerProps): ReactElement {
  const [active, setActive] = useState(0);
  const current = features[active];
  return (
    <section className="explorer" aria-label="Project capabilities">
      <h2 className="kicker">What you can do</h2>
      <div className="choices">
        {features.map(({ title }, i) => (
          <button
            key={title}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            aria-controls="feature-copy"
          >
            <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            {title}
            <span aria-hidden="true">{i === active ? '↓' : '→'}</span>
          </button>
        ))}
      </div>
      <p id="feature-copy" aria-live="polite">
        {current?.description}
      </p>
    </section>
  );
}
