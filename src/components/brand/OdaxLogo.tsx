import OdaxGlyph from './OdaxMark';
import './Logo.css';

interface OdaxLogoProps {
  tone?: 'dark' | 'light';
  className?: string;
  /** Show the tagline under the wordmark. */
  tagline?: boolean;
  /** Set the tagline over three lines (the hero lockup). */
  flow?: boolean;
}

/**
 * The primary lockup: the ODAX wordmark with the four-step rule beneath it, optionally with the
 * tagline. Clear space is at least half the logo height on every side; the caller sets the size
 * through the width of the wrapping element.
 */
const OdaxLogo = ({ tone = 'dark', className = '', tagline = false, flow = false }: OdaxLogoProps) => (
  <span className={`odax-lockup${flow ? ' odax-lockup--flow' : ''} ${className}`}>
    <OdaxGlyph tone={tone} />
    {tagline && <span className="odax-lockup__tagline">Optimize. Digitalize. Automate. Execute.</span>}
  </span>
);

export default OdaxLogo;
