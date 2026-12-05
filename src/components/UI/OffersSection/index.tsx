'use client';

import Image from 'next/image';
import Link from 'next/link';
import { offers, ifesm_logo } from './constants';
import { Wrapper, Header, List, Card } from './styles';

export default function OffersSection() {
  return (
    <Wrapper aria-labelledby="services-heading">
      <Header>
        <Image src={ifesm_logo} alt="IFESM" width={110} />
        <div>
          <p className="label">Executive Service Portfolio</p>
          <h2 id="services-heading">Our 10 Core Services</h2>
          <p>Delivering world class fire &amp; industrial safety expertise across India.</p>
        </div>
        <p className="credential">Unit of NIFS Group &bull; Est. 2001</p>
      </Header>
      <List>
        {offers.map((offer) => (
          <Card key={offer.title} data-service-card>
            <div className="service-panel">
              <div className="photo">
                <Image src={offer.illustration} alt={offer.title} sizes="(max-width: 560px) 90vw, 530px" />
              </div>
              <div className="body">
                <span className="number">SERVICE {offer.categoryNumber} / 10</span>
                <h3>{offer.title}</h3>
                <p>{offer.details}</p>
                <Link
                  href={`/services#${offer.id}`}
                  aria-label={`Explore ${offer.title}`}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(':focus-visible')) {
                      event.currentTarget.scrollIntoView({ block: 'center', behavior: 'instant' });
                    }
                  }}
                >
                  Explore Service &rarr;
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </List>
    </Wrapper>
  );
}
