import aboutPortrait from '../assets/GerocsPeter_rolamfoto.jpg'

function About(){

    return(
      <div className="aboutPage">
        <h1>A kamera mögött</h1>
        <div className="about-layout">
          <section className="about-copy">
            <p>Péter vagyok, a Stepmotions megálmodója.</p>
            <figure className="about-photo">
              <img src={aboutPortrait} alt="Gerőcs Péter, a Stepmotions alapítója" />
            </figure>
            <p>Állítólag már három éves koromban mindent szétszereltem.
              Telefont, rádiót, ami a kezem ügyébe került. Pár évvel később már nem csak szét,
              hanem össze is. A kreativitás számomra az élet hitbizománya, melyet két területen 
              kamatoztatok: alkotóművészként irodalommal, alkalmazott művészként pedig fotózással 
              és videózással foglalkozom. Előbbi elhatározás 13 éves koromban, utóbbi 25 éves 
              koromban született meg. Most 41 vagyok.
            </p>
            <p>
              A két terület kiválóan támogatja egymást: vizualitás az irodalomban, kreatív 
              koncepció a vizualitásban. Az ELTE esztétika tanszékének doktori képzésén az 
              elmúlt 40 év magyar regényirodalmának intermedialitásával foglalkoztam: fotó és 
              film a regényekben; ekfrasztikus képleírások. Videóimmal pedig igyekszem, még a 
              legegyszerűbb műfajokban is, történetet mesélni.
            </p>
            <p>Ami a technikai standardokat illeti: a legmodernebb SONY kamerákkal dolgozom, 
              és broadcast minőségben rögzítek hangot. Dolgozom hangtechnikusokkal és drónpilótákkal.
            </p>
          </section>
        </div>
      </div>
    )
}

export default About