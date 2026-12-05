'use client';

import { MotionConfig } from 'framer-motion';
import { ReactLenis } from '@studio-freight/react-lenis';
import { useEffect, useState } from 'react';
import StyledComponentsRegistry from '../../../libs/registry';
import { GlobalStyles } from './GlobalStyles';
import { Footer, Header, FloatingActions, CareerAdvisorWidget } from '..';

const scrollOptions = {
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothTouch: false,
  syncTouch: false,
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [smoothWheel, setSmoothWheel] = useState(false);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setSmoothWheel(!preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  return (
    <StyledComponentsRegistry>
      <MotionConfig reducedMotion="user">
        <ReactLenis root options={{ ...scrollOptions, smoothWheel }}>
          <GlobalStyles />
          <Header />
          {children}
          <Footer />
          <CareerAdvisorWidget />
          <FloatingActions />
        </ReactLenis>
      </MotionConfig>
    </StyledComponentsRegistry>
  );
};

export default Layout;
