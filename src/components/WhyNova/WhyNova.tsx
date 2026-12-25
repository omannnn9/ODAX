import AnimatedContent from '../../reactbits/AnimatedContent/AnimatedContent';
import ScrollReveal from '../../reactbits/ScrollReveal/ScrollReveal';
import OdaxGlyph from '../brand/OdaxMark';
import './WhyNova.css';

// Concrete working commitments rather than adjectives: each one is something a client can check.
const PRINCIPLES = [
  {
    title: 'Business problem first, tools second',
    text: 'We start with what slows the business down, then choose the smallest solution that fixes it. Not every problem needs new software.'
  },
  {
    title: 'Designed for phones and desktop',
    text: 'Most customers will find you on a phone, so every page is designed for a small screen first and tested on both.'
  },
  {
    title: 'Plain language, not jargon',
    text: 'We explain options and trade-offs in everyday terms, so you can decide without a technical background.'
  },
  {
    title: 'One partner for web, automation and AI',
    text: 'Your site, your workflow and your tools come from the same place, so nothing has to be stitched together later.'
  },
  {
    title: 'You approve before we build',
    text: 'You see and agree the structure and the design before development starts, and you own what we hand over.'
  }
];

const WhyNova = () => (
  <section id="about" className="why" aria-labelledby="why-title" data-nav-theme="light">
    <div className="container">
      <p className="why__eyebrow">
        <OdaxGlyph className="why__mark" tone="light" />
        Why ODAX
      </p>

      <div id="why-title">
        <ScrollReveal
          mode="enter"
          duration={0.7}
          stagger={0.035}
          baseOpacity={0}
          enableBlur
          blurStrength={6}
          baseRotation={0}
          highlightColor="#0B7285"
          containerClassName="why__statement"
          textClassName="why__statement-text display"
        >
          ODAX is a serious technology partner for businesses, SMEs and organisations in Mauritius. We find what
          slows the business down, move it into clear digital systems, remove repeated manual work, then deliver and
          support it.
        </ScrollReveal>
      </div>

      <AnimatedContent distance={30} duration={1} className="why__intro">
        <p>
          That is what the name stands for: Optimize, Digitalize, Automate, Execute. We work in that order, so
          technology answers a business need instead of adding one.
        </p>
      </AnimatedContent>

      <AnimatedContent distance={40} duration={1} stagger={0.08} className="why__principles" threshold={0.05}>
        {PRINCIPLES.map(item => (
          <article key={item.title} className="principle">
            <h3 className="principle__title display">{item.title}</h3>
            <p className="principle__text">{item.text}</p>
          </article>
        ))}
      </AnimatedContent>

      <p className="why__signoff">
        <span>Based in Mauritius,</span> <span className="why__signoff-accent">built for local businesses.</span>
      </p>
    </div>
  </section>
);

export default WhyNova;
