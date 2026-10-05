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
          <h1>Hi, I'm Eszter!</h1>
          <p>Welcome to my little creative hub ✷</p>

          <img src="/picture.png" alt="" />
        </div>

      </section>

      <section className="home-content">
        {/* rest of your homepage */}
      </section>

    </main>
  )
}

export default Home