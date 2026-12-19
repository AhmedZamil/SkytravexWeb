import Link from 'next/link';
import { LogoMark } from './Logo';

// Six capabilities around the SkyTravex core. x and y are percentages of the
// stage, matching the SVG viewBox (1000 by 700) so the spokes meet the cards.
const nodes = [
  { id: 'distribution', top: 'Travel Distribution', bottom: 'Platform', href: '/product/b2b-portal', x: 50, y: 11.5 },
  { id: 'commerce', top: 'Digital Travel Commerce', bottom: 'Platform', href: '/product/b2c-website', x: 78.6, y: 30.5 },
  { id: 'finance', top: 'Integrated Financial', bottom: 'Ecosystem', href: '/product/wallet-finance', x: 78.6, y: 69.5 },
  { id: 'command', top: 'Enterprise', bottom: 'Command Center', href: '/product', x: 50, y: 88.5 },
  { id: 'brand', top: 'Brand-Centric', bottom: 'Technology Solutions', href: '/product/white-label', x: 21.4, y: 69.5 },
  { id: 'connect', top: 'Global Connectivity', bottom: 'Infrastructure', href: '/integrations', x: 21.4, y: 30.5 },
];

const CX = 500;
const CY = 350;

export default function Ecosystem() {
  return (
    <section className="section eco" id="technology" aria-labelledby="eco-title">
      <div className="wrap">
        <header className="section-head section-head-center">
          <p className="eyebrow" data-reveal>
            One connected technology ecosystem
          </p>
          <h2 id="eco-title" className="section-title" data-reveal style={{ '--i': 1 }}>
            <span>Everything Connected.</span>
            <em>Every Possibility Engineered.</em>
          </h2>
        </header>

        <div className="eco-stage" data-watch>
          <svg className="eco-svg" viewBox="0 0 1000 700" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="eco-g" x1="400" y1="460" x2="600" y2="240" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1f6bff" />
                <stop offset="1" stopColor="#00d8f0" />
              </linearGradient>
              <radialGradient id="eco-glow" cx="500" cy="350" r="300" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00d8f0" stopOpacity="0.22" />
                <stop offset="1" stopColor="#00d8f0" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle className="eco-glow" cx={CX} cy={CY} r="300" fill="url(#eco-glow)" />
            <circle className="eco-ring eco-ring-solid" cx={CX} cy={CY} r="175" />
            <circle className="eco-ring eco-ring-dash" cx={CX} cy={CY} r="285" />

            {nodes.map((node, index) => {
              const x = (node.x / 100) * 1000;
              const y = (node.y / 100) * 700;
              const d = `M${CX} ${CY} L${x} ${y}`;
              return (
                <g key={node.id} className="eco-spoke" style={{ '--i': index }}>
                  <path className="eco-line" d={d} />
                  <circle className="eco-dot" r="5" style={{ offsetPath: `path('${d}')` }} />
                </g>
              );
            })}

            <polygon pathLength="1" className="eco-hex eco-hex-outer" points="500,235 600,292.5 600,407.5 500,465 400,407.5 400,292.5" />
            <polygon pathLength="1" className="eco-hex eco-hex-inner" points="500,272 568,311 568,389 500,428 432,389 432,311" />
          </svg>

          <div className="eco-core">
            <LogoMark size={46} />
            <strong>
              Sky<em>Travex</em>
            </strong>
            <span>Technology core</span>
          </div>

          {nodes.map((node, index) => (
            <Link
              key={node.id}
              href={node.href}
              className="eco-node"
              style={{ '--x': `${node.x}%`, '--y': `${node.y}%`, '--i': index }}
            >
              <strong>{node.top}</strong>
              <span>{node.bottom}</span>
            </Link>
          ))}
        </div>

        <p className="eco-text" data-reveal>
          A unified foundation connecting travel distribution, enterprise operations and financial control within
          one scalable platform.
        </p>
        <div className="eco-cta" data-reveal style={{ '--i': 1 }}>
          <Link href="/product" className="btn">
            Explore Our Technology Capabilities
          </Link>
        </div>
      </div>
    </section>
  );
}
