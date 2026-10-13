import headerVideo from '../assets/home-header.mp4'

function Home() {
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
          <h1>Step motions logó</h1>
          <p>Professzionális videó- és képgyártás</p>

          <img src="/picture.png" alt="" />
        </div>

      </section>

      <section className="home-content">
        {/* rest of your homepage */}

        <h1>Kik vagyunk mi?</h1>
        <p>A Stepmotions csapata számára az ügyfél elégedettsége a legfontosabb. Éppen ezért úgy dolgozunk, hogy a kliens észre se vegye a munkafolyamatot. A megállapodást követően napokon belül leszállítjuk a megrendelt videót, amely a legmagasabb szakmai kritériumoknak felel meg.</p>

        <h1>Mivel foglalkozunk?</h1>
        <p>Ide mehet a szolgáltatások bemutatása.</p>

        <h1>Kiemelt munkáink</h1>
        <p>Itt valahogy bemutatni a videókat és a képeket, esetleg külön fülön?</p>

        <h1>Partnereink</h1>
        <p>Ide mehetnek a partnerek logói, kiemelve a "kedvenceket".</p>

        <h1>Dolgozzunk együtt!</h1>
        <p>Ide mehetnek az elérhetőségek.</p>

      </section>

    </main>
  )
}

export default Home