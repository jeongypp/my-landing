import { content } from './content'
import Waitlist from './components/Waitlist'
import './App.css'

function RecordIcon({ type }) {
  if (type === 'phone') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.2 3.5 10 8.2 8.1 10c1.4 2.8 3.2 4.6 6 6l1.8-1.9 4.7 2.8-.7 3.1c-.2.8-.9 1.3-1.7 1.3C10 21 3 14 2.7 5.8c0-.8.5-1.5 1.3-1.7l3.2-.6Z" />
      </svg>
    )
  }
  if (type === 'message') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 4h16v12H9l-5 4V4Zm4 5h8M8 12h5" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M7 10h3M7 14h6M16.5 12h1" />
    </svg>
  )
}

function App() {
  const { hero, worries, records, method, faq, waitlist } = content

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={content.brand}>
            <span className="brand-mark" aria-hidden="true">{content.brandMark}</span>
            <span>{content.brand}</span>
          </a>
          <nav className="nav" aria-label={content.navLabel}>
            {content.nav.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
            <a className="nav-cta" href={`#${waitlist.id}`}>{content.navCta}</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" id="top">
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">{hero.eyebrow}</p>
              <h1>{hero.title}</h1>
              <p className="hero-description">{hero.description}</p>
              <a className="primary-button" href={`#${waitlist.id}`}>
                {hero.cta}
                <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="hero-visual" aria-label={hero.visualLabel}>
              <div className="document-card document-back">
                <span />
                <span />
                <span />
              </div>
              <div className="document-card document-main">
                <div className="document-heading">
                  <span className="document-icon" aria-hidden="true">문</span>
                  <div>
                    <strong>{hero.visualTitle}</strong>
                    <small>{hero.visualSubtitle}</small>
                  </div>
                </div>
                {hero.visualRows.map((row) => (
                  <div className="record-row" key={row.title}>
                    <span className="row-icon">{row.icon}</span>
                    <span>{row.title}</span>
                    <b>{row.status}</b>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section worries-section" id={worries.id}>
          <div className="container">
            <h2>{worries.title}</h2>
            <div className="worry-grid">
              {worries.cards.map((card, index) => (
                <article className="worry-card" key={card}>
                  <span className="card-number">0{index + 1}</span>
                  <p>{card}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section records-section" id={records.id}>
          <div className="container">
            <div className="section-heading">
              <h2>{records.title}</h2>
              <p>{records.description}</p>
            </div>
            <div className="record-grid">
              {records.cards.map((card) => (
                <article className="record-card" key={card.title}>
                  <div className="record-card-icon"><RecordIcon type={card.icon} /></div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section method-section" id={method.id}>
          <div className="container method-inner">
            <div className="method-copy">
              <p className="eyebrow">{method.eyebrow}</p>
              <h2>{method.title}</h2>
              <p>{method.description}</p>
            </div>
            <div className="method-steps" aria-label={method.ariaLabel}>
              {method.steps.map((step, index) => (
                <div key={step}>
                  <span>{index + 1}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section" id={faq.id}>
          <div className="container faq-inner">
            <h2>{faq.title}</h2>
            <div className="faq-list">
              {faq.items.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Waitlist waitlist={waitlist} />
      </main>

      <footer className="footer">
        <div className="container">
          <a className="brand" href="#top" aria-label={content.brand}>
            <span className="brand-mark" aria-hidden="true">{content.brandMark}</span>
            <span>{content.brand}</span>
          </a>
          <p>© {content.footer.copyright}</p>
        </div>
      </footer>
    </div>
  )
}

export default App
