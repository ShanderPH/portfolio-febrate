import Image from 'next/image';
import { MeshGradientBackground } from './MeshGradientBackground';
import type { dictionaries } from '@/lib/portfolio/dictionaries';

type Dictionary = (typeof dictionaries)['pt-BR'];

// Render the linework in the first response so it doesn't wait for a CSS image request.
function MatterContours() {
  return <div className="author-contours" aria-hidden="true">
    <svg viewBox="0 0 840 770" width="100%" height="100%" fill="none" stroke="#9a7755" strokeWidth="1.1">
      {Array.from({ length: 25 }, (_, i) => {
        const x = 18 + 4 * i;
        const y = 495 + 7 * i;
        return <path key={i} d={`M ${x} ${y}
          C ${35 + 4*i} ${352 + 11*i}, ${241 - 3*i} ${480 - 8*i}, ${304 + 4*i} ${258 - 5*i}
          S ${567 + 9*i} ${-63 + 6*i}, ${692 + 3*i} ${103 + 8*i}
          S ${844 - 3*i} ${447 + 3*i}, ${705 - 4*i} ${508 + 6*i}
          S ${435 + 4*i} ${705 + 2*i}, ${300 - 2*i} ${681 + i}
          S ${-8 + 4*i} ${713 + 2*i}, ${x} ${y} Z`} />;
      })}
    </svg>
  </div>;
}

export function HeroNarrative({ hero, role, location }: {
  hero: Dictionary['home']['hero'];
  role: string;
  location: string;
}) {
  return <section id="author-home" tabIndex={-1} className="author-narrative" aria-labelledby="author-intro">
    <div className="author-stage">
      <div className="author-hero-grid">
        <div className="author-act">
          <h1 id="author-intro">
            <span className="author-greeting">{hero.greeting}</span>{' '}
            {hero.name}<span className="author-period">.</span>
          </h1>
          <p className="author-role">{role}</p>
          <p className="author-specialty">{hero.specialty}</p>
        </div>
        <div className="author-actions">
          <a className="author-cta" href="#projects-section">{hero.cta}
            <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 5l14 14M6 19h13V6"/></svg>
          </a>
          <a className="author-social" href="https://github.com/ShanderPH" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.55v-2.14c-3.2.69-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.02 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.3-.52-1.47.12-3.05 0 0 .97-.31 3.17 1.18a11.08 11.08 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.58.24 2.75.12 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.42.36.78 1.06.78 2.14v3.14c0 .31.21.67.8.55A11.5 11.5 0 0 0 12 .7Z"/></svg>
          </a>
          <a className="author-social" href="https://www.linkedin.com/in/felipebraat" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.6 8.3v10.2h3.1V9.3ZM6.15 4a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6ZM10 9.3v10.2h3.1v-5.1c0-1.4.27-2.6 1.9-2.6s1.66 1.5 1.66 2.7v5h3.1v-5.7c0-2.8-.64-4.8-3.8-4.8-1.53 0-2.56.84-3 1.67V9.3Z"/></svg>
          </a>
        </div>
        <figure className="author-portrait">
          <div className="author-matter" aria-hidden="true"><MeshGradientBackground /></div>
          <MatterContours />
          <div className="author-photo">
            <Image src="/images/febrate.png" alt={hero.name} fill loading="eager" fetchPriority="high"
              sizes="(max-width: 767px) min(76vw, 380px), min(36vw, 54svh, 600px)" />
          </div>
        </figure>
        <div className="author-act author-turn">
          <h2>{hero.lines.notJust}</h2><p>{hero.lines.problemSolver}</p>
        </div>
        <div className="author-act author-promise"><h2>{hero.tagline}</h2></div>
      </div>
      <div className="author-hero-bottom">
        <span><svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/></svg>{location}</span>
        <span className="author-scroll">{hero.scrollIndicator}<i aria-hidden="true" /></span>
      </div>
    </div>
  </section>;
}
