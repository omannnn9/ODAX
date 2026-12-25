import { lazy, Suspense, useRef } from 'react';
import SpotlightCard from '../reactbits/SpotlightCard/SpotlightCard';
import AnimatedContent from '../reactbits/AnimatedContent/AnimatedContent';
import SectionHeader from '../ui/SectionHeader';
import ContactLink from '../ui/ContactLink';
import ArrowIcon from '../ui/ArrowIcon';
import { useInViewOnce } from '../../hooks/useInViewOnce';
import { SiteVisual, FlowVisual, AiVisual } from './ServiceVisuals';
import './Services.css';

const ModulesVisual = lazy(() => import('./ServiceVisuals').then(module => ({ default: module.ModulesVisual })));

const WEBSITE_INCLUDES = [
  'Business websites and landing pages',
  'Redesigns of an outdated site',
  'Designed for phones first',
  'Clear ways to enquire: WhatsApp, calls, forms',
  'Search-friendly foundations'
];

const MORE_SERVICES = [
  {
    id: 'automation',
    title: 'Business Automation',
    text: 'Workflow automation and digital process improvements that remove repeated manual work and reduce mistakes.',
    detail: 'Workflow · Processes · Efficiency',
    Visual: FlowVisual
  },
  {
    id: 'ai-solutions',
    title: 'AI Solutions',
    text: 'Practical AI applied to real business tasks: answering enquiries, drafting documents, sorting information and clearing routine work.',
    detail: 'Assistants · Business tools · Workflows',
    Visual: AiVisual
  }
];

/**
 * Composition: Website Development, the commercial priority, is the one lit panel on the page.
 * Business Automation and AI Solutions sit beneath it as an open editorial row. Custom tools and
 * care appear as a quieter third line, since they support the three primary services.
 */
const Services = () => {
  const bodyRef = useRef<HTMLDivElement>(null);
  const inView = useInViewOnce(bodyRef);

  return (
    <section id="services" className="services section" aria-labelledby="services-title">
      <div className="container">
        <SectionHeader
          id="services-title"
          eyebrow="Services"
          title={
            <>
              What we <span className="accent">do.</span>
            </>
          }
          lede="Websites come first: for most businesses, the website is where a customer decides whether to get in touch."
        />

        <div ref={bodyRef} className={`services__body${inView ? ' is-in' : ''}`}>
          {/* Anchor outside the reveal wrapper, whose entrance transform would offset in-page jumps. */}
          <span id="websites" className="services__anchor" aria-hidden="true" />
          <AnimatedContent distance={40} duration={1.1}>
            <SpotlightCard
              className="feature"
              spotlightColor="#129AB0"
              intensity={0.2}
              spotlightSize={420}
              borderGlow={0.9}
              softness={0.8}
              style={{ '--spotlight-card-surface': 'var(--surface-1)' } as React.CSSProperties}
            >
              <div className="feature__edge" aria-hidden="true" />
              <div className="feature__copy">
                <p className="feature__tag">Our core service</p>
                <h3 className="feature__title display">Website Development</h3>
                <p className="feature__text">
                  Professional websites that explain what your business does and make it easy for customers to get in
                  touch.
                </p>
                <ul className="feature__list">
                  {WEBSITE_INCLUDES.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <ContactLink intent="website" fallbackHref="#contact" className="btn btn--primary feature__cta">
                  Start a website project
                  <ArrowIcon />
                </ContactLink>
              </div>
              <SiteVisual />
            </SpotlightCard>
          </AnimatedContent>

          <div className="services__more">
            <p className="services__more-label">When you need more than a website</p>
            <div className="services__more-grid">
              {MORE_SERVICES.map(({ id, title, text, detail, Visual }) => (
                <article key={id} id={id} className="service">
                  <div className="service__visual">
                    <Suspense fallback={null}>
                      <Visual />
                    </Suspense>
                  </div>
                  <h3 className="service__title display">{title}</h3>
                  <p className="service__text">{text}</p>
                  <p className="service__detail">{detail}</p>
                </article>
              ))}
            </div>

            <div className="services__support">
              <div className="support">
                <h3 className="support__title">Custom tools &amp; integrations</h3>
                <p className="support__text">
                  Smaller pieces built around the systems you already use: internal tools, dashboards and connections
                  between the software that runs your business.
                </p>
              </div>
              <div className="support">
                <h3 className="support__title">Care &amp; management</h3>
                <p className="support__text">
                  Hosting, security updates, backups and small changes after launch, so the website keeps working as
                  the business changes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
