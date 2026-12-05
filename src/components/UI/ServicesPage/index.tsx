'use client';
import Image from 'next/image';
import ExtinguisherStage from '@/components/UI/HeroSection/ExtinguisherStage';
import { offers } from '@/components/UI/OffersSection/constants';
import LeadForm from '@/components/Common/LeadForm';
import MaskText from '@/components/Common/MaskText';
import GhostMotif from '@/components/Common/GhostMotif';
import {
  Wrapper,
  Cards,
  Card,
  CardBody,
  ServiceHero,
  ServiceIndex,
  CategoryHeading,
  ProgramGrid,
  ProgramItem,
  ApproachSection,
  ApproachSteps,
  ApproachStep,
  QualitySection,
} from './styles';
import { serviceCategories, approach, whyChooseUs, qualityPolicy } from './constants';
import training_banner from '../../../../public/ifesm/pageheader-training-banner.jpg';

const servicePhotos = new Map(offers.map(({ id, illustration }) => [id, illustration]));

const ServicesPage = () => {
  return (
    <>
      <ServiceHero>
        <div className="intro">
          <h1>Our <em>Services</em></h1>
          <p>IFESM provides integrated fire engineering, industrial safety, HSE, technical education and workforce solutions.</p>
          <div className="actions">
            <a className="quote-link" href="#get-a-quote">Get a quote</a>
            <a className="browse-link" href="#service-categories">Browse services <span aria-hidden="true">&darr;</span></a>
          </div>
        </div>
        <ExtinguisherStage image={training_banner} alt="IFESM training participants" />
      </ServiceHero>
      <Wrapper>
        <GhostMotif
          variant="circuit"
          position={{ top: '5%', right: '5%' }}
          size={200}
          opacity={0.06}
        />

        <CategoryHeading id="service-categories">Explore our services</CategoryHeading>
        <ServiceIndex aria-label="Service categories">
          {serviceCategories.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
        </ServiceIndex>
        <Cards>
          {serviceCategories.map(({ id, title, services }) => {
            const photo = servicePhotos.get(id);
            return (
              <Card id={id} key={id} aria-labelledby={`${id}-title`}>
                <div className="panel">
                  {photo && (
                    <div className="photo">
                      <Image src={photo} alt="" sizes="(max-width: 760px) 90vw, 560px" />
                    </div>
                  )}
                  <CardBody>
                    <h3 id={`${id}-title`}>{title}</h3>
                    <ul>{services.map((service) => <li key={service}>{service}</li>)}</ul>
                  </CardBody>
                </div>
              </Card>
            );
          })}
        </Cards>

        <ApproachSection>
          <MaskText phrases={['Our Approach']} tag="h2" />
          <ApproachSteps>
            {approach.steps.map((step, index) => (
              <ApproachStep
                key={step}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <span className="step-number">{index + 1}</span>
                <span className="step-text">{step}</span>
                {index < approach.steps.length - 1 && (
                  <span className="step-arrow">→</span>
                )}
              </ApproachStep>
            ))}
          </ApproachSteps>
        </ApproachSection>

        <section>
          <MaskText phrases={['Why Choose IFESM']} tag="h2" />
          <ProgramGrid>
            {whyChooseUs.map((item, i) => (
              <ProgramItem
                key={item}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                {item}
              </ProgramItem>
            ))}
          </ProgramGrid>
        </section>

        <QualitySection>
          <MaskText phrases={['Quality Policy']} tag="h2" />
          <ul>
            {qualityPolicy.map((item) => (
              <li
                key={item}
              >
                <span className="bullet">●</span>
                {item}
              </li>
            ))}
          </ul>
        </QualitySection>
        <section id="get-a-quote">
          <LeadForm type="quote" service="Industrial fire and safety services" />
        </section>
      </Wrapper>
    </>
  );
};

export default ServicesPage;
