import { useState } from 'react'

const filters = [
  { label: 'Összes munka', value: 'all' },
  { label: 'Videók', value: 'video' },
  { label: 'Fotók', value: 'photo' },
]

const videos = Object.entries(
  import.meta.glob('../assets/ref_videos/**/*.{mp4,webm,ogg,ogv,mov,m4v}', {
    eager: true,
    query: '?url',
    import: 'default',
  })
).map(([path, src]) => ({
  id: path,
  src,
  category: 'video',
  title: getMediaTitle(path),
}))

const photos = Object.entries(
  import.meta.glob('../assets/ref_pictures/**/*.{jpg,jpeg,png,webp,avif}', {
    eager: true,
    query: '?url',
    import: 'default',
  })
).map(([path, src]) => ({
  id: path,
  src,
  category: 'photo',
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
  const visibleProjects = projects.filter(
    (project) => activeFilter === 'all' || project.category === activeFilter
  )

  return (
    <main className="referencesPage">
      <header className="references-heading">
        <p className="references-eyebrow">Stepmotions · Válogatás</p>
        <h1>Munkáink</h1>
        <p className="references-intro">
          Videók és fotók egy helyen. Válassz kategóriát, vagy nézd meg az
          összes munkát.
        </p>
      </header>

      <nav className="gallery-filters" aria-label="Munkák szűrése">
        {filters.map((filter) => (
          <button
            key={filter.value}
            className="gallery-filter"
            type="button"
            aria-pressed={activeFilter === filter.value}
            onClick={() => setActiveFilter(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </nav>

      <section
        className="references-gallery"
        aria-label="Munkák galériája"
        aria-live="polite"
      >
        {visibleProjects.map((project) => (
          <article
            className={`gallery-card gallery-card--${project.category}`}
            key={project.id}
          >
            <div className="gallery-media">
              {project.category === 'video' ? (
                <video
                  src={project.src}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  aria-label={project.title}
                />
              ) : (
                <img src={project.src} alt={project.title} loading="lazy" />
              )}
            </div>
            {project.category === 'video' ? (
              <span className="gallery-category gallery-category--below">
                Videó
              </span>
            ) : (
              <span className="gallery-category gallery-category--below">
                Fotó
              </span>
            )}
          </article>
        ))}
      </section>
    </main>
  )
}

export default References