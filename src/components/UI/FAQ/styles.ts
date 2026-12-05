'use client';
import { styled } from 'styled-components';
import { motion } from 'framer-motion';

export const Wrapper = styled.div`
  padding: var(--section-space) 0;
`;

export const Inner = styled.div`
  width: 90%;
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: clamp(1.7rem, 4vw, 3.5rem);

  h1 {
    max-width: 56rem;
    font-size: var(--display-size);
    font-weight: 400;
  }

  @media (max-width: 768px) {
    h1 {
      font-size: var(--display-size);
    }
  }
`;

export const HeaderText = styled.h1`
  max-width: 56rem;
  font-size: var(--display-size);
  font-weight: 400;
`;

export const Accordion = styled.div`
  display: flex;
  flex-direction: column;
  gap: .55rem;
`;

export const AccordionItem = styled(motion.div)`
  display: flex;
  flex-direction: column;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--line);
  overflow: clip;
  overflow-clip-margin: 6px;
`;

export const Question = styled.button`
  display: flex;
  align-items: center;
  min-height: 48px;
  text-align: left;
  border: 0;
  background: transparent;
  color: var(--white);
  justify-content: space-between;
  cursor: pointer;
  font-size: 1.5rem;
  font-weight: 500;
  margin-bottom: .4rem;

  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: .4rem;
    gap: 1rem;
  }
`;

export const Answer = styled(motion.div)`
  color: var(--link-color);
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5rem;
`;
