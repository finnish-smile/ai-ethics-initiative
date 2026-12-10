import { Link } from 'react-router-dom'
import { articles } from '../data/news.js'
import { events, parseDate, DOW, MON } from '../data/events.js'
import '../home.css'

// Homepage: the mission statement over a full-screen painting first, then
// the icon link bar (peeking in under the painting), featured split,
// upcoming events, latest news and highlight cards. Section styles come from isaac-site.css /
// isaac-pages.css; home.css holds the homepage-specific pieces, including
// the opening painting section.
//
// Placeholder copy and the links to removed pages ("More about us",
// "Learn how it works" — both pointed at the old About page) are kept
// as-is on purpose; they'll be filled in / repointed later.

const TILES = [
  {
    to: '/principles',
    label: 'Principles',
    icon: (
      <>
        <path d="M24 6l14 6v10c0 9-6 15-14 18-8-3-14-9-14-18V12z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M18 24l4.5 4.5L31 19" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    to: '/kickstart',
    label: 'Learn',
    icon: (
      <>
        <path d="M5 18l19-9 19 9-19 9z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M13 22.5V32c0 3 5 6 11 6s11-3 11-6v-9.5" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M43 18v10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </>
    ),
  },
  {
    to: '/get-involved',
    label: 'Events',
    icon: (
      <>
        <rect x="8" y="11" width="32" height="29" rx="3" stroke="currentColor" strokeWidth="2.2" />
        <path d="M8 19h32M16 7v8M32 7v8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="17" cy="27" r="1.8" fill="currentColor" />
        <circle cx="24" cy="27" r="1.8" fill="currentColor" />
        <circle cx="31" cy="27" r="1.8" fill="currentColor" />
      </>
    ),
  },
  {
    to: '/news',
    label: 'News',
    icon: (
      <>
        <path d="M8 12h24v26H11a3 3 0 0 1-3-3z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M32 17h6v18a3 3 0 0 1-6 0z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M13 18h14M13 24h14M13 30h9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </>
    ),
  },
]

// Latest news cards: the top three approved articles from data/news.js
// (the same three the News page lists).
const NEWS = articles.slice(0, 3)

// Upcoming events: today's and future events from data/events.js (already
// sorted by date), at most four. How many show depends on the screen width
// (see home.css). Today is the visitor's local date.
function upcomingEvents() {
  const now = new Date()
  const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-')
  return events.filter((e) => e.date >= today).slice(0, 4)
}

export default function Home() {
  const upcoming = upcomingEvents()
  return (
    <>
      {/* MISSION: the mission statement over Bierstadt's Yosemite, filling the first
          screen except for a strip where the icon bar below peeks in.
          Centred on landscape screens, low on the painting on portrait ones
          (see home.css). Layout.jsx treats it as a painting header. */}
      <section className="home-mission" data-screen-label="Mission">
        <img
          className="home-mission__painting"
          src={`${import.meta.env.BASE_URL}images/bierstadt-yosemite-valley-2400.jpg`}
          alt="Albert Bierstadt, Looking Down Yosemite Valley, California, a painting of sunset light pouring down a valley between granite cliffs"
        />
        <div className="wrap">
          <p className="kicker home-mission__kicker">Our mission</p>
          <p className="home-mission__statement">
            We develop Christlike leaders who treat artificial intelligence{' '}
            <em>as a stewardship</em> &mdash; harnessing it ethically for people, communities, and
            the world.
          </p>
        </div>
        <p className="home-mission__credit">Albert Bierstadt, Looking Down Yosemite Valley, California, 1865</p>
      </section>

      {/* SYMBOL LINK BAR — mirrors the main nav */}
      <nav className="symbar symbar--4" aria-label="Sections">
        <div className="wrap symbar__grid">
          {TILES.map((t) => (
            <Link className="symbar__item" to={t.to} key={t.to}>
              <svg className="symbar__icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                {t.icon}
              </svg>
              <span className="symbar__label">{t.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* FEATURED */}
      <section className="section" data-screen-label="Featured">
        <div className="wrap">
          <div className="feature-split" data-reveal>
            <div className="ph ph--navy">
              <span>cover · ai constitution competition</span>
            </div>
            <div className="feature-split__body">
              <p className="kicker">Featured</p>
              <h2>AI Constitution Competition</h2>
              <p className="lead">
                Using the principles in our{' '}
                <Link className="lead-link" to="/principles">
                  AI Stewardship guide
                </Link>
                , define what ethical stewardship of generative AI looks like in your life. Share it
                with us for a chance to win!
              </p>
              <Link className="link-more" to="/constitution">
                Enter the competition<span className="arrow">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS: desk-calendar cards; with no upcoming events, a short
          message and a button to the full calendar instead. */}
      <section className="home-events" data-screen-label="Upcoming events">
        <div className="wrap">
          <div className="home-events__head">
            <div>
              <p className="kicker">Upcoming</p>
              <h2>Events</h2>
            </div>
            {upcoming.length > 0 && (
              <Link className="link-more home-events__more" to="/get-involved">
                Full calendar<span className="arrow">&rarr;</span>
              </Link>
            )}
          </div>
          {upcoming.length > 0 ? (
            <ol className="home-events__list">
              {upcoming.map((e) => {
                const d = parseDate(e.date)
                return (
                  <li className="home-events__item" key={e.slug}>
                    <Link to={e.href || `/events/${e.slug}`}>
                      <span className="home-events__date">
                        <span className="home-events__mon">{MON[d.getMonth()]}</span>
                        <span className="home-events__day">{d.getDate()}</span>
                        <span className="home-events__dow">{DOW[d.getDay()]}</span>
                      </span>
                      <span className="home-events__meta">
                        <span className="home-events__title">{e.title}</span>
                        {(e.time || e.place) && (
                          <span className="home-events__sub">{[e.time, e.place].filter(Boolean).join(' · ')}</span>
                        )}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ol>
          ) : (
            <>
              <p className="home-events__empty">
                No upcoming events right now. Check the full calendar for what&rsquo;s been happening.
              </p>
              <div className="home-events__foot">
                <Link className="btn btn--ghost" to="/get-involved">
                  View full calendar<span className="arrow">&rarr;</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* LATEST NEWS */}
      <section className="section section--tight home-news" data-screen-label="Latest news">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">Latest</p>
              <h2>News &amp; announcements</h2>
            </div>
            <Link className="link-more" to="/news">
              All news<span className="arrow">&rarr;</span>
            </Link>
          </div>
          <div className="grid cols-3" data-reveal>
            {NEWS.map((n) => (
              <a className="card" href={n.href} target="_blank" rel="noopener noreferrer" key={n.href}>
                <div className="card__media ph">
                  {n.image ? (
                    <img className="card__img" src={`${import.meta.env.BASE_URL}${n.image}`} alt="" />
                  ) : (
                    <span>photo &middot; article</span>
                  )}
                </div>
                <div className="card__body">
                  {n.topics[0] && <span className="card__cat">{n.topics[0]}</span>}
                  <h3 className="card__title">{n.title}</h3>
                  <p className="card__excerpt">{n.source}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECONDARY FEATURE BLOCKS (room for the team to fill) */}
      <section className="section" data-screen-label="Highlights">
        <div className="wrap">
          <div className="grid cols-2" data-reveal>
            <Link className="card home-highlight" to="/principles">
              <div className="card__body">
                <p className="kicker">Start here</p>
                <h3 className="card__title">The Principles of Ethical AI Use</h3>
                <p className="card__excerpt">A Guidebook for the Wise and Ethical Stewardship of AI</p>
                <span className="link-more">
                  <span className="uline">Read the Principles</span>
                  <span className="arrow">&rarr;</span>
                </span>
              </div>
            </Link>
            <Link className="card home-highlight" to="/news">
              <div className="card__body">
                <p className="kicker">Stay in the loop</p>
                <h3 className="card__title">The Inchworm Dispatch</h3>
                <p className="card__excerpt">Relevant news for curious stewards</p>
                <span className="link-more">
                  <span className="uline">Browse now</span>
                  <span className="arrow">&rarr;</span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
