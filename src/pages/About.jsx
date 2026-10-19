import aboutPortrait from '../assets/GerocsPeter_rolamfoto.jpg'

function About(){

    return(
      <div className="aboutPage">
        <h1>A kamera mögött</h1>
        <div className="about-layout">
          <section className="about-copy">
            <p>Sziasztok! Péter vagyok, a Stepmotions megálmodója.</p>
            <p>
              16 éve dolgozom vágóként és operatőrként. Másik szakmám a
              szépirodalom: a két terület kiválóan támogatja egymást: vizualitás
              az irodalomban, kreatív koncepció a vizualitásban. A legmodernebb
              SONY kamerákkal dolgozom, és broadcast minőségben rögzítek hangot.
              Dolgozom hangtechnikusokkal és drónpilótákkal.
            </p>
          </section>
          <figure className="about-photo">
            <img src={aboutPortrait} alt="Gerőcs Péter, a Stepmotions alapítója" />
          </figure>
        </div>
      </div>
    )
}

export default About