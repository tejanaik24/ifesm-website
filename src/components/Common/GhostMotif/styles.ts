'use client';
import styled from 'styled-components';

export const Container = styled.div<{
  $position: { top?: string; bottom?: string; left?: string; right?: string };
  $size: number;
  $opacity: number;
  $colorVar: string;
  $animateType: 'ambient' | 'draw';
  $variant: 'flame' | 'shield' | 'circuit' | 'smoke' | 'blueprint';
}>`
  position: absolute;
  top: ${props => props.$position.top || 'auto'};
  bottom: ${props => props.$position.bottom || 'auto'};
  left: ${props => props.$position.left || 'auto'};
  right: ${props => props.$position.right || 'auto'};
  width: ${props => props.$size}px;
  height: ${props => props.$size}px;
  opacity: ${props => props.$opacity};
  color: var(${props => props.$colorVar});
  pointer-events: none;
  z-index: 0;

  @media (max-width: 768px) {
    width: ${props => Math.min(props.$size * 0.6, 180)}px;
    height: ${props => Math.min(props.$size * 0.6, 180)}px;
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

`;
