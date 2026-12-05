'use client';
import { motion } from 'framer-motion';
import { styled } from 'styled-components';

export const Wrapper = styled.section`
  padding-bottom: 1.2rem;
`;

export const Inner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: var(--section-space) auto 0;
  max-width: 1440px;
  width: 90%;

  h2 {
    color: var(--link-color);
    font-size: 1.25rem;
    font-weight: 700;
    text-transform: uppercase;
    margin-top: 2rem;
  }

  @media (max-width: 768px) {
    margin-top: var(--section-space);

    h2 {
      font-size: 1rem;
      font-weight: 700;
      margin-top: 1.45rem;
    }
  }
`;

export const ImageContainer = styled.div`
  max-width: 85rem;
  margin: 0 auto;
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 0.75rem;

  img {
    object-fit: cover;
    border-radius: 0.75rem;
  }

  @media (max-width: 768px) {
    border-radius: 0.5rem;

    img {
      height: 14rem;
    }
  }
`;

export const ParallaxImages = styled.div`
  position: relative;
  max-width: 53.7rem;
  margin: 3rem auto 0;
`;

export const Div = styled(motion.div)`
  position: relative;
  height: clamp(15rem, 40vw, 32rem);
  overflow: hidden;

  @media (max-width: 599px) {
    height: 14rem;
    
     img {
      object-fit: cover;
     }
  }
`;
