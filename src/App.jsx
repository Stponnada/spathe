import './App.css'

const roadmap = [
  {
    step: 'Step 1',
    title: 'Prototype',
    subtitle: 'Collapsible off-grid shelter',
    description:
      'Start with a compact 7-foot sided cube with a wall that opens into a canopy. Make it practical, deployable, and easy to move before adding complexity.',
    imageClass: 'terrain-prototype',
  },
  {
    step: 'Step 2',
    title: 'Ladakh',
    subtitle: 'Pressure and breathable interiors',
    description:
      'Prove that a habitat can support cleaner, easier breathing at high altitude while keeping modularity, off-grid power, and rapid deployment intact.',
    imageClass: 'terrain-ladakh',
  },
  {
    step: 'Step 3',
    title: 'Thar Desert',
    subtitle: 'Dust resistance and thermal control',
    description:
      'Use the desert to harden filtration, sealing, and HVAC against abrasive dust and brutal temperature swings between day and night.',
    imageClass: 'terrain-thar',
  },
  {
    step: 'Step 4',
    title: 'Antarctica',
    subtitle: 'Long-duration autonomy',
    description:
      'Add food systems, water recovery, and waste handling in one of Earth’s harshest environments before attempting anything beyond it.',
    imageClass: 'terrain-antarctica',
  },
]

const markets = [
  {
    title: 'Extreme environment stays',
    description:
      'Comfortable, safe habitats in dramatic places let people experience high-altitude and desert conditions without compromising basic livability.',
    stat: 'Human-centered habitats in hard terrain',
  },
  {
    title: 'Construction workforce support',
    description:
      'Deployable homes can improve living conditions for construction workers by bringing cleaner air, better climate control, and reliable shelter to active worksites.',
    stat: 'Better daily conditions for workers',
  },
  {
    title: '3D-printed housing systems',
    description:
      'Printing plastics and modular home parts on Earth builds the exact manufacturing discipline needed to eventually print structures with lunar regolith or martian dust.',
    stat: 'Earth manufacturing that scales outward',
  },
]

function App() {
  return (
    <div className="site-shell">
      <header className="hero">
        <div className="hero-backdrop" aria-hidden="true"></div>

        <nav className="topbar">
          <a className="brand" href="#top">
            spathe
          </a>
          <div className="topbar-note">Earth to orbit to surface habitats</div>
        </nav>

        <div className="hero-content" id="top">
          <p className="kicker">Build on Earth. Earn the right to build beyond it.</p>
          <h1>Spathe is building the road to space on Earth, then beyond it.</h1>
          <p className="hero-copy">
            Build modular off-grid homes that work in extreme places on Earth, then keep
            extending the same systems until deployment beyond Earth becomes inevitable.
          </p>

          <div className="hero-actions">
            <a className="button button-solid" href="#roadmap">
              View roadmap
            </a>
            <a className="button button-outline" href="#prototype">
              Explore prototype
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="section foundation-section" id="prototype" aria-label="Foundation section">
          <div className="foundation-overlay"></div>
          <div className="foundation-inner">
            <div className="section-copy foundation-intro">
              <p className="kicker">The first step</p>
              <h2>A small home with the right systems DNA.</h2>
              <p>
                Spathe begins with a simple collapsible shelter because space-grade thinking
                starts with constraints: mobility, off-grid power, clean air, and a structure that
                can be packed, moved, and deployed quickly.
              </p>
            </div>

            <div className="foundation-capabilities">
              <p className="kicker">Core capabilities</p>
            </div>
            <div className="principles">
              <article className="principle-card">
                <span>01</span>
                <h3>Easy to deploy</h3>
                <p>Collapsible geometry keeps transport and setup practical.</p>
              </article>
              <article className="principle-card">
                <span>02</span>
                <h3>Off-grid by design</h3>
                <p>Solar and battery systems matter now and even more later.</p>
              </article>
              <article className="principle-card">
                <span>03</span>
                <h3>Controlled interior air</h3>
                <p>Ventilation is the first layer of full environmental control.</p>
              </article>
            </div>

            <div className="thesis-block">
              <p className="kicker">The thesis</p>
              <h2>From Earth systems to space systems, one layer at a time.</h2>
              <p>
                Mountains force pressure and oxygen thinking. Deserts force dust control and
                thermal resilience. Polar frontiers force autonomy. The same engineering logic
                keeps extending until Earth habitats become the foundation of off-world habitats.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="roadmap">
          <div className="section-header">
            <p className="kicker">Roadmap</p>
            <h2>Each proving ground adds a new life-support layer.</h2>
          </div>

          <div className="roadmap-grid">
            {roadmap.map((item) => (
              <article className={`roadmap-card ${item.imageClass}`} key={item.step}>
                <div className="roadmap-content">
                  <span className="roadmap-step">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p className="roadmap-subtitle">{item.subtitle}</p>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-grid markets-section" id="applications">
          <div className="section-copy">
            <p className="kicker">Applications on Earth</p>
            <h2>Build habitats people can live in now, then carry the capability outward.</h2>
            <p>
              The same system stack that supports high-altitude and desert deployment can support
              workers, remote teams, and future printed housing programs. Each deployment improves
              the next version of the habitat platform.
            </p>
          </div>

          <div className="markets-grid">
            {markets.map((market) => (
              <article className="market-card" key={market.title}>
                <h3>{market.title}</h3>
                <p>{market.description}</p>
                <div className="market-stat">{market.stat}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section final-statement" id="manufacturing">
          <div className="final-card">
            <p className="kicker">Where this leads</p>
            <h2>From printable plastics on Earth to regolith-ready fabrication in space.</h2>
            <p>
              Spathe is developing better ways to 3D print plastics and housing components for
              immediate use on Earth, especially where housing quality is poor. Those fabrication
              methods are the bridge to future building with lunar regolith and martian dust.
            </p>
          </div>
        </section>

        <section className="section space-bridge" id="space-bridge">
          <div className="section-header section-header-wide">
            <p className="kicker">The trajectory</p>
            <h2>Earth first. Moon next. Mars after.</h2>
          </div>

          <div className="space-grid">
            <article className="planet-card planet-earth">
              <div className="planet-content">
                <span>Earth</span>
                <p>Deploy, learn, harden systems in real conditions.</p>
              </div>
            </article>
            <article className="planet-card planet-moon">
              <div className="planet-content">
                <span>Moon</span>
                <p>Transfer pressure, dust, and life-support discipline.</p>
              </div>
            </article>
            <article className="planet-card planet-mars">
              <div className="planet-content">
                <span>Mars</span>
                <p>Extend proven habitat systems to long-duration missions.</p>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#top">
          spathe
        </a>
        <div className="footer-links">
          <a className="footer-link" href="#prototype">
            Prototype
          </a>
          <a className="footer-link" href="#space-bridge">
            Earth-Moon-Mars
          </a>
          <a className="footer-link" href="#roadmap">
            Roadmap
          </a>
          <a className="footer-link" href="#applications">
            Applications
          </a>
          <a className="footer-link" href="#manufacturing">
            3D Printing
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
