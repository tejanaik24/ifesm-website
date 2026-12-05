'use client';
import { styled } from 'styled-components';

export const Wrapper = styled.section`
  margin-top: var(--section-space);

`;

export const Inner = styled.div`
  width: 90%;
  max-width: 1440px;
  margin: 0 auto var(--section-space);
  display: flex;
  flex-direction: column;
  align-items: center;

`;

export const Header = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  max-width: 56rem;
  margin: 0 auto clamp(1.75rem, 4vw, 3.4rem);
  text-align: center;

  h1 {
    font-size: var(--display-size);
    font-weight: 700;
  }

  p {
    max-width: 41.75rem;
    color: var(--link-color);
    font-size: 1.25rem;
    font-weight: 400;
    line-height: 1.75rem;
  }

  @media (max-width: 768px) {
    margin-bottom: clamp(1.75rem, 4vw, 3.4rem);

    h1 {
      font-size: var(--display-size);
    }

    p {
      font-size: 1rem;
      line-height: 1.5rem;
    }
  }
`;

export const BannerCtn = styled.div`
  margin-bottom: clamp(1.75rem, 4vw, 3.4rem);
  width: 100%;
  position: relative;
  display: grid;
  overflow: hidden;
  border-radius: 0.75rem;

  img {
    border-radius: 0.75rem;
    object-fit: cover;
  }

`;

export const Edges = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const Edge = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.62rem;

  p {
    max-width: 26rem;
    color: var(--link-color);
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5rem;
  }
`;

export const Title = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;

  h3 {
    font-size: 1.5rem;
    font-weight: 500;
  }
`;

export const BriefNote = styled.div`
  width: var(--content-width);
  margin-inline: auto;
  padding-block: clamp(1.8rem, 5vw, 4rem);
  background: var(--Background);
  border-block: 1px solid var(--line);

  p {
    color: var(--emerald);
    font: italic 500 clamp(2.45rem, 6.8vw, 6.5rem)/1.05 var(--font-accent), Georgia, serif;
    font-weight: 400;
    max-width: 1440px;
  }

  @media (max-width: 768px) {
    p {
      font-size: var(--display-size);
    }
  }
`;

export const TickerStrip = styled.div`
  position: relative;
  background: #2c1c17;
  padding: 0.45rem 0;
  border-bottom-left-radius: 0.75rem;
  border-bottom-right-radius: 0.75rem;
`;

export const TickerTrack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: .45rem 1.35rem;
  padding: .45rem .9rem;

  span {
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #d4f5e5;
  }
`;

