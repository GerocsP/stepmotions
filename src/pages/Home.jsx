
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
        <p>A Stepmotions létrejötte óta számomra az ügyfél elégedettsége a legfontosabb. Éppen ezért úgy dolgozom, hogy a kliens észre se vagy a
          munkafolyamatot. A megállapodást követően napokon belül leszállítom a megrendelt végterméket, amely a legmagasabb szakmai kritériumoknak felel meg.
        </p>
        <p>Az oldal célja az ügyfél számára a portfólióm bemutatása és lehetőség a közös munkára.</p>
        <p>Legfontosabb általános tudnivalókat megtalálsz a nyitóoldalon, aho bemutatom milyen témákban dolgozom, betekintést nyújtok számomra különösen kedves projektjeimbe is,
          partnereimet is bemutatva akikkel volt szerencsém a korábbiakban és akár a jelenben is együtt dolgozni.Az oldal alján elérhetőségeimet is megtalálhatod.</p>
        <p>A kiemelt munkáimon kívül külön fülön több alkotásomat is bemutatom bátorkodva egy kicsit magamról is mesélek a vnatkozó szegmensben. Amennyiben érdekesnek találnád a közös
          munka lehetőségét, a Kapcsolat fülön vedd fel velem bátran a kapcsolatot direkt formában az ottani formot kitöltve.
        </p>

        <h1>Mivel foglalkozom?</h1>
        <p>Portfóliómat mindig is igyekeztem változatosan alakítani úgy, hogy közben a folyamat főként a kikapcsolódásról és a közvetítésről szóljon, amit átadok a videóimmal és fotóimmal.</p>
        <p>Az alábbi témákban vállalok megkereséseket, de már egyéb kategóriában is szívesen alkotok a kretivitás szabadságán.</p>
        <p>TODO: berakni a kategóriákat</p>

        <h1>Kiemelt munkáink</h1>
        <p>
          TODO!!! - tt pár fotó és videó lesz, videók "gifként"
        </p>
        <p>Ötlet: vagy csempés megoldásban, vaaaagy ilyen körbelapozóson. Én utóbbit érdekesebbnek tartom.</p>

        <h1>Partnereink</h1>
        <ul className="partner-logos">
          {partnerLogos.map((partner) => (
            <li key={partner.name}>
              <img src={partner.src} alt={partner.name} loading="lazy" />
            </li>
          ))}
        </ul>

        <h1>Dolgozzunk együtt!</h1>
        <p>Ide mehetnek az elérhetőségek.</p>
      </section>
    </main>
  )
}

export default Home