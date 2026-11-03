import aboutPortrait from '../assets/GerocsPeter_rolamfoto.jpg'

function About(){

    return(
      <div className="aboutPage">
        <h1>A kamera mögött</h1>
        <div className="about-layout">
          <section className="about-copy">
            <p>Sziasztok! Péter vagyok, a Stepmotions megálmodója.</p>
            <figure className="about-photo">
              <img src={aboutPortrait} alt="Gerőcs Péter, a Stepmotions alapítója" />
            </figure>
            <p>Egészen gyerekkorom óta érdekeltek a kreativitás különböző kifejezőeszközei. Szerettem alkotni, ahol leginkább maga a folyamat kötött
              le mindig is. Így külön öröm számomra, hogy fenőttként a munkámban is kiaknázhatom a kreativitás különböző ágazatait. Célom a szakmai
              portfólió bemutatásán kívül (<a className="referencesLink" href="/references"><strong>Munkáim</strong></a>) az, hogy kicsit magamat is 
              bemutassam pár gondolatban, ugyanis fontosnak tartom az emberi kapcsolódást is az alkotási folyamatban. Tapasztalataim alapján sokkal könnyebb
              kialakítani a szimbiózist, ha megvan a közös hang, így kérlek engedjétek meg, hogy pár mondatban bemutatkozzak.
            </p>
            <p>
              16 éve dolgozom vágóként és operatőrként. Másik szakmám a
              szépirodalom: a két terület kiválóan támogatja egymást: vizualitás
              az irodalomban, kreatív koncepció a vizualitásban. A legmodernebb
              SONY kamerákkal dolgozom, és broadcast minőségben rögzítek hangot.
              Dolgozom hangtechnikusokkal és drónpilótákkal.
            </p>
          </section>
        </div>
      </div>
    )
}

export default About