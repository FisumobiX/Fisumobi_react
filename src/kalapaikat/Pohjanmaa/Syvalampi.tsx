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
      <MainLayout title="Fisumobi" pagetitle={<span style={{ fontSize: '0.9rem', color: '#007aff', letterSpacing: '2px', fontStyle: 'italic' }}> - Syvälampi - Syvis ja Perhonjoki</span>} footer={footer}>
       <article className="articleText"> 
        <div className="textIntroduction">
            <p>
                Syvälampi on Keski-Pohjanmaalla, Kaustisella sijaitseva moderni ja kaikille avoin esteetön virkistyskalastuspaikka. Tämän 500 metriä pitkän ja leveimmillään 70 metriä leveän istutuslammen ylläpidosta vastaa talkootoiminnallaan Kaustisen kalastuskunta.
            </p>
            <p>
            Samalla luvalla saa kalastaa myös Perhonjoen Perhonjoen Mosalan-, Markun- ja Ojalankoskella.
            </p>
        </div>
        <section>
        <p>
          <strong>Kalalajit</strong>: kirjolohi, siika, ahven ja suutari. Kirjolohta istutetaan lampeen ympäri vuoden, joten Syvälampi tarjoaa hyvät mahdollisuudet kalastukseen myös talvella. Se onkin suosittu kohde pilkkijöiden keskuudessa.
          </p>
          <p>
          <strong>Palvelut</strong>: Syvälampi on suunniteltu esteettömäksi ja alueella on panostettu erityisesti saavutettavuuteen, turvallisuuteen ja viihtyvyyteen, mikä tekee siitä myös perheystävällisen kohteen.
            Kalastuselämyksistä pääsevät nauttimaan kaikki vauvasta vaariin ja helposti myös pyörätuolilla ja vaikka lastenvaunujen kanssa sillä alueelta löytyvät:
            <ul>
                <li>Tasaiset ja turvalliset kulkureitit</li>
                <li>Esteettömät kalastuslaiturit</li>
                <li>Esteetön WC</li>
                <li>Esteetön grillikota</li>        
            </ul>
          </p>
          <p>
          <strong>Pysäköinti</strong>: Jylhäntie 592 Kaustinen. 
          </p> 
          <p>
          Alueelta löytyy runsaasti parkkitilaa aivan rannan tuntumasta.</p>         
        </section>
        <section>
            <p>
                <Link to={`/map/Kalakartta?lat=${63.59992264441748}&lng=${23.674473811648138}&zoom=12`}> 
                <FaMap color='#4cd964'/>&nbsp;  Näytä kartalla
                </Link>
            </p>

            <p>
              <strong>Luvat ja kalastussäännöt ym.</strong>:{' '}
              <span className='links'
                onClick={() => openLink('https://www.kase.fi/kaustisenkalastuskunta/')}
              >
                Kaustisen kalastuskunta
              </span>
            </p>
            <p>
               Sama kalastuslupa ei rajoitu vain Syvälampeen. Se oikeuttaa kalastamaan myös muilla Kaustisen kalastuskunnan vesillä, kuten Perhonjoen Mosalan-, Markun- ja Ojalankoskessa, joihin istutetaan myös kirjolohta.
            </p>
            <p>
                <Link to={`/map/Kalakartta?lat=${63.54376081419795}&lng=${23.7044865499269}&zoom=12`}> 
                <FaMap color='#4cd964'/>&nbsp;  Mosalan
                </Link>
            </p>
            <p>
                <Link to={`/map/Kalakartta?lat=${63.519867679935494}&lng=${23.731072052056287}&zoom=12`}> 
                <FaMap color='#4cd964'/>&nbsp;  Markunkoski
                </Link>
            </p>
          </section>

         <div className="kalapaikkaKuva">
            <img
              src="./images/kalapaikkakuvat/kesa/uistelija.png"
              className="imgKalastuspaikka"
              alt="uistelija"
            />
          </div> 

        </article>
      </MainLayout>
    );
  };
  
  export default Kalapaikka;