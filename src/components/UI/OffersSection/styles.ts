'use client';

import { keyframes, styled } from 'styled-components';

export const Wrapper = styled.section`
  margin: var(--section-space) auto;
  width: var(--content-width);
`;

export const Header = styled.div`
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: clamp(1rem, 3vw, 2rem);
  border-block: 1px solid var(--line);
  padding-block: 1.35rem;
  margin-bottom: 1.5rem;

  img { width: 110px; height: auto; }
  h2 { font-size: var(--display-size); line-height: 1.06; margin-bottom: .45rem; }
  p { color: var(--link-color); line-height: 1.5; }
  .label, .credential { font-size: .75rem; font-weight: 700; }
  .label { color: var(--emerald); text-transform: uppercase; letter-spacing: .12em; margin-bottom: .4rem; }
  @media (max-width: 760px) { grid-template-columns: 1fr; gap: .7rem; }
`;

export const List = styled.div`
  display: grid;
  gap: clamp(1.1rem, 4vw, 3.2rem);
  max-width: 71rem;
  margin-inline: auto;
  isolation: isolate;
  @media (min-height: 680px) and (prefers-reduced-motion: no-preference) {
    --service-runway: clamp(5.25rem, 10vw, 9rem);
    --service-overlap: clamp(3.5rem, 7vw, 6rem);
    gap: 0;
  }
`;

const assemble = keyframes`
  from { transform: perspective(1250px) rotateX(-15deg) translateZ(-72px) scale(.93); }
  to { transform: perspective(1250px) rotateX(0deg) translateZ(0) scale(1); }
`;

export const Card = styled.article`
  min-width: 0;
  position: relative;
  .service-panel {
    display: grid;
    grid-template-columns: minmax(0, 1.02fr) minmax(0, .98fr);
    background: var(--surface);
    border: 1px solid var(--line);
    border-top: 3px solid var(--green);
    box-shadow: 0 .28rem 0 #d7c7b7, 0 .65rem 1.05rem #5a352116;
    transform-origin: center bottom;
  }
  &:focus-within { z-index: 1; }
  .photo { position: relative; min-height: 100%; overflow: hidden; }
  img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .body { padding: clamp(1rem, 3.4vw, 2.9rem); display: flex; align-items: flex-start; flex-direction: column; justify-content: center; gap: .65rem; }
  .number { color: var(--emerald); font-size: .72rem; font-weight: 700; letter-spacing: .08em; }
  h3 { font-size: clamp(1.34rem, 3.5vw, 3.15rem); line-height: 1.05; letter-spacing: -.045em; }
  p { max-width: 35ch; font-size: .96rem; color: var(--link-color); line-height: 1.55; }
  a { min-height: 44px; display: inline-flex; align-items: center; color: var(--emerald); font-weight: 700; font-size: .9rem; }
  a:hover { text-decoration: underline; text-underline-offset: .2em; }
  @media (min-width: 561px) { .service-panel { min-height: clamp(17rem, 29vw, 29rem); } }
  @media (max-width: 560px) {
    .service-panel { grid-template-columns: 1fr; }
    .photo { aspect-ratio: 2.35 / 1; }
  }

  @media (min-height: 680px) and (prefers-reduced-motion: no-preference) {
    &:not(:last-child) { padding-bottom: var(--service-runway); }
    & + & { margin-top: calc(-1 * var(--service-overlap)); }
    .service-panel { position: sticky; top: clamp(1.25rem, 11vh, 7rem); }
    &:focus-within .service-panel { position: relative; top: auto; }
  }

  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
      view-timeline-name: --service-entry;
      .service-panel {
        animation: ${assemble} linear both;
        animation-timeline: --service-entry;
        animation-range: entry 0% cover 47%;
      }
      &:focus-within .service-panel { animation: none; }
    }
  }
`;
