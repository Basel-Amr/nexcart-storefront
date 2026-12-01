import "./styles/App.css";
// import DarkMode from "../DarkMode/DarkMode";
import DarkMode from "./components/DarkMode/DarkMode";
const features = [
  [
    "fa-bolt",
    "Fast by design",
    "A focused storefront that keeps every discovery one effortless step away.",
  ],
  [
    "fa-shield-halved",
    "Shopping, simplified",
    "Thoughtful details and trusted checkout flows built around your peace of mind.",
  ],
  [
    "fa-wand-magic-sparkles",
    "Made for your rhythm",
    "Curated essentials that feel personal, whether you browse light or dark.",
  ],
];

const products = [
  [
    "Aura headphones",
    "Immersive sound for the everyday",
    "$129",
    "product-card--violet",
  ],
  [
    "Form kettle",
    "Quiet mornings, beautifully made",
    "$84",
    "product-card--orange",
  ],
  ["Orbit lamp", "A warmer way to focus", "$62", "product-card--blue"],
];

function App() {
  return (
    <main className="storefront">
      <nav className="navbar shell">
        <a className="brand" href="#top" aria-label="NexCart home">
          <span className="brand-mark">N</span>
          <span>
            Nex<span>Cart</span>
          </span>
        </a>
        <div className="nav-links">
          <a href="#discover">Discover</a>
          <a href="#why">Why NexCart</a>
          <a href="#journal">Journal</a>
        </div>
        <div className="nav-actions">
          <button className="icon-button" type="button" aria-label="Search">
            <i className="fa-solid fa-magnifying-glass" />
          </button>
          <a className="cart-link" href="#cart">
            <i className="fa-solid fa-bag-shopping" />
            <span>Cart</span>
            <b>2</b>
          </a>
          <DarkMode showLabel size="lg" />
        </div>
      </nav>
      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <span /> Curated for the curious
          </p>
          <h1>
            Your World.
            <br />
            <em>One Cart.</em>
          </h1>
          <p className="hero-text">
            The little things that make life feel more like yours — thoughtfully
            selected, beautifully delivered.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href="#discover">
              Start exploring <i className="fa-solid fa-arrow-right" />
            </a>
            <a className="text-link" href="#why">
              How it works <i className="fa-solid fa-play" />
            </a>
          </div>
          <div className="social-proof">
            <div className="avatar-stack">
              <span>AM</span>
              <span>SL</span>
              <span>JK</span>
            </div>
            <span>
              Loved by <strong>12k+ curious minds</strong>
            </span>
          </div>
        </div>
        <div className="hero-art" aria-label="Featured collection preview">
          <div className="orb orb--one" />
          <div className="orb orb--two" />
          <div className="art-card art-card--main">
            <div className="art-sun" />
            <div className="art-object">
              <i className="fa-solid fa-headphones" />
            </div>
            <small>FEATURED FIND</small>
            <strong>Sound, reimagined.</strong>
          </div>
          <div className="art-card art-card--note">
            <i className="fa-solid fa-heart" />
            <span>
              Made for
              <br />
              <strong>your everyday</strong>
            </span>
          </div>
          <span className="spark spark--one">✦</span>
          <span className="spark spark--two">✧</span>
        </div>
      </section>
      <section className="theme-demo shell" id="why">
        <div>
          <p className="eyebrow">
            <span /> Your experience, your way
          </p>
          <h2>
            One experience.
            <br />
            <em>Two perspectives.</em>
          </h2>
        </div>
        <div className="theme-panel">
          <div className="theme-panel__top">
            <span className="live-dot" /> Theme preview{" "}
          </div>
          <div className="theme-panel__body">
            <div className="mini-window">
              <div className="mini-window__bar">
                <span />
                <span />
                <span />
              </div>
              <div className="mini-window__content">
                <div />
                <div />
                <div />
              </div>
            </div>
            <div>
              <h3>Feel the shift.</h3>
              <p>
                Switch the mood with our organic ink reveal. The same NexCart, a
                whole new atmosphere.
              </p>
              <small>Tap to explore</small>
            </div>
          </div>
        </div>
      </section>
      <section className="features shell" id="discover">
        <div className="section-heading">
          <p className="eyebrow">
            <span /> The NexCart difference
          </p>
          <h2>
            Small details.
            <br />
            <em>Big feeling.</em>
          </h2>
        </div>
        <div className="feature-grid">
          {features.map(([icon, title, text]) => (
            <article className="feature" key={title}>
              <div className="feature-icon">
                <i className={`fa-solid ${icon}`} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <a href="#top" aria-label={`Learn more about ${title}`}>
                <i className="fa-solid fa-arrow-up-right-from-square" />
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="products shell">
        <div className="section-heading section-heading--row">
          <div>
            <p className="eyebrow">
              <span /> Just in
            </p>
            <h2>
              Good things,
              <br />
              <em>on repeat.</em>
            </h2>
          </div>
          <a className="text-link" href="#discover">
            View all finds <i className="fa-solid fa-arrow-right" />
          </a>
        </div>
        <div className="product-grid">
          {products.map(([name, desc, price, art]) => (
            <article className={`product-card ${art}`} key={name}>
              <div className="product-art">
                <i
                  className={
                    name.includes("headphones")
                      ? "fa-solid fa-headphones"
                      : name.includes("kettle")
                        ? "fa-solid fa-mug-hot"
                        : "fa-solid fa-lightbulb"
                  }
                />
              </div>
              <div className="product-info">
                <div>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </div>
                <strong>{price}</strong>
              </div>
              <button
                className="add-button"
                type="button"
                aria-label={`Add ${name} to cart`}
              >
                <i className="fa-solid fa-plus" />
              </button>
            </article>
          ))}
        </div>
      </section>
      <section className="promo shell">
        <div>
          <p className="eyebrow eyebrow--light">
            <span /> The good stuff is waiting
          </p>
          <h2>
            Make room for
            <br />
            <em>what matters.</em>
          </h2>
          <a className="button button--light" href="#discover">
            Explore the collection <i className="fa-solid fa-arrow-right" />
          </a>
        </div>
        <div className="promo-shape">
          <span>✦</span>
          <span>✧</span>
          <div />
        </div>
      </section>
      <footer className="footer shell" id="journal">
        <a className="brand" href="#top">
          <span className="brand-mark">N</span>
          <span>
            Nex<span>Cart</span>
          </span>
        </a>
        <p>Thoughtfully found. Happily yours.</p>
        <div className="footer-links">
          <a href="#top">Instagram</a>
          <a href="#top">About</a>
          <a href="#top">Contact</a>
        </div>
      </footer>
    </main>
  );
}

export default App;
