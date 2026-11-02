import MainLayout from '../../components/MainLayoutComp';
import "../../components/themeComp/Texts.css";
import { FaHouse,  FaMap , FaBookOpen, FaChartSimple, FaCloudSunRain } from 'react-icons/fa6';
import { Browser } from '@capacitor/browser';
import { Link } from 'react-router-dom'

import { useHistory } from 'react-router-dom';

const Kalapaikka: React.FC = () => {

  const history = useHistory(); 

  const openLink = (url: string) => {
     Browser.open({ url });
  };

  const footer = (openPopover: (type: "maps" | "fish") => void) => (
    <div className="footer">
      <FaHouse className="footer_icon" color="#6f6f6f" onClick={() => history.replace("/folder/Home")}/>  
      <FaMap className="footer_icon" onClick={() => openPopover("maps")} color="#1E90FF"/> 
      <FaBookOpen size="20" className="footer_icon" onClick={() => openPopover("fish")} color="#1E90FF"/>
      <FaChartSimple className="footer_icon" onClick={() => history.replace("/folder/Stat")} color="#1E90FF"/> 
      <FaCloudSunRain className="footer_icon" onClick={() => history.replace("/folder/Weather")} color="#1E90FF"/>
    </div>
  );
  
    return (
      <MainLayout title="Fisumobi" pagetitle={<span style={{ fontSize: '0.9rem', color: '#007aff', letterSpacing: '2px', fontStyle: 'italic' }}> - Saarijärvi</span>} footer={footer}>
       <article className="articleText"> 
        <div className="textIntroduction">
        <p>
            Saarijärven ympäristössä on useita järvi- ja jokikalastuskohteita.
            Pajulampi on kirjolohen virkistyskalastuskohde Saarijärven keskustan tuntumassa
            Heijostenkoski on Pahkalan luontopolun varrella sijaitseva koskikalastuskohde Saarijärven reitillä; Heijostenkosket muodostavat noin 2,5 kilometrin ketjun Vaaja-, Mylly-, Pitkä-, Haara- ja Rakinkosken välillä.
            Riekonkoski yhdistää Mahlunjärven ja Saarijärven kahdella koskiosuudella Riekontien varrella Kolkanlahdella. 
Visit Jyväskylä Region -sivuilla
 kuvataan laavua, wc:tä ja parkkipaikkaa Riekontien puolella sekä noin kilometrin kävelymatkaa Taipaleentien päästä. 
Visit Saarijärvi -sivuilla
 mainitaan laavu ja tulentekopaikka sekä että Muittarinkoski sijaitsee noin viiden kilometrin päässä. 
Saarijärven osakaskunnan kalastusluvat-sivuilla
 myydään koskilupia heitto- ja perhokalastukseen;
 Kalmukoski on Saarijärven koskireitin vaativin koskiosuus Kalmujoen varrella Kalmukoskentien 60 lähellä. 
Visit Jyväskylä Region -sivuilla
 kuvataan kevättulvan voimakasta virtaamaa, lammasaitauksen läpi kulkevaa polkua ja pöytää eväille; itärannan luvan myöntää Kalmukosken kalastuskunta ja länsirannan Kalmarin-Heijostenmäen osakaskunta. 
Finland.fishing.fi-sivuilla
 kerrotaan, että noin 500 metrin Kalmukosken jälkeen virtaa lyhyempi Haapakoski ja että molemmilla rannoilla on tulipaikka. 
Kalmarin-Heijostenmäen osakaskunnan koskikalastussivuilla
 myydään länsirannan lupia verkosta. Sallittuja menetelmiä ovat heitto- ja perhokalastus; kalastonhoitomaksu vaaditaan viehekalastukseen. Kohde sopii kokeneelle koskikalastajalle tai päiväretkelle Saarijärven reitillä.
 Majakoski laskee Kallinjärvestä Summaseen Tarvaalan kylällä Kallinjärventien varrella. 
Visit Jyväskylä Region -sivuilla
 kuvataan saarista ja haaroittuvasta koskiuomasta, sillalta näkyvää virtaa ja tien vieressä olevaa pysäköintialuetta sekä grillikatosta. 
Visit Saarijärvi -sivuilla
 mainitaan istukaslajeina kuha ja taimen, luontaisina ahven, harjus ja hauki sekä laavu ja tulentekopaikka; sallittuja menetelmiä ovat heitto- ja perhokalastus. 
Saarijärven osakaskunnan kalastusluvat-sivuilla
 myydään koskilupia yhdessä Riekonkosken, Muittarinkosken ja Konttijoki-Kotajoen kanssa; kalastonhoitomaksu vaaditaan viehekalastajiin. Lähellä ovat Biotalouskampus ja kivikaudenkylä, ja Saarijärven keskusta on noin kahdeksan kilometrin päässä.
 Lehtolankoski on pieni koskikohde Lehtolantien varrella Natura-alueen kainalossa. 
Visit Jyväskylä Region -sivuilla
 kuvataan koskea osana Saarijärven suosittua koskireittiä ja valtakunnallisesti arvokasta maisema-aluetta; viehekalastukseen tarvitaan kohdelupa ja kalastonhoitomaksu. 
Saarijärven reitin kalatalousalueen kalastusluvat-sivuilla
 kerrotaan, että 18–69-vuotiaiden viehekalastajiin vaaditaan kalastonhoitomaksu ja että vuoden 2026 lupia voi ostaa Ostaluvat.fi-palvelusta. 
Luontoon.fi-sivuilla
 kohde on listattu Saarijärven koskikohteeksi. 
 Tuhmakoski on leveä koskiosuus Tuhmajoen varrella Kalmari-Kalmukosken alueella Pariisintien sillan kupeessa. 
Visit Jyväskylä Region -sivuilla
 kuvataan koskea ja vanhaa myllyuomaa, portaita sillalta saarekkeelle sekä parkkipaikkaa, tulipaikkaa ja wc:tä. 
Kalmarin-Heijostenmäen osakaskunnan koskikalastussivuilla
 myydään Tuhmakosken vuorokausi- ja kausilupia verkosta; kalastonhoitomaksu vaaditaan viehekalastajiin. 
Finland.fishing.fi-sivuilla
 kerrotaan noin 240 metrin pituisesta koskesta, järvitaimenen ja harjuksen saaliista sekä tulipaikasta alapuolisella rauhallisella vedellä. Koski sopii kalastukseen ja evästauolle Saarijärven reitillä.
        </p>
          <p>
             Vetouisteluun Saarijärven ja Pääjärven alueet muodostavat Keski-Suomen sydämessä laajan ja monipuolisen kalastuskokonaisuuden, jota hallinnoi Saarijärven reitin kalatalousalue (SAARKA). Tämä vuonna 2019 perustettu alue yhdistää entiset Pääjärven ja Saarijärven kalastusalueet tarjoten kalastajille pääsyn noin 28 748 hehtaarin vesialueille Kyyjärven, Karstulan, Saarijärven, Uuraisten ja Äänekosken kuntien alueella. 
          </p>
          <p>
          Kalatalousalueella on kaksi yhteislupa-aluetta, Saarijärven yhteislupa ja Pääjärven yhteislupa.
          </p>
        </div>
        <section>
        <p>
          <strong>Kalastuskohdelaji</strong>: ahven, harjus, hauki, kuha ja taimen. Istutettuna järvilohi.
          </p>
          <p>
          <strong>Jokikalastuskohteet</strong>: Heijostenkoski, Tuhmakoski, Vihanninjoki, Karajoki, Selänpäänjoki, Muittarinkoski, Kalmukoski, Lehtolankoski, Riekonkoski, Majakoski, Konttijoki-Kotajoki ja Lannejoki.
          </p>
          <p>
              <strong>Luvat ja kalastusäännöt ym.</strong>:{' '}
              <span className='links'
                onClick={() => openLink('https://www.saarijarvenosakaskunta.net/kalastusluvat/')}
              >
                Saarijärvenosakaskunta
             </span>
            </p>
          <p>
          <strong>Pysäköinti</strong>: Sähkönokan venevalkama jossa on sorastettu laskupaikka (Räyskäläntie 682, 12920 Topeno). 
          Kaartjärvi Vene- ja uimarannan parkkipaikka (Vojakkalantie 164, 12950 Loppi). Veneenlaskupaikka rannalla jossa on matalaa pitkälle. Pilkille hyvä mennä.
          </p>
        </section>
        <section>
            <p>
            <Link to={`/map/Kalakartta?lat=${60.762297}&lng=${24.148923}&zoom=12`}> 


            <FaMap color='#4cd964'/>&nbsp;  Näytä kartalla
            </Link>
            </p>

            <h3 style={{ textAlign: 'center' }}>Info</h3>
            <p>
              <strong>Luvat ja kalastusäännöt</strong>:{' '}
              <span className='links'
                onClick={() => openLink('https://www.saarijarvenosakaskunta.net/kalastusluvat/')}
              >
                Lopenkalatalousalue
              </span>{' '}
              ja{' '}
              <span className='links'
                onClick={() => openLink('https://www.vanajavesi.fi/kalapaikkaopas/loppijarvi-ja-kaartjarvi-suurhaukea-uistellen/')}
              >
                Vanajavesikeskus
              </span>
            
            </p>
          </section>

         <div className="kalapaikkaKuva">
            <img
              src="./images/kalapaikkakuvat/kesa/hauki.png"
              className="imgKalastuspaikka"
              alt="hauki"
            />
          </div> 

        </article>
      </MainLayout>
    );
  };
  
  export default Kalapaikka;