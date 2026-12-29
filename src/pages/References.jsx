import { useLayoutEffect, useRef, useState } from 'react'

const filters = [
  { label: 'Összes munka', value: 'all' },
  { label: 'Videók', value: 'video' },
  { label: 'Fotók', value: 'photo' },
]

const photoFilters = [
  { label: 'Összes fotó', value: 'all' },
  { label: 'Tárgyak', value: 'targyfoto' },
  { label: 'Ételek', value: 'etelfoto' },
  { label: 'Portrék', value: 'portrefoto' },
  { label: 'Események', value: 'esemenyfoto' },
]

const videos = [
  {
    id: 'showreel',
    src: 'https://www.youtube.com/embed/LJezvlKljZA',
    category: 'video',
    title: 'Showreel',
  },
  {
    id: 'rendezveny',
    src: 'https://www.youtube.com/embed/xaRpd61jutU',
    category: 'video',
    title: 'Rendezvény',
  },
  {
    id: 'vallalkozas',
    src: 'https://www.youtube.com/embed/cc65QtvYuL8',
    category: 'video',
    title: 'Vállalkozás',
  },
  {
    id: 'bemutato',
    src: 'https://www.youtube.com/embed/224j3q4tr2s',
    category: 'video',
    title: 'Bemutató',
  },
  {
    id: 'werkfilm',
    src: 'https://www.youtube.com/embed/arHlYnKC_Wg',
    category: 'video',
    title: 'Werkfilm',
  },
  {
    id: 'sport',
    src: 'https://www.youtube.com/embed/OfX--SSsJpw',
    category: 'video',
    title: 'Sport',
  },
  {
    id: 'riport',
    src: 'https://www.youtube.com/embed/933UBmZRF-E',
    category: 'video',
    title: 'Riport',
  },
  {
    id: 'reklam-1',
    src: 'https://www.youtube.com/embed/8l1dZaEa3XA',
    category: 'video',
    title: 'Reklám',
  },
  {
    id: 'reklam-2',
    src: 'https://www.youtube.com/embed/C0OEapeWfiQ',
    category: 'video',
    title: 'Reklám',
  },
  {
    id: 'fesztival-1',
    src: 'https://www.youtube.com/embed/oi39WDYbS_k',
    category: 'video',
    title: 'Fesztivál',
  },
  {
    id: 'fesztival-2',
    src: 'https://www.youtube.com/embed/2zgXFMaVOX4',
    category: 'video',
    title: 'Fezstivál',
  },
  {
    id: 'konferencia',
    src: 'https://www.youtube.com/embed/bAmjYgm4c20',
    category: 'video',
    title: 'Konferencia',
  },
  {
    id: 'workshop',
    src: 'https://www.youtube.com/embed/WF3h6l0wCwI',
    category: 'video',
    title: 'Workshop',
  },
  {
    id: 'kreativ-1',
    src: 'https://www.youtube.com/embed/LvmzeukExfE',
    category: 'video',
    title: 'Kreatív',
  },
  {
    id: 'kreativ-2',
    src: 'https://www.youtube.com/embed/7nPTXzRuIa4',
    category: 'video',
    title: 'Kreatív',
  },
  {
    id: 'kreativ-3',
    src: 'https://www.youtube.com/embed/uTeOwoyMcuw',
    category: 'video',
    title: 'Kreatív',
  },
  {
    id: 'konyvtrailer',
    src: 'https://www.youtube.com/embed/9Kmhoc7gLlY',
    category: 'video',
    title: 'Könyvtrailer',
  },
  {
    id: 'gyogytorna',
    src: 'https://www.youtube.com/embed/kSRBVAmqitw',
    category: 'video',
    title: 'Gyógytorna',
  },
  {
    id: 'videoclip',
    src: 'https://www.youtube.com/embed/R6KNO30iqcQ',
    category: 'video',
    title: 'Videóklip',
  },
  {
    id: 'livesession',
    src: 'https://www.youtube.com/embed/bro8bSK9qTM',
    category: 'video',
    title: 'Live session - MEHANA',
  },
  {
    id: 'concert',
    src: 'https://www.youtube.com/embed/lNENLda2lvo',
    category: 'video',
    title: 'Koncert',
  },
  {
    id: 'workshop-2',
    src: 'https://www.youtube.com/embed/PZnHePYa67E',
    category: 'video',
    title: 'Workshop',
  },
  {
    id: 'museumproject',
    src: 'https://www.youtube.com/embed/aqYste-PI7Q',
    category: 'video',
    title: 'Múzeum projekt',
  },
  {
    id: 'naturalbacklight',
    src: 'https://www.youtube.com/embed/ZB5AobeCfCU',
    category: 'video',
    title: 'Természetes ellenfény',
  },
  {
    id: 'volunteering',
    src: 'https://www.youtube.com/embed/l9_FHdCD3fU',
    category: 'video',
    title: 'Az Év Önkéntes Programja: InDaHOuse Hungary Egyesület',
  },
  {
    id: 'riport-2',
    src: 'https://www.youtube.com/embed/MdQE2vvgf2w',
    category: 'video',
    title: 'Riportfilm',
  },
  {
    id: 'portre',
    src: 'https://www.youtube.com/embed/Nexd9HmicII',
    category: 'video',
    title: 'Portréfilm - Andrássy hagyaték',
  },
  {
    id: 'tarsadalmicelu-1',
    src: 'https://www.youtube.com/embed/vwesHwjbDFw',
    category: 'video',
    title: 'Társadalmi célú ismeretterjesztő videó',
  },
  {
    id: 'fozes',
    src: 'https://www.youtube.com/embed/b-5uszQBO6M',
    category: 'video',
    title: 'Főzős videó',
  },
  {
    id: 'tarsadalmicelu-2',
    src: 'https://www.youtube.com/embed/NzLzmWIAjSQ',
    category: 'video',
    title: 'Társadalmi célú videó',
  },
]

const photos = Object.entries(
  import.meta.glob('../assets/ref_pictures/**/*.{jpg,jpeg,png,webp,avif,jfif}', {
    eager: true,
    query: '?url',
    import: 'default',
  })
).map(([path, src]) => ({
  id: path,
  src,
  category: 'photo',
  photoCategory: path.includes('/tárgy')
    ? 'targyfoto'
    : path.includes('/kaja')
      ? 'etelfoto'
    : path.includes('/portré')
      ? 'portrefoto'
    : path.includes('/esemény')
      ? 'esemenyfoto'
    : null,
  title: getMediaTitle(path),
}))

const projects = []
const mediaCount = Math.max(photos.length, videos.length)

for (let index = 0; index < mediaCount; index += 1) {
  if (photos[index]) projects.push(photos[index])
  if (videos[index]) projects.push(videos[index])
}

function getMediaTitle(path) {
  return path
    .split('/')
    .pop()
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]/g, ' ')
}

function References() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [activePhotoFilter, setActivePhotoFilter] = useState('all')
  const [playingVideo, setPlayingVideo] = useState(null)
  const galleryRef = useRef(null)
  const cardPositions = useRef(new Map())
  const visibleProjects = projects.filter(
    (project) =>
      (activeFilter === 'all' || project.category === activeFilter) &&
      (activeFilter !== 'photo' ||
        activePhotoFilter === 'all' ||
        project.photoCategory === activePhotoFilter)
  )

  useLayoutEffect(() => {
    const cards = galleryRef.current?.querySelectorAll('[data-gallery-id]')
    if (!cards) return

    const nextPositions = new Map()
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    cards.forEach((card) => {
      const { x, y } = card.getBoundingClientRect()
      const previousPosition = cardPositions.current.get(card.dataset.galleryId)

      if (previousPosition && !reduceMotion && typeof card.animate === 'function') {
        const deltaX = previousPosition.x - x
        const deltaY = previousPosition.y - y

        if (deltaX || deltaY) {
          card.animate(
            [
              { transform: `translate(${deltaX}px, ${deltaY}px)` },
              { transform: 'translate(0, 0)' },
            ],
            { duration: 280, easing: 'ease-out' }
          )
        }
      }

      nextPositions.set(card.dataset.galleryId, { x, y })
    })

    cardPositions.current = nextPositions
  }, [activeFilter, activePhotoFilter])

  return (
    <main className="referencesPage">
      <header className="references-heading">
        <p className="references-eyebrow">Stepmotions · Válogatás</p>
        <h1>Munkáim</h1>
        <p className="references-intro">
          Tekintsd meg munkáimat, tetszés szerint szűrj rá a számodra releváns kategóriára!
        </p>
      </header>

      <nav className="gallery-filters" aria-label="Munkák szűrése">
        {filters.map((filter) => (
          <button
            key={filter.value}
            className="gallery-filter"
            type="button"
            aria-pressed={activeFilter === filter.value}
            onClick={() => {
              setActiveFilter(filter.value)
              setActivePhotoFilter('all')
            }}
          >
            {filter.label}
          </button>
        ))}
      </nav>

      {activeFilter === 'photo' && (
        <nav
          className="gallery-filters gallery-photo-filters"
          aria-label="Fotók kategóriái"
        >
          {photoFilters.map((filter) => (
            <button
              key={filter.value}
              className="gallery-filter"
              type="button"
              aria-pressed={activePhotoFilter === filter.value}
              onClick={() => setActivePhotoFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </nav>
      )}

      <section
        ref={galleryRef}
        className="references-gallery"
        aria-label="Munkák galériája"
        aria-live="polite"
      >
        {visibleProjects.map((project) => (
          <article
            className={`gallery-card gallery-card--${project.category}`}
            key={project.id}
            data-gallery-id={project.id}
          >
            <div className="gallery-media">
              {project.category === 'video' ? (
                playingVideo === project.id ? (
                  <iframe
                    src={`${project.src}?autoplay=1`}
                    title={project.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <button
                    className="gallery-video-preview"
                    type="button"
                    onClick={() => setPlayingVideo(project.id)}
                    aria-label={`Videó lejátszása: ${project.title}`}
                  >
                    <img
                      src={`https://img.youtube.com/vi/${project.src.split('/').pop()}/hqdefault.jpg`}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="gallery-video-play" aria-hidden="true">
                      <svg viewBox="0 0 24 24" focusable="false">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </button>
                )
              ) : (
                <img src={project.src} alt={project.title} loading="lazy" />
              )}
            </div>
            {project.category === 'video' ? (
              <>
                <h2 className="gallery-title">{project.title}</h2>
                <span className="gallery-category gallery-category--below">
                  Videó
                </span>
              </>
            ) : (
              <span className="gallery-category gallery-category--below">
                Fotó
              </span>
            )}
          </article>
        ))}
        {activeFilter === 'photo' &&
          activePhotoFilter !== 'all' &&
          visibleProjects.length === 0 && (
            <p className="gallery-empty">
              Ehhez a kategóriához még nincs feltöltött fotó.
            </p>
          )}
      </section>
    </main>
  )
}

export default References