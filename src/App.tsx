import { useEffect, useState } from 'react';
import { auth, invitesClient, api } from '@appdeploy/client';
import {
  ArrowUpRight,
  ShieldCheck,
  Users,
  Gamepad2,
  Video,
  CalendarDays,
  LockKeyhole,
  LogOut,
  Menu,
  X,
  Crown,
  UserPlus,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';

type AppUser = {
  userId: string;
  email?: string;
  name?: string;
  picture?: string;
  role?: string;
};

function App() {
  const [user, setUser] = useState<AppUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteStatus, setInviteStatus] = useState('');
  const [inviteBusy, setInviteBusy] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [joinStatus, setJoinStatus] = useState('');

  useEffect(() => {
    let active = true;
    const pendingCode = invitesClient.getPendingCode();
    auth
      .getUser()
      .then(async current => {
        if (!active) return;
        setUser(current);
        if (current && pendingCode) {
          try {
            await api.post('/api/team/join', { code: pendingCode });
            invitesClient.clearPendingCode();
            const refreshed = await auth.getUser();
            if (active) {
              setUser(refreshed);
              setJoinStatus('Co-Owner invitation accepted. Welcome to the team.');
            }
          } catch {
            if (active) setJoinStatus('This invitation could not be accepted. Ask the owner to send a new invitation.');
          }
        }
      })
      .catch(() => {
        if (active)
          setLoginError('We could not restore your sign-in. Please try again.');
      })
      .finally(() => {
        if (active) setAuthReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const signIn = async () => {
    setLoginError('');
    try {
      await auth.signInWithRedirect();
    } catch (error) {
      setLoginError(
        error instanceof Error ? error.message : 'Sign-in could not start.'
      );
    }
  };

  const signOut = async () => {
    await auth.signOut();
    setUser(null);
    setInviteStatus('');
  };

  const sendInvite = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setInviteStatus('');
    if (!inviteEmail.trim()) {
      setInviteStatus('Enter the co-owner email address first.');
      return;
    }
    setInviteBusy(true);
    try {
      await api.post('/api/team/invite', { email: inviteEmail.trim() });
      setInviteStatus(
        'Co-Owner invitation sent. They can accept it from their email.'
      );
      setInviteEmail('');
    } catch (error) {
      setInviteStatus(
        error instanceof Error
          ? error.message
          : 'The invitation could not be sent.'
      );
    } finally {
      setInviteBusy(false);
    }
  };

  const role = user?.role;
  const isOwner = role === 'owner';
  const isCoOwner = role === 'admin';
  const isStaff = isOwner || isCoOwner || role === 'staff';
  const displayHandle = isOwner
    ? 'ggs'
    : isCoOwner
      ? 'Heeran'
      : user?.name || user?.email || 'Community member';
  const roleLabel = isOwner
    ? 'Owner'
    : isCoOwner
      ? 'Co-Owner'
      : role === 'staff'
        ? 'Staff'
        : 'Member';

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="GGS Community home">
          <img className="brand-logo" src="/resources/ggs-logo.jpeg" alt="GGS skull logo" />
          <span className="brand-copy">
            GGS<span>COMMUNITY</span>
          </span>
        </a>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="#features" onClick={() => setMenuOpen(false)}>
            What’s inside
          </a>
          <a href="#staff" onClick={() => setMenuOpen(false)}>
            Staff
          </a>
        </nav>
        <div className="top-actions">
          {user ? (
            <button
              className="nav-login signed-in"
              onClick={() =>
                document
                  .getElementById('staff')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <span className="online-dot" /> {displayHandle}
            </button>
          ) : (
            <button
              className="nav-login"
              onClick={signIn}
              disabled={!authReady}
            >
              <LockKeyhole size={15} /> Staff login
            </button>
          )}
          <button
            className="mobile-menu"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" /> THE COMMUNITY HUB{' '}
              <span className="eyebrow-dot">✦</span>
            </div>
            <h1>
              More than a<br />
              <span>server.</span> It’s GGS.
            </h1>
            <p className="hero-description">
              A place to connect, share what you’re into, catch updates, and
              build something together. Welcome to the GGS Community.
            </p>
            <div className="hero-buttons">
              <a className="button button-primary" href="#about">
                Explore the community <ArrowUpRight size={17} />
              </a>
              <a className="button button-quiet" href="#staff">
                <ShieldCheck size={16} /> Staff portal
              </a>
              <a className="button button-quiet" href="https://youtube.com/@officialggs" target="_blank" rel="noreferrer">
                <Video size={16} /> YouTube channel <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="hero-footnote">
              <span className="pulse-dot" /> COMMUNITY ONLINE{' '}
              <span className="footnote-divider">/</span> BUILT FOR THE PEOPLE
            </div>
          </div>
          <div className="hero-art" aria-label="GGS Community graphic">
            <div className="orbit orbit-outer" />
            <div className="orbit orbit-inner" />
            <div className="hero-card">
              <div className="hero-card-top">
                <span>GGS / EST. COMMUNITY</span>
                <span className="live-pill">● LIVE</span>
              </div>
              <img className="hero-logo-image" src="/resources/ggs-logo.jpeg" alt="GGS skull with blue headphones" />
              <div className="hero-card-bottom">
                <span>
                  GOOD GAMES.
                  <br />
                  GOOD PEOPLE.
                </span>
                <span className="card-index">
                  001
                  <br />
                  GGS
                </span>
              </div>
            </div>
            <div className="floating-chip chip-top">
              <Sparkles size={14} /> GOOD ENERGY ONLY
            </div>
            <div className="floating-chip chip-bottom">
              <Users size={15} /> COMMUNITY FIRST
            </div>
            <div className="art-cross cross-one">+</div>
            <div className="art-cross cross-two">+</div>
          </div>
        </section>

        <section className="ticker" aria-label="Community values">
          <div>
            CONNECT <span>✳</span> CREATE <span>✳</span> PLAY <span>✳</span>{' '}
            SHARE <span>✳</span> CONNECT <span>✳</span> CREATE <span>✳</span>{' '}
            PLAY <span>✳</span> SHARE <span>✳</span>
          </div>
        </section>

        <section className="intro-section" id="about">
          <div className="section-kicker">01 / THE GGS IDEA</div>
          <div className="intro-grid">
            <h2>
              Good people.
              <br />
              <em>Great community.</em>
            </h2>
            <div className="intro-text">
              <p>
                GGS is where the community comes together. Whether you’re here
                for gaming, content, conversations, or announcements, there’s
                room to be part of it.
              </p>
              <span className="small-rule" />
              <p className="muted-copy">
                Respect the people. Keep the energy positive. Help make the
                community better.
              </p>
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <div>
              <div className="section-kicker">02 / INSIDE THE COMMUNITY</div>
              <h2>
                Find your <em>corner.</em>
              </h2>
            </div>
            <p>Different interests. One community.</p>
          </div>
          <div className="feature-grid">
            <article className="feature-card feature-lime">
              <div className="feature-number">01</div>
              <Gamepad2 size={26} />
              <h3>Gaming</h3>
              <p>Talk games, share moments, and find people to play with.</p>
              <span className="feature-arrow">
                <ArrowUpRight size={18} />
              </span>
            </article>
            <article className="feature-card feature-dark">
              <div className="feature-number">02</div>
              <Video size={26} />
              <h3>Content</h3>
              <p>Share videos, creative projects, and community highlights.</p>
              <span className="feature-arrow">
                <ArrowUpRight size={18} />
              </span>
            </article>
            <article className="feature-card feature-dark">
              <div className="feature-number">03</div>
              <CalendarDays size={26} />
              <h3>Updates</h3>
              <p>Keep up with announcements, events, and what’s next.</p>
              <span className="feature-arrow">
                <ArrowUpRight size={18} />
              </span>
            </article>
          </div>
        </section>

        <section className="staff-section" id="staff">
          <div className="staff-heading">
            <div>
              <div className="section-kicker">03 / THE CONTROL ROOM</div>
              <h2>
                Staff <em>access.</em>
              </h2>
              <p className="staff-subtitle">
                A private space for the people keeping GGS running.
              </p>
            </div>
            <div className="staff-stamp">
              <ShieldCheck size={22} />
              <span>
                SECURE
                <br />
                STAFF AREA
              </span>
            </div>
          </div>
          <div className="staff-panel">
            {!authReady ? (
              <div className="staff-empty">
                <div className="spinner" />
                <h3>Checking your session</h3>
                <p>One moment while we verify your access.</p>
              </div>
            ) : !user ? (
              <div className="staff-empty">
                <div className="lock-icon">
                  <LockKeyhole size={23} />
                </div>
                <div className="staff-label">RESTRICTED AREA</div>
                <h3>
                  Staff only. <em>Members welcome.</em>
                </h3>
                <p>
                  Sign in with your verified account to access the staff portal.
                  Staff permissions are checked securely by the server.
                </p>
                <button className="button button-primary" onClick={signIn}>
                  Continue to staff login <ArrowUpRight size={17} />
                </button>
                {loginError && (
                  <div className="status-message error">
                    <AlertCircle size={15} />
                    {loginError}
                  </div>
                )}
              </div>
            ) : !isStaff ? (
              <div className="staff-empty">
                <div className="lock-icon">
                  <LockKeyhole size={23} />
                </div>
                <div className="staff-label">SIGNED IN / MEMBER ACCESS</div>
                <h3>Welcome, {displayHandle}.</h3>
                <p>
                  Your account is signed in, but it doesn’t have staff
                  permissions yet. Ask an owner for an invitation.
                </p>
                <button className="button button-quiet" onClick={signOut}>
                  <LogOut size={16} /> Sign out
                </button>
              </div>
            ) : (
              <div className="dashboard">
                <div className="dashboard-top">
                  <div>
                    <div className="staff-label">
                      <span className="online-dot" /> AUTHENTICATED STAFF
                    </div>
                    <h3>
                      Welcome back, <em>{displayHandle}.</em>
                    </h3>
                    <p>You’re signed in as {roleLabel.toLowerCase()}.</p>
                  </div>
                  <button className="signout-button" onClick={signOut}>
                    <LogOut size={15} /> Sign out
                  </button>
                </div>
                {joinStatus && <div className="status-message success">{joinStatus}</div>}
                <div className="dashboard-cards">
                  <div className="dashboard-card">
                    <Crown size={18} />
                    <span>ACCOUNT</span>
                    <strong>{displayHandle}</strong>
                    <small>{roleLabel}</small>
                  </div>
                  <div className="dashboard-card">
                    <ShieldCheck size={18} />
                    <span>ACCESS LEVEL</span>
                    <strong>{roleLabel}</strong>
                    <small>Verified by server</small>
                  </div>
                </div>
                {isOwner && (
                  <form className="invite-form" onSubmit={sendInvite}>
                    <div>
                      <div className="staff-label">TEAM MANAGEMENT</div>
                      <h4>
                        <UserPlus size={18} /> Invite the Co-Owner
                      </h4>
                      <p>
                        Send Heeran a secure staff invitation using their
                        sign-in email.
                      </p>
                    </div>
                    <div className="invite-controls">
                      <input
                        type="email"
                        value={inviteEmail}
                        onChange={event => setInviteEmail(event.target.value)}
                        placeholder="Co-Owner email address"
                        required
                      />
                      <button
                        className="button button-primary"
                        type="submit"
                        disabled={inviteBusy}
                      >
                        {inviteBusy ? 'Sending…' : 'Send invite'}{' '}
                        <ArrowUpRight size={16} />
                      </button>
                    </div>
                    {inviteStatus && (
                      <div
                        className={
                          inviteStatus.startsWith('Co-Owner')
                            ? 'status-message success'
                            : 'status-message error'
                        }
                      >
                        {inviteStatus.startsWith('Co-Owner') ? (
                          <CheckCircle2 size={15} />
                        ) : (
                          <AlertCircle size={15} />
                        )}
                        {inviteStatus}
                      </div>
                    )}
                  </form>
                )}
                {isCoOwner && (
                  <div className="coowner-note">
                    <CheckCircle2 size={17} /> Co-Owner access is active. You
                    can use the staff portal and help manage the community.
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="staff-foot">
            <span>ACCESS IS ROLE-BASED</span>
            <span>GGS / STAFF PORTAL</span>
          </div>
        </section>

        <section className="closing-section">
          <div className="closing-mark">
            GGS<span>✦</span>
          </div>
          <h2>
            Make yourself
            <br />
            <em>part of it.</em>
          </h2>
          <p>Good games. Good people. Good community.</p>
          <a className="button button-primary" href="#home">
            Back to top <ArrowUpRight size={17} />
          </a>
        </section>
      </main>
      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">G</span>
          <span className="brand-copy">
            GGS<span>COMMUNITY</span>
          </span>
        </a>
        <span>© 2026 GGS COMMUNITY</span>
        <span>
          BUILT AROUND THE COMMUNITY <b>✦</b>
        </span>
      </footer>
    </div>
  );
}

export default App;
