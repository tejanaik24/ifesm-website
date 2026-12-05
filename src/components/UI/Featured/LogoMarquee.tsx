'use client';

import { scrollLogos, dropLogos } from './logos';
import GravityLogoDrop from './GravityLogoDrop';

export default function LogoMarquee({ showDrop = true }: { showDrop?: boolean }) {
  return (
    <div>
      <GravityLogoDrop logos={scrollLogos} />
      {showDrop && <GravityLogoDrop logos={dropLogos} animate />}
    </div>
  );
}
