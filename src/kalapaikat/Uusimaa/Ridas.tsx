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
      <MainLayout title="Fisumobi" pagetitle={<span style={{ fontSize: '0.9rem', color: '#007aff', letterSpacing: '2px', fontStyle: 'italic' }}> - Ridas- ja Sykärijärvi</span>} footer={footer}>
       <article className="articleText"> 
        <div className="textIntroduction">
          <p>
          Hyvinkään matalat ja rehevät Ridasjärvi ja Sykäri ovat tunnettuja erityisesti suurista hauistaan, ja Sykäriltä nousee satunnaisesti myös kookkaita kuhia.</p>
          <p>
          Rantakalastuspaikkoja on vähän, mutta järvillä on veneenvuokrausmahdollisuus.
          </p>
          <p>
          Talvikalastajille järvet tarjoavat hyvänkokoisia pilkkiahvenia sekä Ridasjärveen Keravanjoesta talvehtimaan nousevia istutettuja lohikaloja.
          </p>
        </div>
        <section>
        <p>
          <strong>Kalasto</strong>:  hauki, ahven, kuha, suutari, särki, lahna ja sorva.
          </p>
          <p>
          <strong>Palvelut</strong>: 
          <p><strong>Venevuokraus</strong></p>
          <p>
          Soutuveneitä voi vuokrata Elintarvikekioski Kylikseltä (Ridasjärven Kylätie 133, 05950 Hyvinkää).
          </p>
          <p>
          Vuokraveneet löytyvät:
          </p>
          <ul>
            <li>Ridasjärvi: käänny lintutornille Ridasjärven Kylätie 123, 05950 Hyvinkää. Venekatos on lintutornilta noin 50 metriä pohjoiseen.</li>
            <li>Sykäri: käänny Sälinkääntieltä 585, 05950 Hyvinkää parkkipaikalle. </li>
            </ul>           
          </p>
          <p>
          <strong>Pysäköinti</strong>: Vuokraveneiden ja veneenlaskupaikkojen yhteydessä parkkipaikat.
          </p>
        </section>
        <section>
            <p>
            <Link to={`/map/Kalakartta?lat=${60.64223242618073}&lng=${ 24.985413660372245}&zoom=14`}>
            <FaMap color='#4cd964'/>&nbsp;  Näytä kartalla (Ridasjärvi)
            </Link>
            </p>
            <p>
            <Link to={`/map/Kalakartta?lat=${60.66851214505122}&lng=${ 25.047825287543404}&zoom=14`}>
            <FaMap color='#4cd964'/>&nbsp;  Näytä kartalla (Sykäri) 
            </Link>
            </p>

            <h3 style={{ textAlign: 'center' }}>Info</h3>
            <p>
              <strong>Tietoa kalastuksesta ja mm. kartat</strong>:{' '}
              <span className='links'
                onClick={() => openLink('https://kalastuskunta.ridasjarvi.fi/kalastus/')}
              >
                Ridasjärven kalastuskunta
              </span>
              ,{' '}
              <span className='links'
                onClick={() => openLink('https://www.hyvinkaa.fi/ymparistofoorumi/luonnonsuojelu/kalastus-hyvinkaalla/hyvinkaan-virkistyskalastusalueet/ritasjarven-yhteisen-vesialueen-osakaskunta/')}
              >
                Hyvinkään kaupunki
                
              </span>
              ,{' '}
              <span className='links'
                onClick={() => openLink('https://www.jarviwiki.fi/wiki/Ridasj%C3%A4rvi_(21.094.1.001)')}
              >
               Järviwiki(Ridasjärvi)             
              </span>{' '}
                ja{' '}
              <span className='links'
                onClick={() => openLink('https://www.jarviwiki.fi/wiki/Syk%C3%A4ri_(21.094.1.002)')}
              >
               Järviwiki(Sykäri)             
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