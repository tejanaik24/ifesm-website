'use client';

import { styled } from 'styled-components';

export const DropWrap = styled.div`
  position: relative;
  display: grid;
  align-items: end;
  height: clamp(17.5rem, 29vw, 22rem);
  margin-top: .8rem;
  border-bottom: 2px solid var(--green);
  background: linear-gradient(0deg, #e8dacb, transparent 72%);
  & > div { min-width: 0; }
  canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    touch-action: pan-y pinch-zoom;
  }
  @media (prefers-reduced-motion: reduce) { height: auto; padding-bottom: .7rem; }
`;

export const LogoNames = styled.ul`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
`;

export const StaticGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: .5rem;
  margin: .65rem auto 0;
`;

export const StaticCard = styled.div`
  width: clamp(3.2rem, 6vw, 5.3rem);
  height: clamp(2.55rem, 5vw, 4rem);
  padding: .38rem;
  display: grid;
  place-items: center;
  background: var(--surface);
  border: 1px solid var(--line);
  img { width: 100%; height: 100%; object-fit: contain; min-height: 0; }
`;
