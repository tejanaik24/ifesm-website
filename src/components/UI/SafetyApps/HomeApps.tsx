'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useLenis } from '@studio-freight/react-lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { styled } from 'styled-components';
import { AnnotatedDemo } from './index';
import { safetyApps } from './content';

const stops = safetyApps.map((_, index) => (index + 0.5) / safetyApps.length);
const updateScroll = () => ScrollTrigger.update();

export default function HomeApps() {
  const section = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger>();
  const [active, setActive] = useState<number | null>(null);
  const lenis = useLenis(updateScroll);
  const current = Math.max(0, active ?? 0);

  useEffect(() => {
    const deck = section.current;
    if (!deck) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const panels = Array.from(deck.querySelectorAll('article'));
      deck.dataset.pinned = '';
      gsap.set(panels.slice(1), { autoAlpha: 0, y: 40, scale: 0.975 });

      const timeline = gsap.timeline({ defaults: { duration: 0.8, ease: 'none' } });
      timeline.to({}, { duration: panels.length }, 0);
      panels.slice(1).forEach((panel, index) => {
        const start = index + 0.6;
        timeline.to(panels[index], { autoAlpha: 0, y: -40, scale: 0.975 }, start);
        timeline.to(panel, { autoAlpha: 1, y: 0, scale: 1 }, start);
      });
      const syncActive = ({ progress }: ScrollTrigger) => {
        setActive(progress === 0 ? -1 : Math.min(panels.length - 1, Math.floor(progress * panels.length)));
      };

      const pin = ScrollTrigger.create({
        trigger: deck,
        animation: timeline,
        start: 'top top',
        end: () => `+=${deck.offsetHeight * panels.length}`,
        pin: true,
        scrub: true,
        snap: { snapTo: stops, directional: false, inertia: false, delay: 0.15, duration: { min: 0.2, max: 0.45 } },
        onUpdate: syncActive,
      });
      trigger.current = pin;
      syncActive(pin);

      const refreshAfterFonts = async () => {
        await document.fonts.ready;
        if (trigger.current === pin) ScrollTrigger.refresh(true);
      };
      if (document.readyState === 'complete') void refreshAfterFonts();
      else window.addEventListener('load', refreshAfterFonts, { once: true });

      return () => {
        window.removeEventListener('load', refreshAfterFonts);
        trigger.current = undefined;
        delete deck.dataset.pinned;
        setActive(null);
      };
    });

    return () => media.revert();
  }, []);

  const jumpTo = (index: number) => {
    const pin = trigger.current;
    if (!pin) return;
    const snapTween = pin.getTween(true);
    if (snapTween) snapTween.kill();
    const top = pin.start + (pin.end - pin.start) * stops[index];
    if (lenis) lenis.scrollTo(top, { immediate: true });
    else window.scrollTo(0, top);
  };

  return (
    <Deck ref={section} aria-labelledby="home-apps-heading">
      <div className="inner">
        <h2 id="home-apps-heading">Our <em>Safety Apps</em></h2>
        <nav aria-label="Safety apps">
          <p className="progress">{current + 1}/{safetyApps.length}</p>
          {safetyApps.map((app, index) => (
            <button key={app.slug} type="button" aria-current={current === index ? 'true' : undefined} onClick={() => jumpTo(index)}>
              {app.name}
            </button>
          ))}
        </nav>
        <div className="panels">
          {safetyApps.map((app, index) => (
            <article key={app.slug} aria-hidden={active !== null && current !== index ? true : undefined}>
              <AnnotatedDemo app={app} active={active === null ? undefined : active === index} homepage />
              <div className="app-copy">
                <h3>{app.name}</h3>
                <p>{app.description}</p>
                <div className="useful-for">
                  <strong>Useful for</strong>
                  <ul>
                    {app.usefulFor.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
                <Link href={`/apps/${app.slug}`} tabIndex={active !== null && current !== index ? -1 : undefined}>Book a demo</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Deck>
  );
}

const Deck = styled.section`
  background: var(--Background);
  border-block: 1px solid var(--line);
  .inner { width: min(92%, 90rem); margin-inline: auto; }
  h2 { font-size: var(--display-size); line-height: 1.1; padding-top: clamp(1rem, 4vh, 2.75rem); }
  h2 em { color: var(--emerald); font: italic 500 1.06em/1 var(--font-accent), Georgia, serif; }
  nav { display: none; }
  article {
    display: grid;
    align-content: center;
    gap: clamp(1.3rem, 3vw, 3.25rem);
    min-height: 86svh;
    padding-block: 1.5rem;
  }
  article + article { border-top: 1px solid var(--line); }
  figure { width: 100%; max-width: 60rem; margin-inline: auto; }
  figcaption { text-align: center; }
  .app-copy { min-width: 0; }
  h3 { font-size: clamp(2.1rem, 4.3vw, 4.25rem); line-height: 1; letter-spacing: -.04em; }
  .app-copy p { color: var(--link-color); margin-top: .65rem; line-height: 1.5; max-width: 32ch; }
  .useful-for { margin-top: .85rem; font-size: .875rem; line-height: 1.45; }
  .useful-for ul { margin-top: .3rem; padding-inline-start: 1.1rem; color: var(--link-color); }
  .useful-for li + li { margin-top: .2rem; }
  .useful-for li::marker { color: var(--green); }
  .app-copy a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    margin-top: 1rem;
    padding: .55rem 1rem;
    background: var(--emerald);
    color: #fff;
    font-weight: 700;
    border-radius: .25rem;
  }
  .app-copy a:hover { text-decoration: underline; text-underline-offset: .2em; }

  @media (min-width: 900px) {
    article { grid-template-columns: minmax(0, 1fr) minmax(10rem, 24%); align-items: center; }
  }
  &[data-pinned] {
    height: 100svh;
    overflow: clip;
    .inner {
      height: 100%;
      display: grid;
      grid-template: auto minmax(0, 1fr) / minmax(0, 1fr) auto;
      column-gap: clamp(.8rem, 2.4vw, 2.5rem);
    }
    h2 { grid-column: 1 / -1; }
    .panels { grid-area: 2 / 1; position: relative; }
    article { position: absolute; inset: 0; min-height: 0; border: 0; padding-bottom: 5.5rem; }
    article[aria-hidden] { pointer-events: none; }
    figure { width: min(100%, calc((100svh - 13rem) * 1.5)); }
    nav {
      grid-area: 2 / 2;
      align-self: center;
      display: grid;
      gap: .2rem;
      border-left: 1px solid var(--line);
      padding-left: clamp(.45rem, 1vw, 1rem);
    }
    .progress { color: var(--emerald); font-weight: 700; font-variant-numeric: tabular-nums; padding: 0 .5rem .4rem; }
    button {
      min-height: 44px;
      padding: .4rem .5rem;
      border: 0;
      background: transparent;
      color: var(--link-color);
      text-align: left;
      font-size: .9rem;
      cursor: pointer;
    }
    button:hover, button[aria-current] { color: var(--emerald); text-decoration: underline; text-underline-offset: .25em; }
    button[aria-current] { font-weight: 700; }
  }
`;
