import Link from 'next/link';
import {
  Plus,
  Code2,
  Blocks,
  MessageSquare,
  ShieldCheck,
  Scaling,
  RefreshCw,
  Check,
  Orbit,
  Component,
  Layers3,
} from 'lucide-react';
import { HeroArt, ServiceArt } from './artwork';
import { FAQ, IndustryGrid, TechnologyTabs, Reveal } from './ui';
import { faq, services, articles } from '@/lib/content';
export function CTA() {
  return (
    <section className="final-cta">
      <div className="cta-rings" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="container">
        <span className="cta-star">✳</span>
        <h2>
          The next big thing starts
          <br />
          with a conversation.
        </h2>
        <p>
          Have an idea, a challenge, or a product that needs to evolve?
          <br />
          Let’s explore what we can build together.
        </p>
        <div className="button-row">
          <Link className="button button-white" href="/contact">
            Let’s Build Something <Plus size={18} />
          </Link>
          <Link className="text-link" href="/contact">
            Contact our team
          </Link>
        </div>
      </div>
    </section>
  );
}
export function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map((s, i) => (
        <article className="service-card" key={s.slug}>
          <ServiceArt type={s.slug} />
          <div className="service-card-body">
            <div className="service-title">
              <h3>{s.name}</h3>
              {i === 0 ? <Code2 /> : i === 1 ? <Blocks /> : <Component />}
            </div>
            <p>{s.description}</p>
            <ul>
              {s.capabilities.slice(0, 3).map((c) => (
                <li key={c}>
                  <Check size={12} />
                  {c}
                </li>
              ))}
            </ul>
            <Link href={'/services/' + s.slug}>
              Explore {s.short} Development <Plus size={16} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
export function Process() {
  return (
    <section className="section process-section">
      <div className="container">
        <div className="section-heading">
          <h2>
            From possibility
            <br />
            to production.
          </h2>
          <p>
            A clear process. A shared direction.
            <br />
            Good work, every step of the way.
          </p>
        </div>
        <div className="process-grid">
          {[
            [
              'Discover',
              'Understand your business, users, objectives, and technical requirements.',
            ],
            ['Strategize', 'Define the roadmap, architecture, scope, and delivery approach.'],
            ['Design', 'Create intuitive interfaces and validate the user experience.'],
            ['Develop', 'Build, integrate, test, and refine the solution.'],
            ['Launch & Evolve', 'Deploy your product and support its ongoing improvement.'],
          ].map(([t, d], i) => (
            <div className="process-step" key={t}>
              <span className="step-number">
                0{i + 1}
                <i />
              </span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function ArticleCards() {
  return (
    <div className="article-grid">
      {articles.map((a, i) => (
        <Link className="article-card" href={'/insights/' + a.slug} key={a.slug}>
          <div className={`article-art article-art-${i}`} aria-hidden="true">
            {i === 0 ? (
              <>
                <div className="brief-sheet">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="brief-sheet second">
                  <i />
                  <i />
                  <i />
                </div>
              </>
            ) : i === 1 ? (
              <>
                <div className="article-phone" />
                <div className="article-phone second" />
              </>
            ) : (
              <>
                <div className="structure-block" />
                <div className="structure-block second" />
                <div className="structure-block third" />
              </>
            )}
          </div>
          <div className="article-meta">
            <span>{a.category}</span>
            <span>{a.read}</span>
          </div>
          <h3>{a.title}</h3>
          <span className="article-read">
            Read insight <Plus size={16} />
          </span>
        </Link>
      ))}
    </div>
  );
}
export function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-ambient" />
        <div className="container hero-inner">
          <Reveal className="hero-copy">
            <div className="hero-statement">
              <span />
              Engineering digital possibilities
            </div>
            <h1>
              We turn ambitious
              <br />
              ideas into <em>powerful</em>
              <br />
              <em>digital products.</em>
            </h1>
            <p>
              Scalable websites. Intelligent software. Exceptional mobile apps. We build the digital
              products that move your business forward.
            </p>
            <div className="button-row">
              <Link href="/contact" className="button">
                Start Your Project <Plus size={18} />
              </Link>
            </div>
            <div className="hero-footnote">
              <span className="footnote-line" />
              Your vision. Thoughtfully engineered.
            </div>
          </Reveal>
          <HeroArt />
        </div>
        <div className="hero-bottom container">
          <span>Ideas are just the beginning.</span>
          <div>
            <span>STRATEGY</span>
            <i />
            <span>DESIGN</span>
            <i />
            <span>ENGINEERING</span>
          </div>
          <span className="scroll-cue">
            SCROLL TO EXPLORE <span>↓</span>
          </span>
        </div>
      </section>
      <section className="intro-section section">
        <div className="container intro-grid">
          <div className="section-side-label">
            <span className="tiny-brand">u/l</span>
            <span>A PARTNER IN POSSIBILITY</span>
          </div>
          <div>
            <h2>
              Your vision. Our engineering.
              <br />
              <span>Real impact.</span>
            </h2>
            <p className="intro-text">
              We bring strategy, design, and technology together to solve real business challenges.
              From the first idea to the final deployment, we build with purpose, precision, and
              scalability in mind.
            </p>
            <div className="principle-row">
              {[
                'Engineering excellence',
                'User-centered design',
                'Scalable architecture',
                'Long-term partnership',
              ].map((p) => (
                <span key={p}>
                  <Check size={15} />
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section services-section light">
        <div className="container">
          <div className="section-heading">
            <h2>
              Everything you need
              <br />
              to build what’s next.
            </h2>
            <div>
              <p>
                From a first impression to a complete ecosystem.
                <br />
                Purpose-built for your business.
              </p>
              <Link className="text-link dark-link" href="/services">
                Discover our services <Plus size={16} />
              </Link>
            </div>
          </div>
          <ServiceCards />
        </div>
      </section>
      <section className="section why-section">
        <div className="container">
          <div className="section-heading">
            <h2>
              More than developers.
              <br />
              <span>Your technology partner.</span>
            </h2>
            <p>
              We care about what happens
              <br />
              after the code is written.
            </p>
          </div>
          <div className="why-grid">
            <article className="why-feature">
              <div className="partner-art">
                <div className="partner-core">
                  <Layers3 size={40} strokeWidth={1} />
                </div>
                <span className="partner-small one">
                  <Code2 />
                </span>
                <span className="partner-small two">
                  <Orbit />
                </span>
                <span className="partner-small three">
                  <Component />
                </span>
              </div>
              <h3>Business-first. Always.</h3>
              <p>
                Every technical decision starts with your goals. We focus on what your product needs
                to accomplish, then find the right way to build it.
              </p>
            </article>
            {[
              [
                Code2,
                'Clean, maintainable code',
                'A clear foundation makes your product easier to understand, support, and improve.',
              ],
              [
                MessageSquare,
                'Transparent communication',
                'Shared priorities, visible progress, and thoughtful conversations throughout delivery.',
              ],
              [
                ShieldCheck,
                'Security by design',
                'Data access, validation, and protection considered from the architecture onward.',
              ],
              [Scaling, 'Room to grow', 'Modular systems that can evolve as your needs change.'],
              [
                RefreshCw,
                'Always improving',
                'A practical path for learning, refining, and moving your product forward.',
              ],
            ].map(([Icon, t, d], i) => {
              const I = Icon as typeof Code2;
              return (
                <article key={i} className={`why-item why-${i}`}>
                  <I size={25} strokeWidth={1.4} />
                  <h3>{String(t)}</h3>
                  <p>{String(d)}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <Process />
      <section className="section technology-section">
        <div className="container">
          <div className="section-heading">
            <h2>
              Built with the
              <br />
              right technology.
            </h2>
            <div>
              <p>
                Tools follow the challenge.
                <br />
                Never the other way around.
              </p>
              <Link className="text-link" href="/technologies">
                Explore our approach <Plus size={16} />
              </Link>
            </div>
          </div>
          <TechnologyTabs />
        </div>
      </section>
      <section className="section industry-section light">
        <div className="container">
          <div className="section-heading">
            <h2>
              Technology that understands
              <br />
              your industry.
            </h2>
            <p>
              Different challenges.
              <br />
              Considered solutions.
            </p>
          </div>
          <IndustryGrid />
        </div>
      </section>
      <section className="section about-home">
        <div className="container about-home-grid">
          <div className="about-art" aria-label="Geometric artwork representing collaboration">
            <div className="about-orbit" />
            <div className="about-cube cube-one" />
            <div className="about-cube cube-two" />
            <div className="about-cube cube-three" />
            <span>DIFFERENT PERSPECTIVES. SHARED POSSIBILITY.</span>
          </div>
          <div>
            <h2>
              Curiosity drives us.
              <br />
              Technology defines us.
            </h2>
            <p>
              We’re a software development company that brings creative thinking, thoughtful design,
              and reliable engineering to the same table.
            </p>
            <p>
              We ask better questions. Connect the dots. And turn a shared ambition into something
              useful.
            </p>
            <Link className="text-link" href="/about">
              Get to know us <Plus size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section faq-section light">
        <div className="container faq-grid">
          <div>
            <h2>
              Good questions.
              <br />
              Clear answers.
            </h2>
            <p>
              A little clarity before
              <br />
              we get started.
            </p>
            <Link className="text-link dark-link" href="/contact">
              Have another question? <Plus size={16} />
            </Link>
          </div>
          <FAQ items={faq} />
        </div>
      </section>
      <section className="section insights-section">
        <div className="container">
          <div className="section-heading">
            <h2>
              A little perspective.
              <br />A better way forward.
            </h2>
            <Link className="text-link" href="/insights">
              Explore insights <Plus size={16} />
            </Link>
          </div>
          <ArticleCards />
        </div>
      </section>
      <CTA />
    </>
  );
}
