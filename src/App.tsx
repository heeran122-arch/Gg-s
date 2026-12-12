import { useState } from 'react';
import { ArrowUpRight, Gamepad2, Video, CalendarDays, ShieldCheck, Menu, X, Youtube, Users, LockKeyhole } from 'lucide-react';

const YOUTUBE = 'https://youtube.com/@officialggs';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="GGS Community home">
          <span className="brand-mark">GGS</span>
          <span className="brand-copy">GGS <small>COMMUNITY</small></span>
        </a>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Community</a>
          <a href="#staff" onClick={() => setMenuOpen(false)}>Staff</a>
        </nav>
        <div className="top-actions">
          <a className="nav-login" href={YOUTUBE} target="_blank" rel="noreferrer"><Youtube size={16}/> YouTube</a>
          <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span/> THE OFFICIAL GGS COMMUNITY</div>
            <h1>GOOD GAMES.<br/><em>GOOD PEOPLE.</em><br/>ONE COMMUNITY.</h1>
            <p className="hero-description">A place to connect, share what you’re into, catch the latest updates, and build something together. Welcome to GGS.</p>
            <div className="hero-buttons">
              <a className="button button-primary" href={YOUTUBE} target="_blank" rel="noreferrer">Visit our YouTube <ArrowUpRight size={17}/></a>
              <a className="button button-quiet" href="#features">Explore GGS</a>
            </div>
            <div className="hero-footnote"><span className="online-dot"/> COMMUNITY FIRST <b>•</b> GOOD ENERGY ONLY</div>
          </div>
          <div className="hero-art">
            <div className="ring ring-one"/><div className="ring ring-two"/>
            <div className="emblem"><div className="emblem-inner"><span>GGS</span><small>COMMUNITY</small></div></div>
            <div className="float-tag tag-top"><Users size={15}/> COMMUNITY</div>
            <div className="float-tag tag-bottom"><Video size={15}/> OFFICIAL CONTENT</div>
          </div>
        </section>

        <div className="ticker">CONNECT <b>✦</b> CREATE <b>✦</b> PLAY <b>✦</b> SHARE <b>✦</b> CONNECT <b>✦</b> CREATE</div>

        <section className="section intro" id="about">
          <div className="kicker">01 / WHO WE ARE</div>
          <div className="intro-grid">
            <h2>More than a<br/><em>server.</em></h2>
            <p>GGS brings people together around gaming, content, conversations, and community updates. Respect the people, support each other, and help make this a place everyone can enjoy.</p>
          </div>
        </section>

        <section className="section features" id="features">
          <div className="section-head"><div><div className="kicker">02 / WHAT'S INSIDE</div><h2>Find your <em>corner.</em></h2></div><p>Different interests. One community.</p></div>
          <div className="feature-grid">
            <article className="feature-card feature-blue"><Gamepad2/><span>01</span><h3>Gaming</h3><p>Talk games, share moments, and find people to play with.</p></article>
            <article className="feature-card"><Video/><span>02</span><h3>Content</h3><p>Watch videos, share creative projects, and celebrate community highlights.</p></article>
            <article className="feature-card"><CalendarDays/><span>03</span><h3>Updates</h3><p>Keep up with announcements, events, and what’s coming next.</p></article>
          </div>
        </section>

        <section className="section staff" id="staff">
          <div className="kicker">03 / THE CONTROL ROOM</div>
          <div className="staff-panel">
            <div className="staff-icon"><LockKeyhole/></div>
            <div><div className="kicker">PRIVATE STAFF AREA</div><h2>Staff <em>access.</em></h2><p>Owner: <strong>ggs</strong> · Co-Owner: <strong>Heeran</strong></p><p className="muted">The username-only staff sign-in is not enabled yet. It needs secure server-side authentication before real accounts or passwords can be used. This page does not store passwords in the browser or expose them in GitHub.</p></div>
            <ShieldCheck className="staff-shield"/>
          </div>
        </section>

        <section className="closing">
          <div className="kicker">GGS COMMUNITY</div><h2>Be part of <em>what's next.</em></h2>
          <a className="button button-primary" href={YOUTUBE} target="_blank" rel="noreferrer">Follow @officialggs <ArrowUpRight size={17}/></a>
        </section>
      </main>
      <footer><a className="brand" href="#home"><span className="brand-mark">GGS</span><span className="brand-copy">GGS <small>COMMUNITY</small></span></a><span>© 2026 GGS COMMUNITY</span><a href={YOUTUBE} target="_blank" rel="noreferrer">YOUTUBE ↗</a></footer>
    </div>
  );
}
export default App;
