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
      <MainLayout title="Fisumobi" pagetitle={<span style={{ fontSize: '0.9rem', color: '#007aff', letterSpacing: '2px', fontStyle: 'italic' }}> - Ylä- ja Keski-Keitele</span>} footer={footer}>
       <article className="articleText"> 
        <div className="textIntroduction">
            <p>
            Keitele on Kymijoen vesistön suurin ja Keski-Suomen toiseksi suurin järvi, jonka vedet ympäröivät Viitasaaren kaupunkia. Kalastuspaine Keiteleellä on vähäistä ja kalakannat ovat erinomaiset. Alueen yhtenäislupa kattaa myös Muuruejärven, jonka vedet laskevat Keihärinkosken kautta Ylä-Keiteleeseen.
            </p>
            <p>
            Alueen tunnettuja koskikalastuskohteita ovat taimenistaan kuuluisat Huopanankoski ja Keihärinkoski. Kolima–Keitele-koskireitillä on mahdollisuus kalastaa kolmella koskella.
            </p>
        </div>
          <h4>Ylä- ja Keski-Keitele</h4>
          <p>
          Ylä- ja Keski-Keiteleen vedenlaatu on luokiteltu erinomaiseksi tai hyväksi.
          </p>
          <p>
          Keitelepohjan matalat, ruovikkoiset lahtivedet ovat erinomaisia haukivesiä, niin rannalta kuin veneestäkin kalastaa. 
          </p>
          <p>
          Ylä-Keiteleen suurin selkä on syvä ja vähäsaarinen Pihkurinselkä, jossa Keiteleen taimen parhaiten viihtyy. Täällä on vetouistelijoiden apajat.
          </p>
          <p>
          Keski-Keiteleen isoja selkiä ovat Kokon-, Suova- ja Karttuselät, joissa syvänteistä nousee jyrkästi matalikkoja ja karikoita. Suovanselällä pilkkijät ovat talvella tavallinen näky.
          </p>
          <p>
          Ylä- ja Keski-Keiteleen pääasiallisia saaliskaloja ovat hauki, kuha, suureksikin kasvavat ahvenet sekä suurten selkien taimenet ja järvilohi. Talvella pilkkiin ottaa myös made. Lisäksi lahna ja säyne ovat paikoitellen yleisiä saaliita rannalta kalastavillekin.
          </p>
        <h4>Muuruejärvi</h4>
        <p>
        Muuruejärven kalasto on samankaltainen kuin Keiteleen. Kuhakanta on hyvä, ja Muuruejärvi on luontaisesti lisääntyvän Huopanankosken ja Keihärinkosken taimenen syönnösaluetta.
        </p>
        <p>
            <Link to={`/map/Kalakartta?lat=${63.11766365349322}&lng=${25.674117828698943}&zoom=11`}>  
            <FaMap color='#4cd964'/>&nbsp;  Näytä kartalla
            </Link>
        </p>
        <p>
            Alueen järviin on saatavilla eri kalastuslupia: Pohjois-Keiteleen viehekalastusalue lupa, Koko Keiteleen lupa ja Pohjoisen Keski-Suomen yhteisviehelupa.
            </p>
        <p>
          <strong>Luvat ja kalastusäännöt ym.</strong>:{' '}
            <span className='links'
                onClick={() => openLink('https://keiteleenkta.fi/kalastusluvat/')}
              >
                Keiteleen kalatalousalue
            </span>
        </p>
        <p>
          <strong>Luvat ja kalastusäännöt ym.</strong>:{' '}
            <span className='links'
                onClick={() => openLink('https://kskalatalouskeskus.fi/wp-content/uploads/2025/04/KSkalastuspaikkaopas-2025.pdf')}
              >
                Keski-Suomen kalapaikkaopas
            </span>
        </p>
        <div className="kalapaikkaKuva">
            <img
              src="./images/kalapaikkakuvat/kesa/uistelu5.png"
              className="imgKalastuspaikka"
              alt="hauki"
            />
          </div>
        <p>
        <h4>Jokikalastuskohteet</h4>
        </p>
        <strong>Kolima–Keitele-koskireitti</strong>
        <p>
        Kärnän- ja Kymönjärven välisellä noin 8,5 km pitkällä koskireitillä ovat Kymönkoski, Kärnänkoski sekä keskimmäinen koskista vain perhokalastukseen tarkoitettu Kellankoski.
        </p>
        <p>
         Koskilla saa kalastaa Metsähallituksen Eräluvat-palvelun luvalla 6576 Kolima–Keitele-koskireitti. Koskilla on kalastajakiintiöt. Kastuskohteena lajit taimen, harjus, ahven ja hauki.
         </p>
         <p>
          Koskilla on vuokrakämppä, laavuja nuotiopaikkoja yms.
         </p>
         <strong>Keihärinkoski</strong>
         <p>
          Yli 200 metriä pitkä koski Muuruejärven ja Ylä-Keiteleen välissä, jossa kalastus tapahtuu Metsähallituksen Eräluvat-palvelun 6586 Keihärinkoski -luvalla. Kalastus on sallittu ainoastaan perhokalastusvälinein. Saaliina taimenen lisäksi harjus, ahven, hauki ja kuha.
         </p>
         <p>
         Koskella on vuokrakämppiä ja keittokatos.
         </p>
         <p>
         <div className="kalapaikkaKuva">
            <img
              src="./images/kalapaikkakuvat/kesa/perhokalastaja.png"
              className="imgKalastuspaikka"
              alt="hauki"
            />
          </div> 
        </p>
         <strong>Huopanankoski</strong> 
         <p>
         Yksi Suomen tunnetuimmista urheilukalastuskoskista, joka on erityisen kuuluisa taimenista.
         </p>
         <p>
         Taimenen lisäksi koskesta voi saada saaliiksi säynävää, harjusta ja siikaa. Istutettavia kalalajeja ovat taimen ja harjus. Koski on noin kilometrin pituinen, ja siellä kalastetaan C&R-periaatteella (Catch and Release), eli kaikki saaliiksi saadut kalat on vapautettava.
         </p>
         <p>
         Huopanankosken merkittävyyttä lisää sen pitkä historia. Perhokalastusta on harjoitettu koskella jo 1800-luvun lopulta lähtien, ja se on yksi suomalaisen vapaa-ajankalastuksen historian tunnetuimmista sisävesikohteista. Kirjailija Juhani Aho on yksi koskella kalastaneista tunnetuimmista henkilöistä. Hän sai jopa oman nimikkokivensä kosken rannalle.
        </p> 
        <p>
          <strong>Tietoa, historiaa ym.</strong>:{' '}
            <span className='links'
                onClick={() => openLink('https://fi.wikipedia.org/wiki/Huopanankoski')}
              >
                Wikipedia/Huopanankoski
            </span>
        </p>
        <p>
          <strong>Luvat ja kalastusäännöt ym.</strong>:{' '}
            <span className='links'
                onClick={() => openLink('https://www.huopanankoski.com/kalastus-koskessa/')}
              >
                Huopanankoski
            </span>
        </p>
        <strong>Hilmonkoski</strong>  
        <p>
         Noin 3 kilometriä pitkä koskijakso Kannonkoskella, joka on tunnettu kalastuskohde taimenen ja harjuksen kalastukseen.
        </p>
        <p>
        Paikalla kalastuskeskuksen ”lupakioski”, tulipaikka ja käymälä sekä puu- ja jätehuolto.</p>  
        <p>
          <strong>Luvat ja kalastusäännöt ym.</strong>:{' '}
            <span className='links'
                onClick={() => openLink('https://www.hilmonkoski.fi/')}
              >
                Hilmonkoski
            </span>
            {' '}ja{' '}
            <span className='links'
                onClick={() => openLink('https://kannonkoski.fi/hilmonkoski')}
              >
                Kannonkosken kunta
            </span>
        </p>
        <p>
        <h4>Erityiskalastuskohteet</h4>
        </p>
        <p>
        Iso Koirajärvi Salamajärven kansallispuistossa on erämainen, luonnonkaunis järvi (erälupa 6566). Järven rannalla on Koirasalmen luontotupa, josta voi vuokrata veneen. Järven luontaiset kalalajit ovat hauki ja ahven, istutettuina järvitaimen ja siika.
        </p>
        <p>
        Tälle Metsähallituksen vapalupa-alueelle on tarjolla myös Koirajärvi–Heikinlampi-yhdistelmälupa, jolla Heikinlammessa on mahdollisuus kalastaa kirjolohta.
        </p>
        <p>
          <strong>Infoa</strong>:{' '}
            <span className='links'
                onClick={() => openLink('https://koirasalmi.com/')}
              >
                Koirasalmi
            </span>
        </p> 
        </article>
      </MainLayout>
    );
  };
  
  export default Kalapaikka;