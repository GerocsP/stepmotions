import { useState } from 'react'
import behindTheCamera from '../assets/GerocsPeter_rolamfoto.jpg'
import showreel from '../assets/home-header.mp4'

const filters = [
  { label: 'Összes munka', value: 'all' },
  { label: 'Videók', value: 'video' },
  { label: 'Fotók', value: 'photo' },
]

const projects = [
  {
    id: 'showreel',
    category: 'video',
  },
  {
    id: 'behind-the-camera',
    category: 'photo',
  },
]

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
                  src={showreel}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  aria-label="Stepmotions videó"
                />
              ) : (
                <img
                  src={behindTheCamera}
                  alt="Gerőcs Péter, a Stepmotions alapítója"
                  loading="lazy"
                />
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
