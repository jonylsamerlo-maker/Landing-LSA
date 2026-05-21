import { useState } from 'react';
import mapaArgentinaSvg from '../../../assets/mapas.svg?raw';
import './Diccionario.css';

const MAPA_ARGENTINA_SVG = mapaArgentinaSvg.replace(/<\?xml[^>]*>\s*/, '');

const optimizarVideoCloudinary = (url) =>
  url.replace('/video/upload/', '/video/upload/q_auto:eco,vc_auto,w_480/');

const VIDEOS_PROVINCIAS = {
  ARE: { nombre: "Entre Ríos", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385373/ENTRE-RIOS_ozbllx.mp4" },
  ARH: { nombre: "Chaco", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385702/CHACO_br1zue.mp4" },
  ARB: { nombre: "Buenos Aires", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385706/BuenosAires_mjtl8a.mp4" }, // ¡Corregido el link y la clave acá!
  ARA: { nombre: "Salta", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385282/SALTA_lxnnl3.mp4" },
  ARY: { nombre: "Jujuy", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385407/Jujuy_cv5jwy.mp4" },
  ARP: { nombre: "Formosa", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385371/FORMOSA_tnrgdw.mp4" },
  ARN: { nombre: "Misiones", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385400/MISIONES_uuqhk4.mp4" },
  ARW: { nombre: "Corrientes", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385296/CORRIENTES_tc2bgn.mp4" },
  ARK: { nombre: "Catamarca", video: "" }, // Queda listo para cuando lo tengas
  ARF: { nombre: "La Rioja", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385404/LARIOJA_kkuww4.mp4" },
  ARJ: { nombre: "San Juan", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385281/SANJuan_tdkd8c.mp4" },
  ARM: { nombre: "Mendoza", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385395/MENDOZA_twtgmy.mp4" },
  ARQ: { nombre: "Neuquén", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385401/NEUQUEN_n4say9.mp4" },
  ARU: { nombre: "Chubut", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385698/CHUBUT_dn50qk.mp4" },
  ARR: { nombre: "Río Negro", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385696/RIONegro_ptnspk.mp4" },
  ARZ: { nombre: "Santa Cruz", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385395/SANTACRUZ_oor0fq.mp4" },
  ARV: { nombre: "Tierra del Fuego", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385390/TIERRADELFUEGO_w0dk00.mp4" },
  ARS: { nombre: "Santa Fe", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385273/SANTAFE_c6kjed.mp4" },
  ART: { nombre: "Tucumán", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385376/TUCUMAN_wraoco.mp4" },
  ARG: { nombre: "Santiago del Estero", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385271/SANTIAGODELESTERO_oy85yu.mp4" },
  ARD: { nombre: "San Luis", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385275/SANLUIS_xdj9xj.mp4" },
  ARL: { nombre: "La Pampa", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385295/LAPAMPa_sxdzar.mp4" },
  ARX: { nombre: "Córdoba", video: "https://res.cloudinary.com/dazrigpz7/video/upload/v1779385371/CORDOBA_ie2h1h.mp4" }
};

function Diccionario() {
  const [provinciaSeleccionada, setProvinciaSeleccionada] = useState(null);

  const manejarClickProvincia = (id) => {
    const datos = VIDEOS_PROVINCIAS[id];
    if (datos && datos.video) {
      setProvinciaSeleccionada(datos);
    } else {
      setProvinciaSeleccionada({
        nombre: datos ? datos.nombre : "Provincia",
        error: "Pronto subiremos el video de esta seña."
      });
    }
  };

  const manejarClickMapa = (event) => {
    const provincia = event.target.closest('[id]');

    if (!provincia || !VIDEOS_PROVINCIAS[provincia.id]) {
      return;
    }

    manejarClickProvincia(provincia.id);
  };

  return (
    <main className="diccionario-page">
      <div className="mapa-seccion">
        <h1>Diccionario LSA</h1>
        <p>Seleccioná una provincia para aprender su seña en LSA.</p>
        
        <div
          className="mapa-wrapper"
          onClick={manejarClickMapa}
          dangerouslySetInnerHTML={{ __html: MAPA_ARGENTINA_SVG }}
          aria-label="Mapa interactivo de Argentina"
          role="img"
        >
        </div>
      </div>

      <div className="reproductor-seccion">
        {provinciaSeleccionada ? (
          <>
            <h2>Seña de: {provinciaSeleccionada.nombre}</h2>
            {provinciaSeleccionada.video ? (
              <video 
                key={provinciaSeleccionada.video} 
                src={optimizarVideoCloudinary(provinciaSeleccionada.video)}
                controls 
                muted
                playsInline
                preload="metadata"
              />
            ) : (
              <p className="placeholder-texto" style={{ color: '#ff6b6b' }}>
                {provinciaSeleccionada.error}
              </p>
            )}
          </>
        ) : (
          <p className="placeholder-texto">
            Hacé clic en los puntos del mapa para ver el video explicativo en Lengua de Señas Argentina.
          </p>
        )}
      </div>

    </main>
  );
}

export default Diccionario;
