import { FormEvent, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Facebook, Instagram, Menu, X, Youtube } from 'lucide-react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

// Only create the client when the env vars are actually set (e.g. in Vercel).
// createClient() throws at import time when the URL is missing, which used to
// crash the whole app before React could mount and left a blank page.
const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

const ministries = [
  { title: 'Sunday School & Christian Education', text: 'Study Scripture, Orthodox teaching, and the sacraments.' },
  { title: 'Youth & Young Adults', text: 'Build friendships through mentoring, fellowship, and service.' },
  { title: 'Choir & Sacred Hymns', text: 'Learn and share the hymns used in worship.' },
  { title: 'Outreach & Charitable Service', text: 'Visit the sick, help neighbors in need, and take part in charitable work.' },
  { title: 'Hospitality & Volunteers', text: 'Welcome visitors and help prepare for church gatherings.' },
];

const beliefs = [
  ['Faith in the Holy Trinity', 'We believe in one God: Father, Son, and Holy Spirit.'],
  ['Jesus Christ, Our Savior', 'We confess our Lord Jesus Christ as fully divine and fully human, united in one incarnate nature of the Word.'],
  ['Holy Scripture & Apostolic Tradition', 'Our faith and worship are rooted in Holy Scripture and the teachings handed down through the Apostles and the Church Fathers.'],
  ['Sacramental Life & Worship', 'We grow in faith through the Holy Sacraments, the Divine Liturgy, prayer, fasting, and repentance.'],
  ['Honor for the Virgin Mary & the Saints', 'We honor the Blessed Virgin Mary, Mother of God, and the saints, seeking their intercession.'],
  ['Love & Service', 'We seek to reflect Christ’s love through generosity, hospitality, care for those in need, and service to our neighbors.'],
  ['Family & Youth', 'We support families and teach our children and youth to understand, cherish, and practice their Orthodox faith.'],
  ['Unity & Spiritual Heritage', 'We nurture unity within our church and preserve our sacred languages, hymns, and Ethiopian Orthodox Tewahedo heritage.'],
];

const seasonalPrograms = [
  'Great Lent, Holy Week, & Fasika',
  'Advent Fast & Genna',
  'Timket',
  'Filseta',
  'Mahlete Tsige',
  'Meskel',
];

const givingFunds = [
  { title: 'Membership Fee', text: 'Pay your church membership fee.' },
  { title: 'General Offering', text: 'Support the everyday needs and ministries of the parish.' },
  { title: 'Building Fund', text: 'Support the care and improvement of our church facilities.' },
  { title: 'Special Campaigns', text: 'Contribute to a designated parish campaign.' },
];

const gallery = [
  'A community gathered in worship',
  'The beauty of sacred tradition',
  'Faith across generations',
  'Sacred worship and prayer',
  'Children growing in faith',
  'The joy of fellowship',
  'Tradition carried forward',
  'Serving with devotion',
  'A welcoming church family',
];

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=2040+Braeburn+Circle+SE+Atlanta+GA+30316';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) {
      // Contact form isn't wired up yet (no Supabase env vars) — don't crash,
      // just tell the visitor to email the church office directly.
      setFormStatus('error');
      return;
    }
    setFormStatus('sending');
    const form = new FormData(event.currentTarget);
    const { error } = await supabase.from('contact_messages').insert({
      name: form.get('name'),
      email: form.get('email'),
      phone: form.get('phone') || null,
      message: form.get('message'),
    });
    setFormStatus(error ? 'error' : 'success');
    if (!error) event.currentTarget.reset();
  };

  return (
    <div className="site-shell">
      <header className="site-header" id="top">
        <div className="wrap">
          <div className="header-bar">
            <a className="brand" href="#top" onClick={closeMenu}>
              <img src="/images/debre_tsion_church_logo.png" alt="Debre Tsion Kidist Mariam church logo" />
              <span>Debre Tsion Church<small>Orthodox Tewahedo Church of Tigray, Atlanta</small></span>
            </a>
            <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
          <nav id="primary-navigation" className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
            <a href="#about" onClick={closeMenu}>Our Parish</a>
            <a href="#faith" onClick={closeMenu}>Our Faith</a>
            <a href="#worship" onClick={closeMenu}>Worship Schedule</a>
            <a href="#events" onClick={closeMenu}>Feasts & Events</a>
            <a href="#ministries" onClick={closeMenu}>Ministries</a>
            <a href="#gallery" onClick={closeMenu}>Photo Gallery</a>
            <a href="#contact" onClick={closeMenu}>Contact Us</a>
            <a className="btn btn-nav" href="#give" onClick={closeMenu}>Donate Online</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <img className="hero-photo" src="/images/Picture1_Tsion_Mariam.jpg" alt="The church community gathered for worship" />
          <div className="wrap hero-copy">
            <p className="eyebrow light">A spiritual home in Atlanta</p>
            <h1>Come as you<br />are.<br /><em>Worship with us.</em></h1>
            <p className="hero-sub">A welcoming Orthodox Tewahedo community rooted in prayer, sacred tradition, and a love that reaches every generation.</p>
            <div className="actions">
              <a className="btn gold" href="#visit">Plan your first visit <span aria-hidden="true">↗</span></a>
              <a className="hero-text-link" href="#about">Learn our story <span aria-hidden="true">›</span></a>
            </div>
          </div>
        </section>

        <div className="strip">
          <div className="wrap strip-row">
            <p><strong>Sunday worship</strong>, Morning Prayers & Matins, Sunday at 5:00 AM Eastern Time</p>
            <a href="#worship">See schedule</a>
          </div>
        </div>

        <section id="about" className="section">
          <div className="wrap split">
            <div>
              <p className="section-num">01</p>
              <h2>About our church</h2>
              <p>The parish began in Atlanta in 1998. Its mission is to share the Gospel of Jesus Christ and pass on the Orthodox Tewahedo faith through prayer, the Holy Sacraments, Christian education, and service to the community.</p>
              <details>
                <summary>Church history and tradition</summary>
                <p>Our parish began when founding clergy and families came together in Atlanta to establish a place of worship. The congregation first gathered at a local location and later moved to its current home. Important milestones include the first Divine Liturgy, parish establishment, church construction, and property acquisition.</p>
                <p>Scripture and Apostolic Tradition guide the church’s worship. Parish life includes the Divine Liturgy, prayer, fasting, and honoring the Virgin Mary and the saints.</p>
              </details>
              <details>
                <summary>Our mission & vision</summary>
                <p>Our mission is to share the Gospel of Jesus Christ, uphold the faith and sacred traditions of the Ethiopian Orthodox Tewahedo Church, and nurture spiritual growth through worship, prayer, the Holy Sacraments, and Christian education. We serve our community with love, strengthen families, and guide the next generation in the Orthodox faith.</p>
                <p>Our vision is to be a welcoming spiritual home where people grow closer to God, worship together in unity, and live out their faith through compassion and service, preserving our Orthodox Tewahedo heritage and passing it faithfully to future generations.</p>
              </details>
            </div>
            <div className="card welcome-card">
              <h3>Clergy & leadership</h3>
              <p className="card-label">A pastoral welcome</p>
              <p><strong>In the name of the Father, the Son, and the Holy Spirit, one God. Amen.</strong></p>
              <p>Welcome to Debre Tsion Kidist Mariam and Abune Aragawi. Whether you are visiting for the first time or returning to worship with us, we invite you to join us for Kidase, learn the Orthodox Tewahedo faith with your family, and serve our neighbors in the love of Christ.</p>
              <p>We invite you and your family to join us in prayer, fellowship, and service. May our Lord Jesus Christ grant you peace and bless your home.</p>
            </div>
          </div>
        </section>

        <section id="faith" className="section">
          <div className="wrap">
            <p className="section-num">02</p>
            <h2>Our faith & beliefs</h2>
            <p className="muted">Rooted in Scripture, Apostolic Tradition, and the teaching of the Ethiopian Orthodox Tewahedo Church.</p>
            <div className="grid">
              {beliefs.map(([title, text]) => <article className="card" key={title}><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </div>
        </section>

        <section id="worship" className="section">
          <div className="wrap">
            <p className="section-num">03</p>
            <h2>Worship schedule</h2>
            <p className="muted">Weekly services, Eastern Time, worship in Tigrinya and English</p>
            <div className="grid">
              <article className="card">
                <h3>Sunday worship</h3>
                <p>Morning Prayers & Matins, Sunday at 5:00 AM ET</p>
                <p>Divine Liturgy (Kidase), Sunday at 6:30 AM</p>
                <p>Children’s & Youth Sunday School, Sunday at 9:00 AM</p>
              </article>
              <article className="card">
                <h3>Prayer & teaching</h3>
                <p>Prayer meeting, Thursday at 9:00 PM</p>
                <p>Bible study and spiritual teaching, by announcement</p>
              </article>
              <article className="card">
                <h3>Special services</h3>
                <p>Feast-day and annual parish celebrations, baptisms, weddings, confession, and memorial services.</p>
                <p><a href="#events">See seasonal programs</a></p>
              </article>
            </div>
            <p className="muted schedule-note">Service times can vary on feast days. <a href="#contact">Confirm the liturgy time with the church</a> before your visit.</p>
          </div>
        </section>

        <section id="events" className="section">
          <div className="wrap">
            <p className="section-num">04</p>
            <h2>Events & announcements</h2>
            <div className="grid">
              <article className="card">
                <h3>Seasonal worship</h3>
                <ul className="plain-list">{seasonalPrograms.map((title) => <li key={title}>{title}</li>)}</ul>
              </article>
              <article className="card">
                <h3>Upcoming dates</h3>
                <p>Contact the church for confirmed feast-day dates and program times.</p>
                <p><a href="#contact">Ask about upcoming events</a></p>
              </article>
            </div>
          </div>
        </section>

        <section id="ministries" className="section">
          <div className="wrap">
            <p className="section-num">05</p>
            <h2>Ministries & groups</h2>
            <div className="grid">
              {ministries.map((ministry) => <article className="card" key={ministry.title}><h3>{ministry.title}</h3><p>{ministry.text}</p></article>)}
            </div>
            <p className="section-cta"><a href="#contact">Ask about joining a ministry</a></p>
          </div>
        </section>

        <section id="gallery" className="section">
          <div className="wrap">
            <p className="section-num">06</p>
            <h2>Media gallery</h2>
            <div className="grid parish-gallery">
              {gallery.map((label, index) => (
                <figure key={label}>
                  <img src={`/images/Picture${index + 1}_Tsion_Mariam.jpg`} alt={label} loading="lazy" decoding="async" />
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="visit" className="section">
          <div className="wrap split">
            <div>
              <p className="section-num">07</p>
              <h2>Plan your first visit</h2>
              <p>Join us for prayer and worship in Tigrinya and English. You can find the Sunday schedule above and confirm the Kidase start time with the church office.</p>
              <p><strong>2040 Braeburn Circle SE</strong><br />Atlanta, GA 30316</p>
              <a className="btn" href={MAPS_URL} target="_blank" rel="noreferrer">Address and directions</a>
            </div>
            <div className="card">
              <h3>What to expect</h3>
              <details>
                <summary>What is Kidase?</summary>
                <p>Kidase is the Divine Liturgy. The service includes prayers, hymns, Scripture readings, and the celebration of Holy Communion.</p>
              </details>
              <details>
                <summary>Can I receive Holy Communion?</summary>
                <p>Speak with a priest before receiving Communion. The priest can guide you on participation and preparation.</p>
              </details>
              <details>
                <summary>Is there Sunday School?</summary>
                <p>The parish schedule lists Sunday School for children and youth at 9:00 AM. Contact the church office for class and enrollment details.</p>
              </details>
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="wrap split">
            <div>
              <p className="section-num">08</p>
              <h2>Contact & directions</h2>
              <p><strong>2040 Braeburn Circle SE</strong><br />Atlanta, GA 30316</p>
              <p><a className="email-link" href="mailto:atl.debretsiontotc@gmail.com">atl.debretsiontotc@gmail.com</a></p>
              <p><a href={MAPS_URL} target="_blank" rel="noreferrer">Get directions</a></p>
            </div>
            <form className="card contact-form" onSubmit={handleSubmit}>
              <h3>Send a message</h3>
              <label>Name<input name="name" required placeholder="Your name" /></label>
              <label>Email<input name="email" type="email" required placeholder="you@example.com" /></label>
              <label>Phone <span className="optional">(optional)</span><input name="phone" placeholder="Your phone number" /></label>
              <label>Message<textarea name="message" required placeholder="How can we help?" /></label>
              <button className="btn" type="submit" disabled={formStatus === 'sending'}>{formStatus === 'sending' ? 'Sending…' : 'Send your message'}</button>
              <p className="form-status" role="status">
                {formStatus === 'success' && <span className="success">Thank you. Your message has been sent to the church office.</span>}
                {formStatus === 'error' && <span className="error">We could not send your message right now. Please email the church office directly.</span>}
              </p>
            </form>
          </div>
        </section>

        <section id="give" className="section give">
          <div className="wrap">
            <div className="split">
              <div>
                <p className="section-num">09</p>
                <h2>Give to the church</h2>
                <p>Support worship, Christian education, and the life of our parish.</p>
              </div>
              <div className="giving-note">
                <strong>Online giving</strong>
                <p>Choose a donation fund or Membership Fee, then continue to a secure checkout to complete your payment.</p>
              </div>
            </div>
            <p className="muted giving-status">Online giving is coming soon. <a href="mailto:atl.debretsiontotc@gmail.com">Contact the church about giving</a>.</p>
            <div className="grid">
              {givingFunds.map((fund) => (
                <article className="card" key={fund.title}>
                  <h3>{fund.title}</h3>
                  <p>{fund.text}</p>
                  <button className="btn" type="button" disabled>Coming soon</button>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-bar">
          <div className="footer-brand">Debre Tsion Kidist Mariam & Abune Aragawi</div>
          <div className="social-icons">
            <a href="#contact" aria-label="Facebook"><Facebook size={17} /></a>
            <a href="#contact" aria-label="Instagram"><Instagram size={17} /></a>
            <a href="#contact" aria-label="YouTube"><Youtube size={17} /></a>
          </div>
          <span className="footer-copy">© 2026 Debre Tsion Kidist Mariam & Abune Aragawi</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
