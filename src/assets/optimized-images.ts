import collage480 from "./laurea-collage-480.webp.asset.json";
import collage960 from "./laurea-collage-960.webp.asset.json";
import collage1600 from "./laurea-collage-1600.webp.asset.json";
import logo207 from "./nutrirsi-consapevolmente-logo-207.webp.asset.json";
import portrait480 from "./presentazione-instagram-480.webp.asset.json";
import portrait960 from "./presentazione-instagram-960.webp.asset.json";
import portrait1080 from "./presentazione-instagram-1080.webp.asset.json";
import donna480 from "./specializzazione-donna-480.webp.asset.json";
import donna960 from "./specializzazione-donna-960-optimized.webp.asset.json";
import donna1024 from "./specializzazione-donna-1024-optimized.webp.asset.json";
import rieducazione480 from "./specializzazione-rieducazione-480.webp.asset.json";
import rieducazione960 from "./specializzazione-rieducazione-960.webp.asset.json";
import rieducazione1536 from "./specializzazione-rieducazione-1536.webp.asset.json";
import sportiva480 from "./specializzazione-sportiva-480.webp.asset.json";
import sportiva960 from "./specializzazione-sportiva-960-optimized.webp.asset.json";
import sportiva1024 from "./specializzazione-sportiva-1024-optimized.webp.asset.json";
import vegetariana480 from "./specializzazione-vegetariana-480.webp.asset.json";
import vegetariana960 from "./specializzazione-vegetariana-960-optimized.webp.asset.json";
import vegetariana1024 from "./specializzazione-vegetariana-1024-optimized.webp.asset.json";
import bioimpedenziometria480 from "./strumento-bioimpedenziometria-480.webp.asset.json";
import bioimpedenziometria960 from "./strumento-bioimpedenziometria-960.webp.asset.json";
import bioimpedenziometria1440 from "./strumento-bioimpedenziometria-1440.webp.asset.json";
import metroBilancia480 from "./strumento-metro-bilancia-480.webp.asset.json";
import metroBilancia960 from "./strumento-metro-bilancia-960.webp.asset.json";
import metroBilancia1220 from "./strumento-metro-bilancia-1220.webp.asset.json";
import plicometro480 from "./strumento-plicometro-480.webp.asset.json";
import plicometro896 from "./strumento-plicometro-896.webp.asset.json";
import studio480 from "./studio-nutrizionista-480.webp.asset.json";
import studio960 from "./studio-nutrizionista-960.webp.asset.json";
import studio1448 from "./studio-nutrizionista-1448.webp.asset.json";

// Same photographs, uncropped WebP variants; original assets remain preserved.
export const collage = {
  src: collage1600.url,
  srcSet:
    `${collage480.url} 480w` + ", " + `${collage960.url} 960w` + ", " + `${collage1600.url} 1600w`,
  width: 1600,
  height: 1600,
};

export const logo = {
  src: logo207.url,
  srcSet: `${logo207.url} 207w`,
  width: 207,
  height: 150,
};

export const portrait = {
  src: portrait1080.url,
  srcSet:
    `${portrait480.url} 480w` +
    ", " +
    `${portrait960.url} 960w` +
    ", " +
    `${portrait1080.url} 1080w`,
  width: 1080,
  height: 1350,
};

export const donna = {
  src: donna1024.url,
  srcSet: `${donna480.url} 480w` + ", " + `${donna960.url} 960w` + ", " + `${donna1024.url} 1024w`,
  width: 1024,
  height: 1024,
};

export const rieducazione = {
  src: rieducazione1536.url,
  srcSet:
    `${rieducazione480.url} 480w` +
    ", " +
    `${rieducazione960.url} 960w` +
    ", " +
    `${rieducazione1536.url} 1536w`,
  width: 1536,
  height: 1536,
};

export const sportiva = {
  src: sportiva1024.url,
  srcSet:
    `${sportiva480.url} 480w` +
    ", " +
    `${sportiva960.url} 960w` +
    ", " +
    `${sportiva1024.url} 1024w`,
  width: 1024,
  height: 1024,
};

export const vegetariana = {
  src: vegetariana1024.url,
  srcSet:
    `${vegetariana480.url} 480w` +
    ", " +
    `${vegetariana960.url} 960w` +
    ", " +
    `${vegetariana1024.url} 1024w`,
  width: 1024,
  height: 1024,
};

export const bioimpedenziometria = {
  src: bioimpedenziometria1440.url,
  srcSet:
    `${bioimpedenziometria480.url} 480w` +
    ", " +
    `${bioimpedenziometria960.url} 960w` +
    ", " +
    `${bioimpedenziometria1440.url} 1440w`,
  width: 1440,
  height: 1520,
};

export const metroBilancia = {
  src: metroBilancia1220.url,
  srcSet:
    `${metroBilancia480.url} 480w` +
    ", " +
    `${metroBilancia960.url} 960w` +
    ", " +
    `${metroBilancia1220.url} 1220w`,
  width: 1220,
  height: 1289,
};

export const plicometro = {
  src: plicometro896.url,
  srcSet: `${plicometro480.url} 480w` + ", " + `${plicometro896.url} 896w`,
  width: 896,
  height: 946,
};

export const studio = {
  src: studio1448.url,
  srcSet:
    `${studio480.url} 480w` + ", " + `${studio960.url} 960w` + ", " + `${studio1448.url} 1448w`,
  width: 1448,
  height: 1086,
};
