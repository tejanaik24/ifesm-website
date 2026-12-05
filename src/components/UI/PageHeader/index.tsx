'use client';

import Image, { StaticImageData } from 'next/image';
import GhostMotif from '@/components/Common/GhostMotif';
import type { ClientLogo } from '@/components/UI/Featured/logos';
import GravityLogoDrop from '@/components/UI/Featured/GravityLogoDrop';
import { Wrapper, BannerBackground, Overlay, ContentCtn, LogoBand } from './styles';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  image?: StaticImageData | string;
  tall?: boolean;
  featuredLogos?: ClientLogo[];
}

export default function PageHeader({ title, subtitle, image, tall, featuredLogos }: PageHeaderProps) {
  return (
    <Wrapper $hasImage={!!image} $tall={tall} $hasLogos={!!featuredLogos?.length}>
      {image && (
        <BannerBackground>
          <Image src={image} alt="" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
          <Overlay />
        </BannerBackground>
      )}
      <GhostMotif variant="flame" position={{ top: '10%', right: '5%' }} size={160} opacity={0.09} />
      <ContentCtn>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </ContentCtn>
      {!!featuredLogos?.length && <LogoBand><GravityLogoDrop logos={featuredLogos} /></LogoBand>}
    </Wrapper>
  );
}
