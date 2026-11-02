import { useRef, useState, useEffect } from "react";
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import 'leaflet.markercluster';
import './themeComp/KarttaComp.css';

import { kalapaikat, esteettomat } from '../assets/locations';
import { veneenlaskupaikat } from '../assets/locations2';

import {
  FaMapPin,
  FaCrosshairs,
  FaShip
} from 'react-icons/fa';

import ReactDOMServer from 'react-dom/server';
import { useLocation } from "react-router-dom";

// Leaflet default icon fix
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

// Klustereiden värit
const CLUSTER_COLORS = {
  vene: {
    bg: '#383838',
    inner: '#696969',
    text: '#ffffff'
  },
  kala: {
    bg: '#0096FF',
    inner: '#0000FF',
    text: '#ffffff'
  }
};

type SelectedLayer = 'kalapaikka' | 'esteettomat' | null;

export default function KarttaComp() {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstance = useRef<L.Map | null>(null);

  const [attributionOpen, setAttributionOpen] = useState(false);
  const [center, setCenter] = useState<[number, number] | null>(null);
  const [initialZoom, setInitialZoom] = useState<number>(6);

  // Karttatasojen valinnat
  const [selectedLayer, setSelectedLayer] =
    useState<SelectedLayer>('kalapaikka');

  const [boatPlacesOpen, setBoatPlacesOpen] = useState(false);
  const [layerMenuOpen, setLayerMenuOpen] = useState(false);

  // Erilliset klusteriryhmät
  const kalaLayerRef = useRef<L.MarkerClusterGroup | null>(null);
  const esteetonLayerRef = useRef<L.MarkerClusterGroup | null>(null);
  const boatLayerRef = useRef<L.MarkerClusterGroup | null>(null);

  const location = useLocation();

  // ==========================================
  // 1. KARTAN SIJAINTI
  // ==========================================

  useEffect(() => {
    const params = new URLSearchParams(location.search);

    const urlLat = params.get("lat");
    const urlLng = params.get("lng");
    const urlZoom = params.get("zoom");

    if (urlLat && urlLng) {
      const lat = parseFloat(urlLat);
      const lng = parseFloat(urlLng);
      const zoom = urlZoom ? parseInt(urlZoom) : 8;

      if (!isNaN(lat) && !isNaN(lng)) {
        setCenter([lat, lng]);
        setInitialZoom(zoom);
        return;
      }
    }

    const raw = localStorage.getItem("cachedLocation");

    if (raw) {
      try {
        const pos = JSON.parse(raw);
        setCenter([
          pos.coords.latitude,
          pos.coords.longitude
        ]);
        return;
      } catch (e) {
        console.warn("Virhe JSON-parsessa:", e);
      }
    }

    setCenter([66.057, 28.078]);

  }, [location.search]);


  // ==========================================
  // 2. KARTAN LUONTI
  // ==========================================

  useEffect(() => {
    if (!mapRef.current || !center || mapInstance.current) return;

    requestAnimationFrame(() => {
      const map = L.map(mapRef.current!, {
        attributionControl: false
      }).setView(center, initialZoom);

      mapInstance.current = map;

      L.control.scale({
        position: 'bottomleft',
        imperial: false
      }).addTo(map);

      L.tileLayer(
        'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
        {
          minZoom: 3,
          maxZoom: 17
        }
      ).addTo(map);

      setTimeout(() => {
        map.invalidateSize();
      }, 100);


      // Marker-ikoni
      const makeIcon = (color: string) =>
        L.divIcon({
          html: ReactDOMServer.renderToString(
            <div style={{
              color,
              fontSize: '16px',
              textAlign: 'center'
            }}>
              <FaMapPin />
            </div>
          ),
          className: 'custom-fa-icon',
          iconSize: [18, 18],
          iconAnchor: [9, 18]
        });


      // Klusteri-ikoni
      const createClusterIcon = (
        cluster: L.MarkerCluster,
        config: typeof CLUSTER_COLORS.vene
      ) => {
        const childCount = cluster.getChildCount();

        return L.divIcon({
          html: `
            <div style="
              background-color: ${config.bg};
              width: 40px;
              height: 40px;
              border-radius: 50%;
              display: flex;
              justify-content: center;
              align-items: center;
            ">
              <div style="
                background-color: ${config.inner};
                width: 30px;
                height: 30px;
                border-radius: 50%;
                display: flex;
                justify-content: center;
                align-items: center;
                color: ${config.text};
                font-weight: bold;
                font-size: 12px;
              ">
                ${childCount}
              </div>
            </div>
          `,
          className: 'custom-marker-cluster',
          iconSize: L.point(40, 40)
        });
      };


      // ==========================================
      // 3. KALAPAIKAT
      // ==========================================

      const kalaClusterGroup = L.markerClusterGroup({
        chunkedLoading: true,
        maxClusterRadius: 30,
        iconCreateFunction: (cluster) =>
          createClusterIcon(cluster, CLUSTER_COLORS.kala)
      });

      kalapaikat.forEach(loc => {
        const marker = L.marker(
          [loc.lat, loc.lng],
          { icon: makeIcon('#0000FF') }
        ).bindPopup(
          `<b>${loc.paikka}</b><br>
           Kalastuskohdelaji: ${loc.lajit}<br>
           <a href="${loc.url}">Avaa sivu</a>`
        );

        kalaClusterGroup.addLayer(marker);
      });

      kalaLayerRef.current = kalaClusterGroup;

      // Oletuksena kalapaikat näkyviin
      kalaClusterGroup.addTo(map);


      // ==========================================
      // 4. ESTEETTÖMÄT KALASTUSPAIKAT
      // ==========================================

      const esteetonClusterGroup = L.markerClusterGroup({
        chunkedLoading: true,
        maxClusterRadius: 30,
        iconCreateFunction: (cluster) =>
          createClusterIcon(cluster, CLUSTER_COLORS.kala)
      });

      esteettomat.forEach(loc => {
        const marker = L.marker(
          [loc.lat, loc.lng],
          { icon: makeIcon('#FF4433') }
        ).bindPopup(
          `<b>${loc.paikka}</b><br>
           Kalastuskohdelaji: ${loc.lajit}<br>
           <a href="${loc.url}">Avaa sivu</a>`
        );

        esteetonClusterGroup.addLayer(marker);
      });

      esteetonLayerRef.current = esteetonClusterGroup;


      // ==========================================
      // 5. VENEENLASKUPAIKAT
      // ==========================================

      const boatClusterGroup = L.markerClusterGroup({
        chunkedLoading: true,
        maxClusterRadius: 50,
        iconCreateFunction: (cluster) =>
          createClusterIcon(cluster, CLUSTER_COLORS.vene)
      });

      const bounds = L.latLngBounds([]);

      veneenlaskupaikat.forEach(loc => {
        const marker = L.marker(
          [loc.lat, loc.lng],
          { icon: makeIcon('#383838') }
        ).bindPopup(
          `<b>${loc.paikka}</b><br>
           Luiskantyyppi: ${loc.luiskantyyppi}`
        );

        boatClusterGroup.addLayer(marker);
        bounds.extend([loc.lat, loc.lng]);
      });

      boatLayerRef.current = boatClusterGroup;

      // Veneenlaskupaikkoja ei lisätä oletuksena kartalle


      // ==========================================
      // 6. KARTAN ALKUNÄKYMÄ
      // ==========================================

      const params = new URLSearchParams(location.search);

      const hasUrlLocation =
        params.get('lat') !== null &&
        params.get('lng') !== null;

      if (veneenlaskupaikat.length > 0 && !hasUrlLocation) {
        map.fitBounds(bounds, {
          padding: [50, 50]
        });
      }

    });

  }, [center, initialZoom]);


  // ==========================================
  // 7. KARTTATASOJEN NÄYTTÄMINEN
  // ==========================================

  useEffect(() => {
    const map = mapInstance.current;

    if (!map) return;

    // Poistetaan ensin molemmat kalastusryhmät
    if (kalaLayerRef.current) {
      map.removeLayer(kalaLayerRef.current);
    }

    if (esteetonLayerRef.current) {
      map.removeLayer(esteetonLayerRef.current);
    }

    // Lisätään valittu kalastuskohderyhmä
    if (selectedLayer === 'kalapaikka' && kalaLayerRef.current) {
      map.addLayer(kalaLayerRef.current);
    }

    if (selectedLayer === 'esteettomat' && esteetonLayerRef.current) {
      map.addLayer(esteetonLayerRef.current);
    }

  }, [selectedLayer]);


  // ==========================================
  // 8. VENEENLASKUPAIKKOJEN NÄYTTÄMINEN
  // ==========================================

  useEffect(() => {
    const map = mapInstance.current;
    const boatLayer = boatLayerRef.current;

    if (!map || !boatLayer) return;

    if (boatPlacesOpen) {
      map.addLayer(boatLayer);
    } else {
      map.removeLayer(boatLayer);
    }

  }, [boatPlacesOpen]);


  // ==========================================
  // 9. VALIKON VALINNAT
  // ==========================================

  const selectKalapaikat = () => {
    setSelectedLayer('kalapaikka');
  };

  const selectEsteettomat = () => {
    setSelectedLayer('esteettomat');
  };

  const toggleBoatPlaces = () => {
    setBoatPlacesOpen(prev => !prev);
  };


  // ==========================================
  // 10. KARTAN KÄYTTÖLIITTYMÄ
  // ==========================================

  return (
    <div
      id="leaftmap-container"
      style={{ position: 'relative' }}
    >

      <div
        id="leaft-map"
        ref={mapRef}
      />


      {/* Oikean yläkulman karttatasovalikko */}

      <div style={{
        position: 'absolute',
        top: '10px',
        right: '10px',
        zIndex: 1000
      }}>

        <button
          onClick={() => setLayerMenuOpen(prev => !prev)}
          style={{
            background: '#ffffff',
            color: '#333',
            padding: '8px 12px',
            borderRadius: '6px',
            border: '1px solid #ccc',
            cursor: 'pointer',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            fontWeight: 'bold'
          }}
        >
          <FaMapPin style={{ marginRight: '7px' }} />
          Karttatasot {layerMenuOpen ? '▲' : '▼'}
        </button>


        {layerMenuOpen && (
          <div style={{
            position: 'absolute',
            top: '42px',
            right: '0',
            width: '210px',
            background: '#ffffff',
            color: '#333',
            padding: '12px',
            borderRadius: '7px',
            border: '1px solid #ccc',
            boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
            fontSize: '14px'
          }}>

            <b style={{
              display: 'block',
              marginBottom: '10px'
            }}>
              Näytettävät kohteet
            </b>


            {/* Kalapaikat */}

            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '7px 0',
              cursor: 'pointer'
            }}>
              <input
                type="radio"
                name="fishLayer"
                checked={selectedLayer === 'kalapaikka'}
                onChange={selectKalapaikat}
              />

              <FaMapPin color="#0000FF" size={16} />

              Kalapaikka
            </label>


            {/* Esteettömät */}

            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '7px 0',
              cursor: 'pointer'
            }}>
              <input
                type="radio"
                name="fishLayer"
                checked={selectedLayer === 'esteettomat'}
                onChange={selectEsteettomat}
              />

              <FaMapPin color="#FF4433" size={16} />

              Esteettömät
            </label>


            <div style={{
              borderTop: '1px solid #ddd',
              margin: '8px 0'
            }} />


            {/* Veneenlaskupaikat */}

            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '7px 0',
              cursor: 'pointer'
            }}>
              <input
                type="checkbox"
                checked={boatPlacesOpen}
                onChange={toggleBoatPlaces}
              />

              <FaShip color="#383838" size={16} />

              Veneenlaskupaikat
            </label>

          </div>
        )}

      </div>


      {/* Paikannuspainike */}

      <button
        onClick={() => {
          if (navigator.geolocation && mapInstance.current) {
            navigator.geolocation.getCurrentPosition(
              (pos) => {
                const lat = pos.coords.latitude;
                const lng = pos.coords.longitude;

                mapInstance.current!.panTo([lat, lng]);
              },
              (err) => {
                console.warn("Geolocation error:", err);
              }
            );
          }
        }}
        style={{
          position: 'absolute',
          top: '50px',
          right: layerMenuOpen ? '30px' : '10px',
          zIndex: 999,
          background: '#ffffff',
          color: '#333',
          padding: '7px 9px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          cursor: 'pointer',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
        }}
        title="Paikanna minut"
      >
        <FaCrosshairs size={20} />
      </button>


      {/* Selitepainike */}

      <button
        onClick={() => setAttributionOpen(prev => !prev)}
        style={{
          position: 'absolute',
          bottom: '10px',
          right: '10px',
          zIndex: 1000,
          borderRadius: '6px',
          width: '32px',
          height: '32px',
          fontWeight: 'bold',
          background: '#f0f0f0',
          color: '#333',
          border: '1px solid #ccc',
          cursor: 'pointer'
        }}
      >
        i
      </button>


      {/* Selite */}

      {attributionOpen && (
        <div style={{
          position: 'absolute',
          bottom: '10px',
          right: '45px',
          background: '#ffffff',
          color: '#222',
          padding: '8px 10px',
          borderRadius: '6px',
          zIndex: 1001,
          maxWidth: '220px',
          boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
          fontSize: '14px'
        }}>

          <button
            onClick={() => setAttributionOpen(false)}
            style={{
              float: 'right',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              color: '#444',
              fontSize: '14px'
            }}
          >
            ✕
          </button>

          <div>
            <b>Selite:</b><br />

            Kalapaikka
            <FaMapPin size={15} color="#0000FF" />
            <br />

            Esteetön kalastuspaikka
            <FaMapPin size={15} color="#FF4433" />
            <br />

            Veneenlaskupaikka
            <FaMapPin size={15} color="#383838" />
            <br />

            <small>
              &copy; OpenStreetMap contributors<br />
              &copy; OpenTopoMap
            </small>
          </div>

        </div>
      )}

    </div>
  );
}