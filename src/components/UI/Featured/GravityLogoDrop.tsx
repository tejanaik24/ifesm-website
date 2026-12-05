'use client';

import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ClientLogo } from './logos';
import dropAtlas from './dropAtlas.json';
import { DropWrap, LogoNames, StaticGrid, StaticCard } from './gravityStyles';

const Physics = dynamic(() => import('@/components/originkit/ui/gravitygallery'), { ssr: false });

export default function GravityLogoDrop({ logos, animate = false }: { logos: ClientLogo[]; animate?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [readyWidth, setReadyWidth] = useState(0);
  const slots = useMemo(() => logos.map(({ name }) => dropAtlas.indexOf(name)), [logos]);
  const canAnimate = animate && slots.length > 0 && slots.every((slot) => slot >= 0);

  useEffect(() => {
    const stage = ref.current;
    if (!stage || !canAnimate) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let entered = false;
    const measure = () => {
      setWidth(entered && !preference.matches ? stage.clientWidth : 0);
      if (preference.matches) setReadyWidth(0);
    };
    const resize = new ResizeObserver(measure);
    const view = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      entered = true;
      measure();
      view.disconnect();
    }, { threshold: .35 });
    resize.observe(stage);
    view.observe(stage);
    preference.addEventListener('change', measure);
    return () => {
      resize.disconnect();
      view.disconnect();
      preference.removeEventListener('change', measure);
    };
  }, [canAnimate]);

  const grid = (
    <StaticGrid>
      {logos.map((logo) => (
        <StaticCard key={logo.name}>
          <Image src={logo.src} alt={logo.name} />
        </StaticCard>
      ))}
    </StaticGrid>
  );

  if (!canAnimate) return grid;

  return (
    <DropWrap ref={ref} data-logo-drop>
      {width > 0 && <Physics key={width} width={width} slots={slots} onReady={setReadyWidth} />}
      {width > 0 && readyWidth === width ? (
        <LogoNames aria-label="More IFESM clients">
          {logos.map(({ name }) => <li key={name}>{name}</li>)}
        </LogoNames>
      ) : grid}
    </DropWrap>
  );
}
