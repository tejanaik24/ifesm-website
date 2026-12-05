'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { styled } from 'styled-components';
import LeadForm from '@/components/Common/LeadForm';
import { partnership, safetyApps } from './content';
import callouts from '../../../../public/ifesm/apps/callouts.json';

const hazards = [
  { label: 'No helmet', box: { left: '14%', top: '39%', width: '8%', height: '10%' } },
  { label: 'Forklift too close', box: { left: '33%', top: '30%', width: '28%', height: '36%' } },
  { label: 'Blocked exit', box: { left: '71%', top: '23%', width: '23%', height: '39%' } },
];

type Callout = (typeof hazards)[number];

function screenCallouts(file: string): Callout[] {
  const screen = callouts.find((entry) => entry.file === file);
  return (screen?.callouts ?? []).map((box) => ({
    label: box.label,
    box: { left: `${box['x%']}%`, top: `${box['y%']}%`, width: `${box['w%']}%`, height: `${box['h%']}%` },
  }));
}

function CalloutBoxes({ boxes }: { boxes: Callout[] }) {
  return <>{boxes.map(({ label, box }, index) => (
    <div key={label} className="hazard" style={{ ...box, transitionDelay: `${index * 140}ms` }}>
      <span className={parseFloat(box.left) > 60 ? 'align-right' : undefined}>{label}</span>
    </div>
  ))}</>;
}

export function AnnotatedDemo({ app, mobile = false, active, homepage = false }: {
  app: (typeof safetyApps)[number];
  mobile?: boolean;
  active?: boolean;
  homepage?: boolean;
}) {
  const aura = app.slug === 'aura';
  const file = `${app.slug}-1.webp`;
  const hasMobile = mobile && app.slug === 'vachas';
  const source = aura ? '/ifesm/aura-illustrative-demo.webp' : `/ifesm/apps/${file}`;
  const ref = useRef<HTMLElement>(null);
  const controlled = active !== undefined;
  useEffect(() => {
    const figure = ref.current;
    if (controlled || !figure || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    figure.dataset.pending = '';
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.4) {
        figure.removeAttribute('data-pending');
        observer.disconnect();
      }
    }, { threshold: 0.4 });
    observer.observe(figure);
    return () => {
      observer.disconnect();
      figure.removeAttribute('data-pending');
    };
  }, [controlled]);

  return (
    <Demo ref={ref} $aura={aura} $mobile={hasMobile} data-inactive={active === false ? '' : undefined}>
      <div className="scene">
        <picture>
          {hasMobile && <source media="(max-width: 760px)" srcSet="/ifesm/apps/vachas-1-mobile.webp" />}
          <Image src={source} alt={aura ? 'Illustrative warehouse CCTV scene' : app.screenshots[0]} fill sizes={homepage ? '(max-width: 899px) 90vw, 65vw' : '(max-width: 760px) 90vw, 850px'} loading={controlled ? 'eager' : undefined} />
        </picture>
        <div className="desktop-callouts"><CalloutBoxes boxes={aura ? hazards : screenCallouts(file)} /></div>
        {hasMobile && <div className="mobile-callouts"><CalloutBoxes boxes={screenCallouts('vachas-1-mobile.webp')} /></div>}
      </div>
      <figcaption>{aura ? `Illustrative demo · ${partnership}` : homepage ? 'Demo data' : `${app.screenshots[0]} · Demo data`}</figcaption>
    </Demo>
  );
}

export default function SafetyApps({ directory = false }: { directory?: boolean }) {
  return (
    <AppsBand aria-label={directory ? 'Explore the apps' : 'Our Safety Apps'} $directory={directory}>
      <div className="inner">
        <div className="section-heading">
          <h2>{directory ? 'Explore the apps' : <>Our <em>Safety Apps</em></>}</h2>
          {!directory && <Link className="text-link" href="/apps">View all apps <span aria-hidden="true">↗</span></Link>}
        </div>
        <div className="app-list">
          {safetyApps.map((app) => (
            <article key={app.slug} className={directory || app.slug === 'aura' ? 'featured-app' : 'compact-app'}>
              <div className="app-screen depth-photo"><AnnotatedDemo app={app} /></div>
              <div className="app-copy">
                <h3>{app.name}</h3>
                <p>{app.description}</p>
                <Link className="text-link" href={`/apps/${app.slug}`}>Explore {app.name} <span aria-hidden="true">↗</span></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AppsBand>
  );
}

type AppStoryProps = {
  description: string;
  problems: readonly string[];
  steps: readonly string[];
  app?: (typeof safetyApps)[number];
};

export function AppHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return <AppHeading><h1>{title}</h1><p>{subtitle}</p></AppHeading>;
}

export function AppStory({ description, problems, steps, app }: AppStoryProps) {
  const aura = app?.slug === 'aura';
  return (
    <Story>
      <section className="overview">
        <div>
          <h2>What it does</h2>
          <p>{description}</p>
          {aura && <p className="partner">{partnership}</p>}
        </div>
        {app && <AnnotatedDemo app={app} mobile />}
      </section>
      <div className="workflow">
        <section>
          <h2>The problem</h2>
          <ul>{problems.map((point) => <li key={point}>{point}</li>)}</ul>
        </section>
        <section>
          <h2>How it works</h2>
          <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
        </section>
      </div>
      {app && !aura && (
        <section>
          <h2>More screenshots</h2>
          <div className="screens">
            {app.screenshots.slice(1).map((title, index) => (
              <figure key={title}>
                <Image src={`/ifesm/apps/${app.slug}-${index + 2}.webp`} alt={title} width={1600} height={1000} sizes="(max-width: 760px) 90vw, 620px" />
                <figcaption>{title} · Demo data</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </Story>
  );
}

export function AppDemoForm({ app }: { app?: (typeof safetyApps)[number]['slug'] }) {
  return <DemoForm><LeadForm type="demo" app={app} /></DemoForm>;
}

const Demo = styled.figure<{ $aura: boolean; $mobile: boolean }>`
  margin: 0;
  min-width: 0;
  color: #f7e9df;
  background: #2b1b17;
  border: 1px solid #77594d;
  .scene { position: relative; isolation: isolate; container-type: inline-size; aspect-ratio: ${({ $aura }) => $aura ? '3 / 2' : '16 / 10'}; }
  .scene img { object-fit: contain; }
  .mobile-callouts { display: none; }
  ${({ $mobile }) => $mobile && `
    @media (max-width: 760px) {
      .scene { aspect-ratio: 390 / 844; }
      .desktop-callouts { display: none; }
      .mobile-callouts { display: contents; }
    }
  `}
  .hazard {
    position: absolute; display: block; border: 2px solid #ff7b66; color: #fff;
    transform-origin: left top; opacity: 1; transform: none;
    transition: transform .42s ease-out, opacity .24s ease-out;
  }
  .hazard span {
    position: absolute; bottom: 100%; left: 0; width: max-content; max-width: 55cqw;
    background: #91251e; padding: .22rem .38rem; font-size: clamp(.625rem, 2.4cqw, .85rem);
    font-weight: 700; line-height: 1.25;
  }
  .hazard span.align-right { left: auto; right: 0; }
  &[data-pending] .hazard, &[data-inactive] .hazard { opacity: 0; transform: scale(.12, .8); }
  figcaption { padding: .65rem .85rem; font-size: .82rem; line-height: 1.4; }
  @media (prefers-reduced-motion: reduce) {
    &[data-pending] .hazard, &[data-inactive] .hazard { opacity: 1; transform: none; }
    .hazard { transition: none; }
  }
`;

const AppHeading = styled.header`
  width: var(--content-width);
  margin-inline: auto;
  padding-block: clamp(2rem, 5vw, 4.5rem) clamp(1.5rem, 4vw, 3rem);
  h1 {
    font-size: clamp(2.9rem, 7vw, 6rem);
    line-height: .98;
  }
  h1::before {
    content: '';
    display: block;
    width: 2.75rem;
    height: 3px;
    margin-bottom: .9rem;
    background: var(--green);
  }
  p { color: var(--link-color); max-width: 52ch; margin-top: .85rem; line-height: 1.55; }
`;

const AppsBand = styled.section<{ $directory: boolean }>`
  padding-block: var(--section-space);
  background: var(--Background);
  border-block: 1px solid var(--line);
  .inner { width: var(--content-width); margin-inline: auto; }
  .section-heading { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: .5rem 2rem; margin-bottom: 1.8rem; }
  h2 { font-size: var(--display-size); line-height: 1.07; }
  h2 em { color: var(--emerald); font: italic 500 1.06em/1 var(--font-accent), Georgia, serif; }
  .app-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(1rem, 3vw, 2rem); }
  .featured-app {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(0, .65fr);
    align-items: center;
    gap: clamp(1rem, 3vw, 2.6rem);
    border-top: 1px solid var(--line);
    padding-block: clamp(1.25rem, 3vw, 2.4rem);
  }
  ${({ $directory }) => $directory && `
    .featured-app:nth-child(even) {
      grid-template-columns: minmax(0, .65fr) minmax(0, 1.35fr);
      .app-screen { grid-column: 2; grid-row: 1; }
    }
  `}
  .app-screen {
    border: 1px solid #aa8d7e;
    border-bottom: .45rem solid #aa8d7e;
    border-radius: .5rem;
    box-shadow: 0 1.05rem 1.6rem #68433624;
    overflow: hidden;
  }
  .app-screen figure { border: 0; }
  .compact-app .app-copy { margin-top: 1.1rem; }
  h3 { font-size: clamp(1.45rem, 3.3vw, 3rem); line-height: 1; }
  .compact-app h3 { font-size: clamp(1.45rem, 2.5vw, 2rem); }
  p { margin-top: .55rem; color: var(--link-color); line-height: 1.55; }
  .text-link { min-height: 44px; display: inline-flex; align-items: center; gap: .5rem; color: var(--emerald); font-weight: 700; }
  a:hover { text-decoration: underline; text-underline-offset: .25em; }
  @media (max-width: 760px) {
    .app-list, .featured-app, .featured-app:nth-child(even) { grid-template-columns: minmax(0, 1fr); }
    .featured-app:nth-child(even) .app-screen { grid-column: 1; }
  }
`;

const Story = styled.div`
  width: var(--content-width); margin: var(--section-space) auto; display: grid; gap: clamp(2.5rem, 6vw, 5.5rem);
  h2 { font-size: clamp(1.6rem, 4vw, 2.9rem); line-height: 1.05; margin-bottom: .95rem; }
  p, li { color: var(--link-color); line-height: 1.6; }
  .overview, .workflow, .screens { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(1rem, 4vw, 3rem); }
  .overview { align-items: start; }
  .overview > figure { width: 100%; max-width: 53rem; justify-self: end; }
  .overview:has(figure) { grid-template-columns: minmax(0, .7fr) minmax(0, 1.3fr); }
  .partner { margin-top: .75rem; font-weight: 700; color: var(--emerald); }
  .workflow section { border-top: 1px solid var(--line); padding-top: 1.15rem; }
  ul, ol { padding-left: 1.3em; }
  li + li { margin-top: .65rem; }
  li::marker { color: var(--emerald); font-weight: 700; }
  .screens { perspective: 1050px; }
  .screens figure {
    margin: 0;
    background: var(--surface);
    border: 1px solid var(--line);
    border-bottom: .45rem solid #a58575;
    box-shadow: 0 1rem 2.4rem #68433624;
  }
  .screens img { display: block; width: 100%; height: auto; }
  .screens figcaption { padding: .8rem 1rem; font-weight: 700; }
  @media (prefers-reduced-motion: no-preference) {
    .screens figure { transition: transform .4s ease, box-shadow .4s ease; }
    .screens figure:nth-child(1) { transform: rotateY(4deg); }
    .screens figure:nth-child(2) { transform: rotateY(-4deg); }
  }
  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    .screens figure:hover { transform: translateZ(22px) rotateX(3deg); box-shadow: 0 1.3rem 2rem #68433638; }
  }
  @media (max-width: 760px) { .overview, .overview:has(figure), .workflow, .screens { grid-template-columns: 1fr; } }
`;

const DemoForm = styled.section`
  width: min(48rem, var(--content-width)); margin: var(--section-space) auto;
`;
