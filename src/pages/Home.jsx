
import { useEffect, useRef, useState } from 'react'
import headerVideo from '../assets/home-header.mp4'
import headerTitle from '../assets/logo_transp_white.svg'

const partnerNames = {
  'accor-hotels': 'Accor Hotels',
  avon: 'Avon',
  bp: 'BP',
  decathlon: 'Decathlon',
  ge: 'GE',
  jak: 'JAK',
  kalligram: 'Kalligram',
  katona: 'Katona',
  kpmg: 'KPMG',
  mastercard: 'Mastercard',
  marriott: 'Marriott',
  morgan_stanley: 'Morgan Stanley',
  nori: 'Nori',
  oka: 'OKA',
  opera: 'Opera',
  otp: 'OTP',
  praktiker: 'Praktiker',
  proton: 'Proton',
  'pwc-logo': 'PwC',
  szrt: 'SZRT',
}

const partnerLogos = Object.entries(
  import.meta.glob('../assets/partners/*.{png,jpg,jpeg,webp,svg}', {
    eager: true,
    query: '?url',
    import: 'default',
  })
).map(([path, src]) => {
  const fileName = path.split('/').pop().replace(/\.[^.]+$/, '').replace(/-90x90$/, '')

  return {
    src,
    name: partnerNames[fileName] ?? fileName.replace(/[-_]/g, ' '),
  }
})

const featuredPhotos = Object.entries(
  import.meta.glob('../assets/main_work/*.{mp4,gif,jpg,jpeg,png,webp,avif}', {
    eager: true,
    query: '?url',
    import: 'default',
  })
).map(([path, src]) => ({
  id: path,
  src,
  isVideo: /\.mp4$/i.test(path),
  title: (() => {
    const fileName = path.split('/').pop().replace(/\.[^.]+$/, '')
    const category = fileName.replace(/\d+$/, '')
    const photoNumber = fileName.match(/\d+$/)?.[0]
    const categoryNames = {
      kaja: 'Étel-ital',
      'portré': 'Portré',
      'tárgy': 'Tárgy',
      'esemény': 'Esemény',
    }
    return `${categoryNames[category] ?? category} ${photoNumber ?? ''}`.trim()
  })(),
}))

const featuredWorks = featuredPhotos

const workCategories = [
  {
    label: 'Mood videó',
    icon: <><rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3z" /><path d="m7 3 1 2m8-2-1 2" /></>,
  },
  {
    label: 'Videó spot',
    icon: <><path d="M3 5h12l6 4v6l-6 4H3z" /><path d="M15 5v14M7 9v6m4-6v6" /></>,
  },
  {
    label: 'Werkfilm',
    icon: <><rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3zM6 3l2 3m4-3 2 3" /></>,
  },
  {
    label: 'Reklám',
    icon: <><path d="m3 11 15-6v14L3 13z" /><path d="M7 14v5a2 2 0 0 0 4 0v-3M21 10v4" /></>,
  },
  {
    label: 'Dokumentumfilm',
    icon: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 8h10M7 12h10M7 16h6" /><circle cx="18" cy="16" r="1" /></>,
  },
  {
    label: 'Esemény dokumentáció',
    icon: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18" /><circle cx="9" cy="15" r="2" /><path d="M14 14h4m-4 3h4" /></>,
  },
  {
    label: 'Videóklip',
    icon: <><path d="m9 18 10-2V4L9 6z" /><circle cx="6" cy="18" r="3" /><circle cx="16" cy="16" r="3" /></>,
  },
  {
    label: 'Tárgyfotó',
    icon: <><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  },
  {
    label: 'Étel fotó',
    icon: <><path d="M4 10h16l-1.5 10h-13z" /><path d="M7 10a5 5 0 0 1 10 0M12 5V3M8 6 6.5 4.5M16 6l1.5-1.5" /></>,
  },
  {
    label: 'Portréfotó',
    icon: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  },
  {
    label: 'Eseményfotó',
    icon: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18" /><path d="m8 15 2 2 5-5" /></>,
  },
]

function Home() {
  const subtitle = 'Professzionális videó- és képgyártás'
  const homeContentRef = useRef(null)
  const touchStartX = useRef(null)
  const [featuredIndex, setFeaturedIndex] = useState(0)

  useEffect(() => {
    const headings = homeContentRef.current?.querySelectorAll('h1')
    if (!headings) return

    if (typeof IntersectionObserver === 'undefined') {
      headings.forEach((heading) => heading.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.35 }
    )

    headings.forEach((heading) => observer.observe(heading))

    return () => observer.disconnect()
  }, [])

  const showFeaturedWork = (direction) => {
    setFeaturedIndex((currentIndex) =>
      (currentIndex + direction + featuredWorks.length) % featuredWorks.length
    )
  }

  const featuredSlides = [
    {
      work: featuredWorks[(featuredIndex - 1 + featuredWorks.length) % featuredWorks.length],
      position: 'previous',
    },
    { work: featuredWorks[featuredIndex], position: 'active' },
    {
      work: featuredWorks[(featuredIndex + 1) % featuredWorks.length],
      position: 'next',
    },
  ]

  return (
    <main className="home">
      <section className="home-header">
        <video
          className="header-video"
          src={headerVideo}
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="header-content">
          <img
            src={headerTitle}
            alt="Stepmotions logó"
            className="header-svg"
          />

          <p className="wave-heading" aria-label={subtitle}>
            {Array.from(subtitle).map((char, index) => (
              <span
                key={index}
                aria-hidden="true"
                style={{
                  animationDelay: `${1.2 + index * 0.035}s`,
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="home-content" ref={homeContentRef}>
        <h1>Ahol az ötletek megvalósulnak</h1>
        <p>A Stepmotions létrejötte óta számomra az ügyfél elégedettsége a legfontosabb. Éppen ezért úgy dolgozom, hogy a kliens észre se vagy a
          munkafolyamatot. A megállapodást követően napokon belül leszállítom a megrendelt végterméket, amely a legmagasabb szakmai kritériumoknak felel meg.
        </p>
        <p>Az oldal célja az ügyfél számára a portfólióm bemutatása és lehetőség a közös munkára.</p>
        <p>A legfontosabb általános tudnivalókat megtalálod a nyitóoldalon, ahol bemutatom milyen témákban dolgozom, betekintést nyújtok a számomra különösen kedves projektjeimbe is,
          partnereimet is bemutatva, akikkel volt szerencsém a korábbiakban és akár a jelenben is együtt dolgozni. Az oldal alján elérhetőségeimet is megtalálhatod, de
          a <a className="referencesLink" href="/contact"><strong>Kapcsolat</strong></a> fülön direkt eléréssel is felkereshetsz.</p>
        <p>A kiemelt munkáimon kívül <a className="referencesLink" href="/references"><strong>külön fülön</strong></a> több alkotásomat is bemutatom, emellett bátorkodtam egy kicsit magamról is mesélni a <a className="referencesLink" href="/about"><strong>vonatkozó szegmensben</strong></a>. Amennyiben érdekesnek találnád a közös
          munka lehetőségét, a <a className="referencesLink" href="/contact"><strong>vedd fel velem bátran a kapcsolatot direkt formában</strong></a>.
        </p>

        <h1>Mivel foglalkozom?</h1>
        <p>Portfóliómat mindig is igyekeztem változatosan alakítani úgy, hogy közben a folyamat főként a kikapcsolódásról és a közvetítésről szóljon, amit átadok a videóimmal és fotóimmal.</p>
        <p>Az alábbi témákban vállalok megkereséseket, de akár egyéb kategóriában is szívesen alkotok a kreativitás szabadságán.</p>
        <ul className="work-categories" aria-label="Munkakategóriák">
          {workCategories.map(({ label, icon }) => (
            <li className="work-category" key={label}>
              <span className="work-category-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  {icon}
                </svg>
              </span>
              <span>{label}</span>
            </li>
          ))}
        </ul>

        <h1>Kiemelt munkák</h1>
        <p>Bár minden munkám más és más miatt kedves a szívemnek, mégis vannak olyan projektek, amelyek különösen közel állnak akár a feldolgozott téma, a közösség vagy akár a használt
          technikák és eszközök miatt. Ebből készítettem egy válogatást, viszont további alkotásokat a <a className="referencesLink" href="/references"><strong>Munkáim</strong></a> menüpont alatt találhattok.
        </p>
        <section
          className="featured-carousel"
          aria-label="Kiemelt munkák"
          aria-roledescription="carousel"
        >
          <div
            className="featured-carousel-viewport"
            onTouchStart={(event) => {
              touchStartX.current = event.changedTouches[0].clientX
            }}
            onTouchEnd={(event) => {
              if (touchStartX.current === null) return
              const distance = event.changedTouches[0].clientX - touchStartX.current
              if (Math.abs(distance) > 50) showFeaturedWork(distance < 0 ? 1 : -1)
              touchStartX.current = null
            }}
          >
            {featuredSlides.map(({ work, position }) => (
              <article
                className={`featured-slide featured-slide--${position}`}
                key={work.id}
                aria-label={`${work.title}, ${featuredIndex + 1} / ${featuredWorks.length}`}
                aria-roledescription="slide"
                aria-hidden={position !== 'active'}
              >
                {work.isVideo ? (
                  <video
                    src={work.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-label={position === 'active' ? work.title : undefined}
                  />
                ) : (
                  <img
                    src={work.src}
                    alt={position === 'active' ? work.title : ''}
                    loading="lazy"
                  />
                )}
              </article>
            ))}
          </div>
          <div className="featured-carousel-controls">
            <button
              className="featured-carousel-arrow"
              type="button"
              onClick={() => showFeaturedWork(-1)}
              aria-label="Előző kiemelt munka"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <span className="featured-carousel-count" aria-live="polite">
              {featuredIndex + 1} / {featuredWorks.length}
            </span>
            <button
              className="featured-carousel-arrow"
              type="button"
              onClick={() => showFeaturedWork(1)}
              aria-label="Következő kiemelt munka"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </section>

        <h1>Partnerek</h1>
        <p>Büszke vagyok arra, hogy az alábbi cégekkel együttműködhettem az elmúlt években, köszönöm a bizalmukat. Egytől egyig mind jó emlékek fűznek a közös munkához. Vedd 
          fel velem bátran a <a className="referencesLink" href="/contact"><strong>kapcsolatot</strong></a>, amennyiben akár a cégednek, akár magadnak keresel videóst vagy fotóst.
        </p>
        <ul className="partner-logos">
          {partnerLogos.map((partner) => (
            <li key={partner.name}>
              <img src={partner.src} alt={partner.name} loading="lazy" />
            </li>
          ))}
        </ul>

        <h1>Dolgozzunk együtt!</h1>
        <div className="home-contact-links">
          <a className="home-contact-card" href="tel:+36203368062">
            <span className="home-contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <span className="home-contact-copy">
              <span className="home-contact-label">Telefon</span>
              <span className="home-contact-value">+36 (20) 336 8062</span>
            </span>
          </a>
          <a
            className="home-contact-card"
            href="mailto:petergerocs@stepmotions.hu"
          >
            <span className="home-contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </span>
            <span className="home-contact-copy">
              <span className="home-contact-label">Email</span>
              <span className="home-contact-value">petergerocs@stepmotions.hu</span>
            </span>
          </a>
        </div>
      </section>
    </main>
  )
}

export default Home