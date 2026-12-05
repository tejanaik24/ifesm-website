'use client';
import Image from 'next/image';
import big_banner from '../../../../public/ifesm/hero_industrial.jpg';
import featured_mobile_banner from '../../../../public/ifesm/hero_industrial.jpg';
import LogoMarquee from './LogoMarquee';
import { Wrapper, Inner, ImageContainer, Div } from './styles';
import RevealCover from '@/components/Common/RevealCover';
import { useIsMobile } from '../../../../libs/useIsMobile';
export const imageVariants = {
  hidden: {
    opacity: .82,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: .42,
      ease: [0.6, 0.05, 0.01, 0.9],
    },
  },
};

const Featured = () => {
  const isMobile = useIsMobile();
  return (
    <Wrapper>
      <Inner>
        <ImageContainer className="depth-photo">
          <RevealCover />
          <Div
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.25, once: true }}
          >
            {isMobile ? (
              <Image
                src={featured_mobile_banner}
                alt="IFESM industrial safety facility"
                fill
                sizes="100vw"
              />
            ) : (
              <Image
                src={big_banner}
                alt="IFESM industrial safety facility"
                fill
                sizes="90vw"
              />
            )}
          </Div>
        </ImageContainer>
        <h2>Trusted by 55+ MNC & Govt Partners</h2>
        <LogoMarquee />
      </Inner>
    </Wrapper>
  );
};

export default Featured;
