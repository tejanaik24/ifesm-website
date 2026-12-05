'use client';
import React, { useId, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  Accordion,
  AccordionItem,
  Answer,
  Inner,
  Question,
  Wrapper,
} from './styles';
import Image from 'next/image';
import ic_chevron_down from '../../../../public/svgs/ic_chevron_down.svg';
import { MaskText } from '@/components';
import { useIsMobile } from '../../../../libs/useIsMobile';
import {
  desktopHeaderPhrase,
  mobileHeaderPhrase,
  trainingData,
} from './constants';

const OfflineOnlineTraining = () => {
  const [openItem, setOpenItem] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenItem(openItem === index ? null : index);
  };

  const panelId = useId();

  const isMobile = useIsMobile();

  return (
    <Wrapper>
      <Inner>
        {isMobile ? (
          <MaskText phrases={mobileHeaderPhrase} tag="h1" />
        ) : (
          <MaskText phrases={desktopHeaderPhrase} tag="h1" />
        )}
        <Accordion className="depth-photo">
          {trainingData.map((item, index) => (
            <AccordionItem key={index}>
              <Question type="button" aria-expanded={openItem === index} aria-controls={openItem === index ? `${panelId}-${index}` : undefined} onClick={() => toggleItem(index)}>
                {item.question}
                <Image src={ic_chevron_down} alt="" />
              </Question>
              <AnimatePresence>
                {openItem === index && (
                  <Answer
                    id={`${panelId}-${index}`}
                  >
                    {item.answer}
                  </Answer>
                )}
              </AnimatePresence>
            </AccordionItem>
          ))}
        </Accordion>
      </Inner>
    </Wrapper>
  );
};

export default OfflineOnlineTraining;
