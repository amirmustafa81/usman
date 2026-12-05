import {
  BarChart3,
  CircleCheck,
  Command,
  CreditCard,
  Layers3,
  LayoutDashboard,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  Wallet,
  Zap,
} from 'lucide-react';
export function Dashboard({
  variant = 'violet',
  compact = false,
}: {
  variant?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`dashboard ${variant} ${compact ? 'compact' : ''}`}
      aria-label="Illustrative product dashboard"
    >
      <aside className="dash-sidebar">
        <span className="dash-brand">
          <Command size={18} /> {variant === 'green' ? 'nexus' : 'orbit'}
          <i />
        </span>
        <div className="dash-search">
          <Search size={12} /> Quick search <small>⌘ K</small>
        </div>
        <div className="dash-nav active">
          <LayoutDashboard /> Overview
        </div>
        <div className="dash-nav">
          <Layers3 /> Projects
        </div>
        <div className="dash-nav">
          <BarChart3 /> Analytics
        </div>
        <div className="dash-nav">
          <Settings2 /> Settings
        </div>
        <div className="dash-team">
          WORKSPACE <Plus size={10} />
        </div>
        <div className="dash-nav">
          <span className="team-dot" /> Design team
        </div>
        <div className="dash-nav">
          <span className="team-dot cyan-dot" /> Development
        </div>
        <div className="dash-profile">
          <span>JD</span>
          <div>
            Jamie Davis<small>Personal workspace</small>
          </div>
        </div>
      </aside>
      <div className="dash-main">
        <div className="dash-top">
          Workspace overview <MoreHorizontal size={16} />
        </div>
        <div className="dash-greeting">
          <div>
            <h4>
              Good morning, Jamie <span>✦</span>
            </h4>
            <p>Here’s what’s happening with your projects.</p>
          </div>
          <span className="dash-date">This month</span>
        </div>
        <div className="dash-stats">
          {[
            ['Total projects', '24', '+4 this month'],
            ['In progress', '12', 'Across 3 teams'],
            ['Completed', '08', 'Looking good'],
          ].map((x) => (
            <div key={x[0]}>
              <small>{x[0]}</small>
              <strong>{x[1]}</strong>
              <span>{x[2]}</span>
            </div>
          ))}
        </div>
        <div className="dash-chart">
          <div className="chart-title">
            Project activity <span>Overview · Monthly</span>
          </div>
          <div className="chart-grid">
            <div className="axis">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
            </div>
            <svg
              viewBox="0 0 450 130"
              preserveAspectRatio="none"
              role="img"
              aria-label="Illustrative project activity graph"
            >
              <defs>
                <linearGradient id={`chart-${variant}-${compact}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#9475ff" stopOpacity=".3" />
                  <stop offset="1" stopColor="#9475ff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 108 C35 110 20 70 60 80 S100 108 130 65 S180 90 210 55 S250 78 285 32 S340 66 365 22 S410 55 450 8 L450 130 L0 130Z"
                fill={`url(#chart-${variant}-${compact})`}
              />
              <path
                d="M0 108 C35 110 20 70 60 80 S100 108 130 65 S180 90 210 55 S250 78 285 32 S340 66 365 22 S410 55 450 8"
                fill="none"
                stroke="#a58bff"
                strokeWidth="2.5"
              />
              <path
                d="M0 120 Q70 90 130 106 T240 80 T350 70 T450 52"
                fill="none"
                stroke="#4ab7c9"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
            </svg>
          </div>
          <div className="chart-months">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
          </div>
        </div>
        <div className="dash-projects">
          <div className="chart-title">
            Active projects <Plus size={13} />
          </div>
          {[
            ['Website redesign', 'Design', 'violet'],
            ['Mobile experience', 'Development', 'cyan'],
            ['Design system', 'Review', 'peach'],
          ].map((x) => (
            <div className="dash-project" key={x[0]}>
              <span className={`project-dot ${x[2]}`} />
              {x[0]}
              <small>{x[1]}</small>
              <span className="avatar-stack">JD</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export function Phone({ large = false }: { large?: boolean }) {
  return (
    <div
      className={`phone ${large ? 'large' : ''}`}
      aria-label="Illustrative Forma finance mobile interface"
    >
      <div className="phone-notch" />
      <div className="phone-status">
        9:41 <span>••• ▰</span>
      </div>
      <div className="phone-top">
        <span className="phone-avatar">J</span>
        <span>
          Welcome back,<strong>Jamie</strong>
        </span>
        <Wallet size={18} />
      </div>
      <div className="balance">
        <small>Total balance</small>
        <strong>
          $12,840<span>.50</span>
        </strong>
        <div>
          <span>Personal account</span>
          <CreditCard size={19} />
        </div>
      </div>
      <div className="phone-actions">
        <span>
          <Plus />
          Add money
        </span>
        <span>
          <CreditCard />
          Pay
        </span>
        <span>
          <BarChart3 />
          Insights
        </span>
      </div>
      <div className="phone-section">
        Your spending <small>This month</small>
      </div>
      <div className="spending-bars">
        {[35, 60, 46, 76, 50, 93, 66].map((h, i) => (
          <i key={i} style={{ height: h + '%' }} />
        ))}
      </div>
      <div className="phone-section">
        Recent activity <small>View all</small>
      </div>
      <div className="transaction">
        <span>
          <Layers3 />
        </span>
        <div>
          Design subscription<small>Today, 10:24 AM</small>
        </div>
        <b>−$24.00</b>
      </div>
      <div className="transaction">
        <span>
          <CreditCard />
        </span>
        <div>
          Coffee & co.<small>Today, 8:42 AM</small>
        </div>
        <b>−$6.50</b>
      </div>
      <div className="phone-bottom">
        <LayoutDashboard />
        <BarChart3 />
        <CreditCard />
        <Settings2 />
      </div>
    </div>
  );
}
export function HeroArt() {
  return (
    <div
      className="hero-art"
      role="img"
      aria-label="Illustrative product engineering composition with a workspace dashboard, mobile finance interface, and connected software modules"
    >
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="hero-dashboard">
        <Dashboard />
      </div>
      <div className="float-node node-code">
        <span className="node-icon">
          <Layers3 />
        </span>
        <div>
          Designed to connect<small>Built to scale</small>
        </div>
        <div className="node-connectors">
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="hero-phone">
        <Phone />
      </div>
      <div className="float-node node-status">
        <CircleCheck />
        <div>
          From idea to possibility<small>Thoughtfully engineered.</small>
        </div>
      </div>
      <div className="art-coordinate">
        <span>DESIGN</span>
        <i />
        <span>DEVELOP</span>
        <i />
        <span>DELIVER</span>
      </div>
      <span className="art-label">PRODUCT INTERFACES · CONCEPT VISUALS</span>
    </div>
  );
}
export function ServiceArt({ type }: { type: string }) {
  return (
    <div
      className={`service-art ${type}`}
      role="img"
      aria-label={
        type === 'web-development'
          ? 'Website interface concept'
          : type === 'software-development'
            ? 'Connected software architecture diagram'
            : 'Mobile application interface concept'
      }
    >
      {type === 'web-development' ? (
        <div className="mini-browser">
          <div className="browser-dots">
            <i />
            <i />
            <i />
            <span>your next big thing</span>
          </div>
          <div className="browser-content">
            <div>
              <span className="mini-line" />
              <b>
                Ideas.
                <br />
                Made real.
              </b>
              <span className="mini-button" />
            </div>
            <div className="browser-sculpture">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      ) : type === 'software-development' ? (
        <div className="architecture">
          <div className="arch-unit">
            <Layers3 />
            <span>Your platform</span>
          </div>
          <div className="arch-branches">
            <span>API</span>
            <span>DATA</span>
            <span>CLOUD</span>
          </div>
          <div className="arch-base">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      ) : (
        <div className="mini-mobile">
          <div className="mini-phone">
            <div className="mini-notch" />
            <span>
              Make room for
              <br />
              <b>what’s next.</b>
            </span>
            <div className="mini-mobile-ring" />
            <div className="mini-mobile-row">
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="mobile-float">
            <CircleCheck /> Made for your users
          </div>
        </div>
      )}
    </div>
  );
}
export function CommerceArt() {
  return (
    <div className="commerce-art">
      <div className="commerce-nav">
        <b>aura.</b>
        <span>Objects for everyday living</span>
        <span>Bag (0)</span>
      </div>
      <div className="commerce-body">
        <div>
          <span>THOUGHTFULLY MADE</span>
          <h4>
            Less, but
            <br />
            better.
          </h4>
          <p>
            Considered objects.
            <br />
            Extraordinary everyday.
          </p>
          <span className="commerce-shop">Explore the collection</span>
        </div>
        <div className="vase-scene">
          <div className="vase-shadow" />
          <div className="vase vase-one" />
          <div className="vase vase-two" />
          <div className="vase-stem" />
        </div>
      </div>
    </div>
  );
}
export function ProjectVisual({ tone }: { tone: string }) {
  return (
    <div
      className={`project-visual ${tone}`}
      role="img"
      aria-label="Concept project interface mockup with illustrative data"
    >
      {tone === 'cyan' ? (
        <>
          <div className="project-type-art">
            Less friction.
            <br />
            <span>More flow.</span>
          </div>
          <Phone large />
        </>
      ) : tone === 'peach' ? (
        <CommerceArt />
      ) : (
        <Dashboard variant={tone} compact />
      )}
      <span className="concept-caption">CONCEPT PROJECT · ILLUSTRATIVE INTERFACE</span>
    </div>
  );
}
