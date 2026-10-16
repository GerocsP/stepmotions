
import headerVideo from '../assets/home-header.mp4'
import headerTitle from '../assets/logo_transp_white.svg'

function Home() {
  const subtitle = 'Professzionális videó- és képgyártás'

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

      <section className="home-content">
        <h1>Kik vagyunk mi?</h1>
        <p>
          A Stepmotions csapata számára az ügyfél elégedettsége a
          legfontosabb. Éppen ezért úgy dolgozunk, hogy a kliens
          észre se vegye a munkafolyamatot. A megállapodást követően
          napokon belül leszállítjuk a megrendelt videót, amely a
          legmagasabb szakmai kritériumoknak felel meg.
        </p>

        <h1>Mivel foglalkozunk?</h1>
        <p>Ide mehet a szolgáltatások bemutatása.</p>

        <h1>Kiemelt munkáink</h1>
        <p>
          Itt valahogy bemutatni a videókat és a képeket,
          esetleg külön fülön?
        </p>

        <h1>Partnereink</h1>
        <p>
          Ide mehetnek a partnerek logói, kiemelve a "kedvenceket".
        </p>

        <h1>Dolgozzunk együtt!</h1>
        <p>Ide mehetnek az elérhetőségek.</p>
      </section>
    </main>
  )
}

export default Home