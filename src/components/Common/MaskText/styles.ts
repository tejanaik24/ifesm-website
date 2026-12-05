'use client';
import { styled } from 'styled-components';

export const Body = styled.div`
  @media (prefers-reduced-motion: reduce) {
    :is(h1, h2, h3, p) { transform: none !important; }
  }
`;

export const LineMask = styled.div`
  overflow: hidden;
`;
