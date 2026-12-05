'use client';
import { styled } from 'styled-components';
import { motion } from 'framer-motion';

export const Wrapper = styled.section`
  width: 90%;
  max-width: 80rem;
  margin: clamp(2.1rem, 5vw, 4rem) auto var(--section-space);
  position: relative;
`;

export const ServiceHero = styled.section`
  width: var(--content-width);
  margin: clamp(1.8rem, 5vw, 4.5rem) auto 0;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: clamp(1.5rem, 6vw, 6rem);
  align-items: center;
  .intro { padding-block: 1rem; }
  h1 { font-size: clamp(3.25rem, 7.6vw, 7rem); line-height: .95; }
  h1 em { display: block; color: var(--emerald); font: italic 500 1.06em/.98 var(--font-accent), Georgia, serif; }
  p { max-width: 38ch; margin-top: 1.3rem; color: var(--link-color); font-size: clamp(1rem, 2vw, 1.25rem); line-height: 1.55; }
  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem 1.25rem; margin-top: 1.5rem; }
  a { display: inline-flex; align-items: center; gap: .5rem; min-height: 44px; font-weight: 700; }
  .quote-link { background: var(--emerald); color: #fff9f0; padding-inline: 1.15rem; }
  .browse-link { color: var(--emerald); }
  a:hover { text-decoration: underline; text-underline-offset: .22em; }
  @media (max-width: 800px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
    .intro { order: -2; padding-block: 0; }
    h1 em { display: inline; }
  }
`;

export const CategoryHeading = styled.h2`
  padding-top: 1.3rem;
  border-top: 1px solid var(--line);
  font-size: var(--display-size);
  line-height: 1.06;
`;

export const ServiceIndex = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: .45rem;
  margin: 1.3rem 0 clamp(2rem, 4vw, 3.5rem);
  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: .45rem .75rem;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--emerald);
    font-weight: 650;
  }
  a:hover { border-color: var(--emerald); text-decoration: underline; }
`;

export const Cards = styled.div`
  display: grid;
  gap: clamp(1.7rem, 4vw, 4rem);
  padding-bottom: 1rem;
`;

export const Card = styled.section`
  perspective: 1200px;

  .panel {
    display: grid;
    grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr);
    align-items: center;
    background: var(--surface);
    border: 1px solid var(--line);
    border-bottom: .45rem solid #ad9281;
    box-shadow: 0 1rem 2.4rem #68433624;
  }

  .photo {
    position: relative;
    height: 100%;
    min-height: 20rem;
    overflow: hidden;
    border-inline-end: 1px solid var(--line);
  }
  .photo img { position: absolute; width: 100%; height: 100%; object-fit: cover; }
  &:nth-child(even) .photo { grid-column: 2; grid-row: 1; border-inline-start: 1px solid var(--line); border-inline-end: 0; }
  &:target .panel { border-top-color: var(--emerald); }

  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
      &:not(:target) .panel {
        animation: service-depth linear both;
        animation-timeline: view();
        animation-range: entry 0% cover 36%;
      }
      @keyframes service-depth {
        from { transform: rotateX(9deg) scale(.97); }
        to { transform: none; }
      }
    }
  }

  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    .photo { transform: perspective(900px); transition: transform .38s ease; }
    .photo img { transition: transform .38s ease; }
    .panel:hover .photo { transform: perspective(900px) translateZ(12px) rotateY(-2deg); }
    .panel:hover .photo img { transform: scale(1.035); }
  }

  @media (max-width: 760px) {
    .panel { grid-template-columns: minmax(0, 1fr); }
    .photo, &:nth-child(even) .photo {
      grid-column: 1;
      min-height: 0;
      aspect-ratio: 16 / 10;
      border-inline: 0;
      border-bottom: 1px solid var(--line);
    }
  }
`;

export const CardBody = styled.div`
  padding: clamp(1.15rem, 3.2vw, 2.75rem);
  min-width: 0;
  h3 { font-size: clamp(1.55rem, 3vw, 2.8rem); line-height: 1.05; letter-spacing: -.035em; margin-bottom: 1rem; }
  ul { padding-inline-start: 1.15rem; color: var(--link-color); line-height: 1.4; }
  li { padding: .23rem 0; }
  li::marker { color: var(--green); }
  @media (min-width: 1050px) {
    ul { columns: 2; column-gap: 2.2rem; }
    li { break-inside: avoid; }
  }
`;

export const ProgramGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin: 2rem 0;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

export const ProgramItem = styled(motion.div)`
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  color: var(--white);
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.4rem;
  background: var(--surface);
  border-radius: 8px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.05);
    transform: translateX(4px);
  }

  &::before {
    content: '— ';
    color: var(--green);
  }
`;

export const ApproachSection = styled.section`
  margin: 3rem 0;

  h2 {
    font-size: clamp(1.6rem, 3vw, 2.55rem);
    font-weight: 600;
    text-align: center;
    margin-bottom: 2rem;
    color: var(--white);
  }
`;

export const ApproachSteps = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
  align-items: center;
`;

export const ApproachStep = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 1rem 1.5rem;
  background: var(--surface);
  border-radius: 8px;
  font-weight: 500;
  border: 1px solid rgba(0, 0, 0, 0.05);

  .step-number {
    width: 1.75rem;
    height: 1.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--green);
    color: #fff;
    border-radius: 50%;
    font-size: 0.8125rem;
    font-weight: 700;
  }

  .step-text {
    font-size: 1rem;
    color: var(--white);
  }

  .step-arrow {
    color: var(--green);
    font-size: 1.25rem;
  }

  @media (max-width: 768px) {
    .step-arrow {
      display: none;
    }
  }
`;

export const QualitySection = styled.section`
  margin: 4rem 0;
  padding: 2.5rem;
  background: var(--surface);
  border-top: 2px solid var(--green);
  border-radius: .5rem;
  border: 1px solid rgba(0, 0, 0, 0.05);

  h2 {
    font-size: clamp(1.6rem, 3vw, 2.55rem);
    font-weight: 600;
    text-align: center;
    margin-bottom: 2rem;
    color: var(--white);
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    max-width: 800px;
    margin: 0 auto;
  }

  li {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 0.75rem 0;
    line-height: 1.7;
    color: var(--link-color);
    font-size: 1rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);

    &:last-child {
      border-bottom: none;
    }

    .bullet {
      color: var(--green);
      font-size: 0.5rem;
      margin-top: 0.5rem;
    }
  }
`;
