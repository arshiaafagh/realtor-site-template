import LeadCapture from "./components/LeadCapture";

const listings = [
  [
    "Toronto",
    "$2,895,000",
    "3 bd · 3 ba · Detached",
    "Roncesvalles · Sample listing",
    "Modern detached house at dusk",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Mississauga",
    "$1,195,000",
    "2 bd · 2 ba · Condo",
    "Port Credit · Sample listing",
    "Bright modern condominium living room",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Oakville",
    "$2,395,000",
    "4 bd · 3 ba · Detached",
    "Old Oakville · Sample listing",
    "Family home with landscaped front garden",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "North York",
    "$1,649,000",
    "3+1 bd · 3 ba · Semi-detached",
    "Lawrence Park · Sample listing",
    "Contemporary home entrance in the evening",
    "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=900&q=85",
  ],
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Pedram Nasiri home">
          <img src="/remax-ycr-cream.png" alt="RE/MAX Your Community Realty" />
        </a>
        <nav aria-label="Primary navigation">
          <a href="#homes">Homes</a>
          <a href="#cities">Cities</a>
          <a href="#access">Market updates</a>
        </nav>
        <div className="header-contact">
          <span>Pedram Nasiri · Sales Representative</span>
          <a
            className="button button--outline button--small"
            href="tel:+16478399647"
            aria-label="Call Pedram Nasiri at 647-839-9647"
          >
            647-839-9647
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div
            className="hero-backdrop"
            role="img"
            aria-label="Toronto homes at blue hour with the CN Tower in the distance"
          />
          <div className="hero-overlay" />
          <div className="hero-copy">
            <address className="hero-contact">
              <span>Pedram Nasiri · Sales Representative</span>
              <a href="tel:+16478399647">647-839-9647</a>
            </address>
            <h1 id="hero-title">
              A clearer way to
              <br className="hero-title-break" /> move through the city.
            </h1>
            <p>
              Curated homes, neighbourhood context, and the sales data that
              helps the next move feel considered.
            </p>
            <div className="hero-actions">
              <a className="button button--primary" href="#homes">
                Explore sample homes <span aria-hidden="true">→</span>
              </a>
              <a className="button button--ghost" href="#access">
                Get in touch <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <aside className="market-panel" aria-label="Sample market search">
            <p className="panel-title">Search the market</p>
            <div className="search-grid">
              <div className="search-field">
                <span>Neighbourhood</span>
                <strong>All neighbourhoods</strong>
              </div>
              <div className="search-field">
                <span>Property type</span>
                <strong>All property types</strong>
              </div>
              <div className="search-field">
                <span>Price range</span>
                <strong>No min — no max</strong>
              </div>
              <div className="search-field">
                <span>Bedrooms</span>
                <strong>Any</strong>
              </div>
            </div>
            <div className="panel-footer">
              <span>Preview only · Full search with access</span>
              <a href="#access">
                Get access <span aria-hidden="true">→</span>
              </a>
            </div>
          </aside>
        </section>

        <section
          className="listings section-wrap"
          id="homes"
          aria-labelledby="homes-title"
        >
          <div className="section-intro">
            <h2 id="homes-title">
              A small read on what’s moving across the GTA.
            </h2>
            <p>
              These illustrative listings show the intended experience until the
              TRREB feed is connected.
            </p>
            <a className="text-link" href="#access">
              See what full access includes <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="listing-grid">
            {listings.map(([city, price, details, disclosure, alt, image]) => (
              <article className="listing-card" key={city}>
                <img src={image} alt={alt} />
                <div className="listing-meta">
                  <span>{city}</span>
                  <strong>{price}</strong>
                </div>
                <p>{details}</p>
                <small>{disclosure}</small>
              </article>
            ))}
          </div>
        </section>

        <section
          className="city-access section-wrap"
          id="cities"
          aria-labelledby="cities-title"
        >
          <div className="city-heading">
            <h2 id="cities-title">The GTA is not one market.</h2>
            <p>
              Start with a city, then get the finer-grain details when you’re
              ready.
            </p>
          </div>
          <LeadCapture />
        </section>
      </main>

      <footer className="site-footer">
        <img src="/remax-ycr-dark.png" alt="RE/MAX Your Community Realty" />
        <address className="footer-contact">
          <span>Pedram Nasiri · Sales Representative</span>
          <a href="tel:+16478399647">647-839-9647</a>
        </address>
        <p>Demo experience · Sample data only</p>
      </footer>
    </>
  );
}
