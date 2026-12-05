'use client';
import { styled } from 'styled-components';

export const Wrapper = styled.section`
  margin-top: var(--section-space);
  background: var(--Background);
  border-block: 1px solid var(--line);
`;

export const Inner = styled.div`
  display: flex;
  padding: var(--section-space) 0;
  width: 90%;
  max-width: 1440px;
  margin: 0 auto;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

export const Header = styled.header`
  text-align: center;
  max-width: 48.5rem;
  margin: 0 auto clamp(2rem, 4vw, 4rem);
  h1 {
    color: var(--white);
    font-size: var(--display-size);
    font-weight: 400;
  }

  @media (max-width: 768px) {
    margin-bottom: 2.5rem;
    h1 {
      font-size: 2rem;
    }
  }
`;

export const TestimonialWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const Testimonial = styled.div`
  display: flex;
  max-width: 26rem;
  padding: 1.5rem 2rem;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
  border-top: 1px solid var(--green);
  background: var(--surface);
  box-shadow: 0 .35rem 0 #d7c7b7, 0 1rem 2rem #5a352114;
`;

export const Testimony = styled.p`
  color: var(--white);
  font-family: var(--font-accent), serif;
  font-style: italic;
  font-weight: 500;
  font-size: 1.5rem;
  line-height: 2rem;

  @media (max-width: 768px) {
    font-size: 1rem;
    line-height: 1.75rem;
  }
`;

export const UserInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  width: 100%;
`;

export const Name = styled.div`
  display: flex;
  flex-direction: column;
  flex: 4;
  gap: 0.5rem;
  width: 100%;

  h3 {
    color: var(--white);
    font-size: 1.5rem;
    font-weight: 500;
    line-height: 1.5rem;
  }

  p {
    color: var(--link-color);
    font-size: 0.875rem;
    font-weight: 400;
  }

  @media (max-width: 768px) {
    gap: 0.25rem;

    h3 {
      font-size: 1.25rem;
      line-height: normal;
    }

    p {
      font-size: 0.75rem;
    }
  }
`;

export const Avatar = styled.div`
  margin-left: auto;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 768px) {
    width: 2.5rem;
    height: 2.5rem;
  }
`;

export const PaginationButtonContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-left: auto;
  margin-top: 2.5rem;
`;

export const Previous = styled.button`
  min-width: 44px; min-height: 44px; background: transparent;
  border: 0;
  img {
    filter: brightness(.35);
    object-fit: contain;
    cursor: pointer;
  }

  @media (max-width: 768px) {
    width: 2.5rem;
    height: 2.5rem;

    img {
      width: 100%;
      height: 100%;
    }
  }
`;

export const Next = styled.button`
  min-width: 44px; min-height: 44px; background: transparent;
  border: 0;
  img {
    filter: brightness(.35);
    object-fit: contain;
    cursor: pointer;
  }

  @media (max-width: 768px) {
    width: 2.5rem;
    height: 2.5rem;

    img {
      width: 100%;
      height: 100%;
    }
  }
`;
