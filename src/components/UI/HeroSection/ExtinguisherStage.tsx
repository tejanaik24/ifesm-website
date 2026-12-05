'use client';

import Image, { type StaticImageData } from 'next/image';
import dynamic from 'next/dynamic';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { styled } from 'styled-components';

const ExtinguisherScene = dynamic(() => import('./ExtinguisherScene'), { ssr: false });

const VisualStage = styled.div`
  position: relative;
  width: 100%;
  max-width: 34rem;
  aspect-ratio: 1 / 1.06;
  margin-inline: auto;
  isolation: isolate;
  border: 1px solid var(--line);
  background:
    linear-gradient(#846a5a20 1px, transparent 1px),
    linear-gradient(90deg, #846a5a20 1px, transparent 1px), #eee4d5;
  background-size: 2rem 2rem;
  &[data-scene-ready] > div:first-child {
    inset: auto 0 0 auto;
    width: 27%;
    height: 28%;
    border: 1px solid var(--line);
  }
  @media (max-width: 800px) { order: -1; aspect-ratio: 1.18; }
`;

const ModelLayer = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  [data-scene-ready] & { opacity: 1; }

  &::before {
    content: '';
    position: absolute;
    inset: 77% 31% 11% 27%;
    border-radius: 50%;
    background: radial-gradient(ellipse, #77514749, transparent 71%);
  }
`;

const PhotoCard = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  img { width: 100%; height: 100%; object-fit: cover; object-position: 52% 41%; }
`;

export default function ExtinguisherStage({ image, alt, children }: {
  image: StaticImageData;
  alt: string;
  children?: ReactNode;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setEntered(true);
    });
    const update = () => {
      const probe = document.createElement('canvas');
      const context = preference.matches ? null : probe.getContext('webgl2');
      if (context) {
        context.getExtension('WEBGL_lose_context')?.loseContext();
        setEnabled(true);
      } else {
        delete element.dataset.sceneReady;
        setEnabled(false);
      }
    };
    observer.observe(element);
    update();
    preference.addEventListener('change', update);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', update);
    };
  }, []);

  return (
    <VisualStage ref={stage}>
      <PhotoCard>
        <Image src={image} alt={alt} sizes="(max-width: 800px) 90vw, 520px" priority />
      </PhotoCard>
      {enabled && entered && stage.current && (
        <ModelLayer>
          <ExtinguisherScene stage={stage.current} visible={visible} />
        </ModelLayer>
      )}
      {children}
    </VisualStage>
  );
}
