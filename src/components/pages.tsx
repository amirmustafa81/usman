import Link from 'next/link';
import { Plus, Check, Layers3, Code2, Compass, MessagesSquare } from 'lucide-react';
import { services, projects, faq, articles, stack } from '@/lib/content';
import { CTA, ServiceCards, Process, ArticleCards } from './sections';
import { FAQ, ContactForm, WorkGallery, TechnologyTabs } from './ui';
import { ServiceArt, ProjectVisual } from './artwork';
export function Breadcrumb({ items }: { items: [string, string][] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {items.map(([t, p], i) => (
        <span key={p}>
          <span aria-hidden="true">/</span>
          {i === items.length - 1 ? (
            <span aria-current="page">{t}</span>
          ) : (
            <Link href={p}>{t}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}
export function PageIntro({
  title,
  description,
  children,
}: {
  title: React.ReactNode;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="page-intro container">
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
    </section>
  );
}
export function ServicesPage() {
  return (
    <>
      <div className="container">
        <Breadcrumb items={[['Services', '/services']]} />
      </div>
      <PageIntro
        title={
          <>
            Good ideas deserve
            <br />
            <em>great engineering.</em>
          </>
        }
        description="One thoughtful partner, from your first digital touchpoint to the systems behind your business."
      />
      <section className="section light">
        <div className="container">
          <ServiceCards />
        </div>
      </section>
      <section className="section container service-choice">
        <h2>
          Start with the challenge.
          <br />
          We’ll find the right approach.
        </h2>
        <div>
          <p>
            You don’t need a complete specification to start a conversation. Tell us what you’re
            trying to achieve, who it’s for, and what stands in the way.
          </p>
          <p>
            We can help define a focused first release or plan improvements to an existing product.
          </p>
          <Link href="/contact" className="button">
            Discuss Your Project <Plus size={18} />
          </Link>
        </div>
      </section>
      <Process />
      <CTA />
    </>
  );
}
export function ServicePage({ service: s }: { service: (typeof services)[number] }) {
  return (
    <>
      <div className="container">
        <Breadcrumb
          items={[
            ['Services', '/services'],
            [s.name, '/services/' + s.slug],
          ]}
        />
      </div>
      <section className={`service-detail-hero container ${s.slug}`}>
        <div>
          <p className="page-category">{s.name}</p>
          <h1>{s.tag}</h1>
          <p>{s.intro}</p>
          <Link href="/contact" className="button">
            Let’s Talk {s.short} <Plus size={17} />
          </Link>
        </div>
        <ServiceArt type={s.slug} />
      </section>
      <section className="section light">
        <div className="container">
          <div className="section-heading">
            <h2>
              Built around
              <br />
              what you need.
            </h2>
            <p>{s.description}</p>
          </div>
          <div className="capabilities-list">
            {s.capabilities.map((c) => (
              <div key={c}>
                <Check size={20} />
                <h3>{c}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section container challenge-grid">
        <div>
          <h2>
            Make the hard
            <br />
            parts simpler.
          </h2>
          <p>Start with the friction. Design for a better way forward.</p>
        </div>
        <div>
          <h3>The challenges</h3>
          {s.challenges.map((c) => (
            <p className="challenge-line" key={c}>
              {c}
            </p>
          ))}
        </div>
        <div>
          <h3>The possibilities</h3>
          {s.solutions.map((c) => (
            <p className="challenge-line" key={c}>
              {c}
            </p>
          ))}
        </div>
      </section>
      <section className="section service-tech">
        <div className="container">
          <h2>A considered foundation.</h2>
          <div className="tags large-tags">
            {s.tech.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <p>
            Potential technologies for discussion. Final recommendations depend on your
            requirements; company expertise remains subject to confirmation.
          </p>
        </div>
      </section>
      <Process />
      <section className="section container">
        <div className="section-heading">
          <h2>
            A glimpse of
            <br />
            what’s possible.
          </h2>
          <span>Illustrative product concepts</span>
        </div>
        {projects
          .filter((p) =>
            s.short === 'Mobile'
              ? p.tone === 'cyan'
              : s.short === 'Software'
                ? p.tone === 'green'
                : p.tone === 'violet',
          )
          .map((p) => (
            <Link href={'/work/' + p.slug} key={p.slug} className="related-project">
              <ProjectVisual tone={p.tone} />
              <div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <span className="text-link">
                  Explore concept <Plus size={18} />
                </span>
              </div>
            </Link>
          ))}
      </section>
      <section className="section light">
        <div className="container faq-grid">
          <h2>A little more clarity.</h2>
          <FAQ items={s.faq} />
        </div>
      </section>
      <CTA />
    </>
  );
}
export function WorkPage() {
  return (
    <>
      <div className="container">
        <Breadcrumb items={[['Our Work', '/work']]} />
      </div>
      <PageIntro
        title={
          <>
            Possibility,
            <br />
            <em>made tangible.</em>
          </>
        }
        description="An exploration of purposeful interfaces, connected systems, and products designed around people."
      >
        <p className="notice">
          All projects shown are self-initiated concepts. They demonstrate design directions, rather
          than client engagements or measured business results.
        </p>
      </PageIntro>
      <section className="section container gallery-section">
        <WorkGallery />
      </section>
      <CTA />
    </>
  );
}
export function CaseStudy({ project: p }: { project: (typeof projects)[number] }) {
  return (
    <>
      <div className="container">
        <Breadcrumb
          items={[
            ['Our Work', '/work'],
            [p.name, '/work/' + p.slug],
          ]}
        />
      </div>
      <section className="case-intro container">
        <span className="concept-badge">SELF-INITIATED CONCEPT</span>
        <h1>
          {p.name}
          <span> / {p.type}</span>
        </h1>
        <p>{p.description}</p>
        <div className="tags">
          {p.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </section>
      <div className="container case-visual">
        <ProjectVisual tone={p.tone} />
      </div>
      <section className="section container case-body">
        <div>
          <h2>A product exploration.</h2>
          <p>
            This concept explores a potential product direction. The interface data is illustrative;
            no client engagement, live deployment, or business outcomes are claimed.
          </p>
        </div>
        <div>
          <h3>The challenge</h3>
          <p>{p.challenge}</p>
          <h3>The proposed solution</h3>
          <p>{p.solution}</p>
          <h3>Design & development approach</h3>
          <p>
            Start by mapping the core journey, validate the hierarchy through an interactive
            prototype, then implement reusable interface components and the necessary data
            boundaries. Accessibility, loading states, error recovery, and responsive behavior
            belong in the plan from the start.
          </p>
          <h3>Potential technology foundation</h3>
          <p>
            {p.tech.join(', ')}. This is an illustrative architecture direction, subject to
            requirements and feasibility review.
          </p>
          <h3>What this concept demonstrates</h3>
          <p>
            A visual and interaction direction for discussion. User testing and implementation would
            be required to evaluate usability, performance, security, and business impact.
          </p>
        </div>
      </section>
      <div className="container case-next">
        <Link href="/work" className="text-link">
          Explore all concepts <Plus size={18} />
        </Link>
      </div>
      <CTA />
    </>
  );
}
export function TechnologiesPage() {
  return (
    <>
      <div className="container">
        <Breadcrumb items={[['Technologies', '/technologies']]} />
      </div>
      <PageIntro
        title={
          <>
            The right tools.
            <br />
            <em>For the right reasons.</em>
          </>
        }
        description="Technology is a choice with consequences. We start with your goals, your constraints, and the people who will use and maintain your product."
      />
      <section className="section container">
        <TechnologyTabs />
      </section>
      <section className="section light">
        <div className="container tech-principles">
          <h2>
            A stack that serves
            <br />
            the product.
          </h2>
          <div>
            {[
              [
                'Fit before familiarity',
                'The product’s requirements, integrations, and operating environment should guide the shortlist.',
              ],
              [
                'Clarity over complexity',
                'Maintainable systems make it easier for teams to support and improve what they build.',
              ],
              [
                'Consider the whole lifecycle',
                'Hosting, testing, security updates, and team skills matter as much as the first release.',
              ],
            ].map(([t, d]) => (
              <article key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section container">
        <h2>Explore the ecosystem.</h2>
        <p className="section-description">
          A discussion guide, pending confirmation of company expertise.
        </p>
        <div className="stack-table">
          {Object.entries(stack).map(([c, tech]) => (
            <div key={c}>
              <h3>{c}</h3>
              <p>{tech.join(' / ')}</p>
            </div>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
export function AboutPage() {
  return (
    <>
      <div className="container">
        <Breadcrumb items={[['About Us', '/about']]} />
      </div>
      <PageIntro
        title={
          <>
            Curiosity drives us.
            <br />
            <em>Technology defines us.</em>
          </>
        }
        description="Unique Lab brings creative thinking, thoughtful design, and reliable engineering together to turn ambitious ideas into useful digital products."
      />
      <section className="about-manifesto">
        <div className="container">
          <Layers3 size={70} strokeWidth={1} />
          <h2>
            Good products begin
            <br />
            with better questions.
          </h2>
          <p>
            What does the business need? Where do users get stuck? What should be simpler? We
            believe the most useful work happens when strategy, design, and engineering share the
            same conversation.
          </p>
        </div>
      </section>
      <section className="section light">
        <div className="container mission-grid">
          <article>
            <span>OUR MISSION</span>
            <h2>Build with purpose.</h2>
            <p>
              Help businesses turn real challenges into clear, useful digital solutions through
              thoughtful collaboration and dependable engineering.
            </p>
          </article>
          <article>
            <span>OUR VISION</span>
            <h2>Make room for possibility.</h2>
            <p>
              A future where technology gives organizations the clarity and capability to do their
              best work.
            </p>
          </article>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <h2>
            What shapes
            <br />
            the work.
          </h2>
          <p>
            Principles we want every
            <br />
            product decision to reflect.
          </p>
        </div>
        <div className="values-grid">
          {[
            [
              Compass,
              'Purpose before process',
              'Understand why something matters before deciding how to build it.',
            ],
            [
              Code2,
              'Care in the details',
              'Clear architecture and considered interfaces are part of the same craft.',
            ],
            [
              MessagesSquare,
              'Shared understanding',
              'Make decisions visible and bring questions into the conversation early.',
            ],
            [
              Layers3,
              'Partnership over handoff',
              'Plan for the people who will use, maintain, and evolve the product.',
            ],
          ].map(([I, t, d], i) => {
            const Icon = I as typeof Compass;
            return (
              <article key={i}>
                <Icon size={30} strokeWidth={1.3} />
                <h3>{String(t)}</h3>
                <p>{String(d)}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="section about-partnership container">
        <h2>
          A shared ambition.
          <br />A thoughtful way forward.
        </h2>
        <div>
          <p>
            We approach software development as a partnership. That means defining goals together,
            being honest about tradeoffs, and building a shared understanding of what success should
            look like.
          </p>
          <p>
            Specific scope, delivery responsibilities, ownership, and support arrangements are
            agreed for each engagement.
          </p>
          <Link className="button" href="/contact">
            Get to Know Us <Plus size={17} />
          </Link>
        </div>
      </section>
      <CTA />
    </>
  );
}
export function InsightsPage() {
  return (
    <>
      <div className="container">
        <Breadcrumb items={[['Insights', '/insights']]} />
      </div>
      <PageIntro
        title={
          <>
            A little perspective.
            <br />
            <em>A better way forward.</em>
          </>
        }
        description="Practical notes on the decisions behind useful digital products. Written for the people turning an idea into a plan."
      />
      <section className="section container">
        <ArticleCards />
      </section>
      <CTA />
    </>
  );
}
export function ArticlePage({ article: a }: { article: (typeof articles)[number] }) {
  return (
    <>
      <div className="container">
        <Breadcrumb
          items={[
            ['Insights', '/insights'],
            [a.title, '/insights/' + a.slug],
          ]}
        />
      </div>
      <article className="article-page container">
        <header>
          <p className="article-category">
            {a.category} <span>· {a.read}</span>
          </p>
          <h1>{a.title}</h1>
          <p className="article-lead">{a.intro}</p>
          <span className="article-byline">Unique Lab editorial · December 4, 2026</span>
        </header>
        <div className="article-prose">
          {a.sections.map(([h, p]) => (
            <section key={h}>
              <h2>{h}</h2>
              <p>{p}</p>
            </section>
          ))}
          <aside>
            Every product has different constraints. These are planning considerations, rather than
            a technical recommendation for a specific project.
          </aside>
          <Link className="text-link" href="/insights">
            Explore more insights <Plus size={16} />
          </Link>
        </div>
      </article>
      <CTA />
    </>
  );
}
export function ContactPage() {
  const configured = !!process.env.INQUIRY_WEBHOOK_URL;
  return (
    <>
      <div className="container">
        <Breadcrumb items={[['Contact', '/contact']]} />
      </div>
      <section className="contact-layout container">
        <div className="contact-copy">
          <h1>
            Let’s build
            <br />
            <em>what’s next.</em>
          </h1>
          <p>
            An idea, a challenge, or a product ready for its next chapter. We’d love to hear what
            you have in mind.
          </p>
          <div className="contact-expect">
            <h3>A good place to start.</h3>
            <p>
              Share what you know. Your goals, your users, your constraints. We can explore the rest
              together.
            </p>
            <ul>
              <li>
                <Check size={16} /> Tell us about your idea
              </li>
              <li>
                <Check size={16} /> Outline your priorities
              </li>
              <li>
                <Check size={16} /> Explore a practical next step
              </li>
            </ul>
          </div>
          <div className="contact-symbol" aria-hidden="true">
            <Layers3 size={100} strokeWidth={0.7} />
          </div>
        </div>
        <div className="contact-form-panel">
          <h2>
            A few details.
            <br />A world of possibilities.
          </h2>
          {!configured && (
            <p className="integration-notice">
              <strong>Development preview</strong>Inquiry delivery is not configured. Submissions
              cannot be sent yet, and this form will not report a successful delivery.
            </p>
          )}
          <ContactForm />
        </div>
      </section>
    </>
  );
}
export function LegalPage({ privacy }: { privacy: boolean }) {
  return (
    <>
      <div className="container">
        <Breadcrumb
          items={[
            [
              privacy ? 'Privacy Policy' : 'Terms & Conditions',
              privacy ? '/privacy-policy' : '/terms-and-conditions',
            ],
          ]}
        />
      </div>
      <article className="legal-page container">
        <span className="concept-badge">DRAFT · OWNER REVIEW REQUIRED</span>
        <h1>{privacy ? 'Privacy policy' : 'Terms & conditions'}</h1>
        <p className="article-lead">
          This preliminary notice needs owner and legal review before the website is launched. It
          does not establish unapproved contractual commitments.
        </p>
        {(privacy
          ? [
              [
                'Information you choose to share',
                'The project inquiry form requests contact details and information about your project. Avoid including passwords, payment information, health records, or other sensitive data in your message.',
              ],
              [
                'How inquiries are handled',
                'When delivery is configured, inquiries are transmitted to the owner’s selected backend service so the team can consider and respond to your request. In the unconfigured development preview, inquiries are not delivered.',
              ],
              [
                'Technical data and spam protection',
                'The form uses a hidden spam field, elapsed-time checks, and request limits. The server processes a hashed network identifier temporarily for abuse prevention. Hosting and delivery providers may also process technical request data.',
              ],
              [
                'Cookies and analytics',
                'This implementation does not add advertising cookies or analytics trackers. The owner should update this notice if third-party analytics or other services are introduced.',
              ],
              [
                'Retention, rights, and contact',
                'The owner must confirm the legal entity, jurisdiction, data retention periods, service providers, international transfer arrangements, and a verified privacy contact before accepting public inquiries.',
              ],
              [
                'Before publication',
                'Replace this draft with a reviewed notice reflecting the actual deployment and the applicable requirements.',
              ],
            ]
          : [
              [
                'Using this website',
                'The website introduces Unique Lab and its proposed services. Information is provided for general project discussions and may change as the business details are confirmed.',
              ],
              [
                'Concept work and editorial content',
                'Portfolio projects are clearly labeled self-initiated concepts. Interface data and proposed technology selections are illustrative. No client outcomes, partnerships, or delivered project results are implied.',
              ],
              [
                'Project engagements',
                'A project inquiry does not create a contract. Scope, fees, delivery, intellectual property, licensing, confidentiality, and support obligations must be agreed in a separate written contract.',
              ],
              [
                'Responsible use',
                'Use the site and inquiry form for legitimate requests. Do not submit malicious content, attempt unauthorized access, or interfere with availability.',
              ],
              [
                'Owner information and legal review',
                'The legal entity, registered details, governing law, dispute process, liability terms, and verified contact information remain to be supplied and reviewed before public launch.',
              ],
            ]
        ).map(([h, p]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </section>
        ))}
      </article>
    </>
  );
}
