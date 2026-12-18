import { useEffect, useState, type FormEvent, type ReactNode } from "react";

const CONTACT_EMAIL = "knjenga545@gmail.com";
const CONTACT_PHONE = "0739813474";

type IconName =
  | "arrow"
  | "arrowDown"
  | "arrowUpRight"
  | "building"
  | "chevron"
  | "globe"
  | "mail"
  | "megaphone"
  | "menu"
  | "phone"
  | "search"
  | "server"
  | "shop"
  | "social"
  | "close";

function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const glyphs: Record<IconName, ReactNode> = {
    arrow: <path d="M4.5 12h14m-6-6 6 6-6 6" />,
    arrowDown: <path d="M12 4v15m-6-6 6 6 6-6" />,
    arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
    building: (
      <>
        <path d="M4 20h16M6 20V8l6-4 6 4v12M9 10h.01M15 10h.01M9 14h.01M15 14h.01M11 20v-3h2v3" />
      </>
    ),
    chevron: <path d="m7 10 5 5 5-5" />,
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    megaphone: (
      <>
        <path d="m4 14 3 1.5L19 20V4L7 8.5 4 10v4Z" />
        <path d="M7 15.5 9 20h3l-2-5.5M19 9l2-1M19 15l2 1" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    phone: (
      <path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-4.5-2-2 2a14 14 0 0 1-5.5-5.5l2-2L9 3H7Z" />
    ),
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.5 4.5" />
      </>
    ),
    server: (
      <>
        <rect x="4" y="4" width="16" height="7" rx="1.5" />
        <rect x="4" y="13" width="16" height="7" rx="1.5" />
        <path d="M8 7.5h.01M8 16.5h.01M12 7.5h5M12 16.5h5" />
      </>
    ),
    shop: (
      <>
        <path d="M4 10v10h16V10M3 4h18l-1.5 6H4.5L3 4ZM9 20v-6h6v6" />
        <path d="M8 10a2 2 0 0 0 4 0 2 2 0 0 0 4 0" />
      </>
    ),
    social: (
      <>
        <circle cx="7" cy="7" r="3" />
        <circle cx="17" cy="7" r="3" />
        <circle cx="12" cy="17" r="3" />
        <path d="m9.5 9 1.2 5M14.5 9l-1.2 5M10 7h4" />
      </>
    ),
    close: <path d="m6 6 12 12M18 6 6 18" />,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {glyphs[name]}
    </svg>
  );
}

const services = [
  {
    number: "01",
    icon: "globe" as const,
    title: "Website design",
    summary: "Responsive sites for businesses, schools and personal brands.",
    detail:
      "From a focused one-page site to a complete multi-page website, we make your online home clear, useful and easy to navigate on every screen.",
  },
  {
    number: "02",
    icon: "building" as const,
    title: "Institution branding",
    summary: "A clear, consistent identity for your organization.",
    detail:
      "Bring your institution's story together with thoughtful brand direction, promotional design and a consistent look across your digital touchpoints.",
  },
  {
    number: "03",
    icon: "megaphone" as const,
    title: "Digital advertising",
    summary: "Campaigns that help the right people notice you.",
    detail:
      "We create digital advertising and social media marketing that connect your message to the people you want to reach, with a plan shaped around your goals.",
  },
  {
    number: "04",
    icon: "search" as const,
    title: "Search Engine Optimization (SEO)",
    summary: "A stronger, more discoverable foundation for search.",
    detail:
      "Useful page structure, considered metadata and on-page SEO give search engines a clearer picture of your website and what you offer.",
  },
  {
    number: "05",
    icon: "shop" as const,
    title: "Online shops",
    summary: "A simple, welcoming way to showcase and sell online.",
    detail:
      "Product pages, clear browsing and a straightforward shopping journey help customers find what they need and take the next step with confidence.",
  },
  {
    number: "06",
    icon: "server" as const,
    title: "Domain and hosting",
    summary: "The essentials to get your new website online.",
    detail:
      "Get help connecting your domain and hosting. A free domain and one year of hosting are available with eligible website projects.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Listen",
    description:
      "We start with your goals, your audience and the work you want your website to do.",
  },
  {
    number: "02",
    title: "Create",
    description:
      "Together, we shape the look, content and functionality around what matters most.",
  },
  {
    number: "03",
    title: "Launch",
    description:
      "We get your new presence ready for the world and help you take the next step.",
  },
];

function gmailComposeUrl(subject = "Website enquiry", body = "") {
  const query = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: CONTACT_EMAIL,
    su: subject,
    ...(body ? { body } : {}),
  });

  return `https://mail.google.com/mail/?${query.toString()}`;
}

export default function App() {
  const [activeService, setActiveService] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const handleInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const replyEmail = String(formData.get("email") ?? "").trim();
    const service = String(formData.get("service") ?? "").trim();
    const project = String(formData.get("project") ?? "").trim();
    const subject = `Website enquiry from ${name}`;
    const body = [
      `Hello, my name is ${name}.`,
      `My email address is ${replyEmail}.`,
      `I'm interested in: ${service}.`,
      "",
      project,
    ].join("\n");

    const gmailWindow = window.open(gmailComposeUrl(subject, body), "_blank");

    if (gmailWindow) {
      gmailWindow.opener = null;
      setFormStatus("Your message is ready in Gmail. Review it there, then press send.");
    } else {
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setFormStatus("Your email app is opening with your message ready to send.");
    }
  };

  return (
    <div className="site-shell">
      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero__backdrop" aria-hidden="true">
            <img src="/images/digital-world-hero.jpg" alt="" />
            <div className="hero__shade" />
          </div>

          <header className="site-header">
            <a className="brand" href="#home" aria-label="WD Digital home">
              <span className="brand__mark">WD</span>
              <span className="brand__text">
                <strong>WD DIGITAL</strong>
                <span>WEB DESIGN + ADVERTISING</span>
              </span>
            </a>

            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>

            <nav
              className={`site-nav${menuOpen ? " site-nav--open" : ""}`}
              id="primary-navigation"
              aria-label="Main navigation"
            >
              <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
              <a href="#approach" onClick={() => setMenuOpen(false)}>Our approach</a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            </nav>
          </header>

          <div className="hero__content">
            <p className="eyebrow hero__eyebrow">
              <span className="eyebrow__line" />
              Website design &amp; institution advertising
            </p>
            <h1 id="hero-title" className="hero__title">
              Design.<br />
              Promote.<br />
              <span>Grow.</span>
            </h1>
            <p className="hero__description">
              Thoughtful websites, memorable branding and digital campaigns to help your next chapter take off.
            </p>
            <div className="hero__actions">
              <a className="button button--bright" href="#contact">
                Start a project <Icon name="arrow" />
              </a>
              <a className="text-link hero__secondary" href="#services">
                Explore services <Icon name="arrowDown" />
              </a>
            </div>
          </div>

        </section>

        <section className="services-section" id="services" aria-labelledby="services-title">
          <div className="section-wrap">
            <div className="section-heading reveal">
              <div>
                <p className="eyebrow eyebrow--blue">What we do</p>
                <h2 id="services-title">Everything your<br className="desktop-break" /> online presence needs.</h2>
              </div>
              <p className="section-heading__intro">
                From the first idea to your next campaign, get the right creative and digital support in one place.
              </p>
            </div>

            <div className="services-list" aria-label="Our services">
              {services.map((service, index) => {
                const isOpen = activeService === index;
                const detailId = `service-detail-${index}`;

                return (
                  <article className={`service-item reveal${isOpen ? " service-item--open" : ""}`} key={service.number}>
                    <button
                      className="service-item__trigger"
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={detailId}
                      onClick={() => setActiveService(isOpen ? null : index)}
                    >
                      <span className="service-item__number">{service.number}</span>
                      <span className="service-item__icon"><Icon name={service.icon} /></span>
                      <span className="service-item__copy">
                        <strong>{service.title}</strong>
                        <span>{service.summary}</span>
                      </span>
                      <span className="service-item__chevron"><Icon name="chevron" /></span>
                    </button>
                    <div className="service-item__detail" id={detailId} hidden={!isOpen}>
                      <p>{service.detail}</p>
                      <a href={gmailComposeUrl(`Enquiry about ${service.title}`)} target="_blank" rel="noreferrer">
                        Ask about this service <Icon name="arrowUpRight" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="services-note reveal">
              Free domain and one-year hosting available with eligible website projects.
            </p>
          </div>
        </section>

        <section className="approach-section" id="approach" aria-labelledby="approach-title">
          <div className="section-wrap approach-wrap">
            <div className="approach-heading reveal">
              <p className="eyebrow"><span className="eyebrow__line" />A simple, collaborative process</p>
              <h2 id="approach-title">Good work starts<br />with a good conversation.</h2>
              <p>Clear communication at every step, from your first idea to launch day.</p>
            </div>

            <div className="process-list">
              {processSteps.map((step, index) => (
                <article className="process-step reveal" key={step.number}>
                  <span className="process-step__number">{step.number}</span>
                  <span className="process-step__rule" aria-hidden="true" />
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  {index < processSteps.length - 1 && <span className="process-step__connector" aria-hidden="true" />}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="section-wrap contact-wrap">
            <div className="contact-copy reveal">
              <p className="eyebrow"><span className="eyebrow__line" />Let's make it happen</p>
              <h2 id="contact-title">Have a project<br />in mind?</h2>
              <p className="contact-copy__text">
                Tell us what you are looking to build. We will get back to you and help find the right next step.
              </p>

              <div className="contact-direct">
                <a className="contact-direct__item" href={`tel:${CONTACT_PHONE}`}>
                  <span className="contact-direct__icon"><Icon name="phone" /></span>
                  <span>
                    <small>Call us</small>
                    <strong>073 981 3474</strong>
                  </span>
                  <Icon name="arrowUpRight" className="contact-direct__arrow" />
                </a>
                <a className="contact-direct__item" href={`mailto:${CONTACT_EMAIL}`}>
                  <span className="contact-direct__icon"><Icon name="mail" /></span>
                  <span>
                    <small>Email us</small>
                    <strong>{CONTACT_EMAIL}</strong>
                  </span>
                  <Icon name="arrowUpRight" className="contact-direct__arrow" />
                </a>
              </div>

              <a className="gmail-link" href={gmailComposeUrl("Website enquiry")} target="_blank" rel="noreferrer">
                Open Gmail <Icon name="arrowUpRight" />
              </a>
            </div>

            <form className="inquiry-form reveal" onSubmit={handleInquiry}>
              <div className="form-heading">
                <span className="form-heading__number">NEW PROJECT</span>
                <h3>Start a conversation</h3>
              </div>
              <label className="form-field">
                <span>Your name</span>
                <input autoComplete="name" name="name" placeholder="Name" required />
              </label>
              <label className="form-field">
                <span>Email address</span>
                <input autoComplete="email" name="email" type="email" placeholder="you@example.com" required />
              </label>
              <label className="form-field">
                <span>What do you need?</span>
                <select name="service" defaultValue="" required>
                  <option value="" disabled>Select a service</option>
                  {services.map((service) => <option key={service.number} value={service.title}>{service.title}</option>)}
                  <option value="Something else">Something else</option>
                </select>
              </label>
              <label className="form-field">
                <span>Tell us a little about it</span>
                <textarea name="project" placeholder="A few details about your project..." rows={3} required />
              </label>
              <div className="form-submit-row">
                <button className="button button--bright" type="submit">
                  Send an enquiry <Icon name="arrow" />
                </button>
                <span className="form-submit-note">Opens a pre-filled Gmail draft.</span>
              </div>
              <p className="form-status" role="status" aria-live="polite">{formStatus}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap site-footer__inner">
          <a className="brand brand--footer" href="#home" aria-label="WD Digital, back to top">
            <span className="brand__mark">WD</span>
            <span className="brand__text">
              <strong>WD DIGITAL</strong>
              <span>WEB DESIGN + ADVERTISING</span>
            </span>
          </a>
          <p>Design. Promote. Grow.</p>
          <a className="footer-top" href="#home">Back to top <Icon name="arrowUpRight" /></a>
          <span className="site-footer__copyright">&copy; {new Date().getFullYear()} WD Digital</span>
        </div>
      </footer>
    </div>
  );
}