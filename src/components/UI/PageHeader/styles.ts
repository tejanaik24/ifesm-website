'use client';

import { styled } from 'styled-components';

export const Wrapper = styled.section<{ $hasImage: boolean; $tall?: boolean; $hasLogos: boolean }>`
  position: relative;
  isolation: isolate;
  display: grid;
  align-content: end;
  gap: 1.25rem;
  overflow: hidden;
  color: #fff4ec;
  background: #2c1c17;
  border-bottom: 1px solid #795749;
  min-height: ${({ $hasImage, $tall }) => $hasImage ? ($tall ? 'clamp(25rem, 44vw, 38rem)' : 'clamp(17rem, 32vw, 29rem)') : 'clamp(13rem, 27vw, 22rem)'};
  padding: ${({ $hasLogos }) => $hasLogos ? '3rem' : 'clamp(2.5rem, 7vw, 6rem)'} 0 clamp(1.9rem, 5vw, 4rem);
`;

export const LogoBand = styled.div`
  position: relative;
  width: var(--content-width);
  margin: auto;
  border-top: 1px solid #a48172;
  padding-top: .85rem;
`;

export const BannerBackground = styled.div`
  position: absolute;
  z-index: -1;
  inset: 0;
`;

export const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, #231712ef, #23171240), linear-gradient(0deg, #231712dc, transparent 85%);
`;

export const ContentCtn = styled.div`
  width: var(--content-width);
  margin-inline: auto;
  position: relative;
  &::before {
    content: '';
    display: block;
    width: 2.75rem;
    height: 3px;
    margin-bottom: .85rem;
    background: #ff7b66;
  }
  h1 { font-size: clamp(2.55rem, 6vw, 6rem); line-height: 1; }
  p {
    margin-top: .85rem;
    max-width: 43rem;
    color: #f1dcd0;
    font-size: clamp(1rem, 1.7vw, 1.23rem);
    line-height: 1.55;
  }
`;
