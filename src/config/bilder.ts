/**
 * Bild-Manifest — die zentrale Stelle, an der jedes Bild der Website
 * eingetragen wird: Dateiname, Alt-Text, Quelle und KI-Kennzeichnung.
 *
 * Neues Bild registrieren:
 *   1. Datei in src/assets/bilder/ ablegen — Astro optimiert sie beim Build.
 *   2. Hier einen Eintrag ergänzen (Schlüssel frei wählbar, wird beim
 *      Einbinden über <InhaltsBild eintrag="..."> referenziert).
 *      Hero-Bilder gibt Hero123.astro direkt den Dateinamen mit; sie stehen
 *      hier trotzdem, damit die Bildquellen im Impressum vollständig sind.
 *
 * Mehr ist nicht nötig: Alt-Text, KI-Hinweis am Bild und die
 * "Bildquellen"-Auflistung im Impressum aktualisieren sich automatisch.
 */

export interface BildEintrag {
  /** Dateiname inkl. Endung, wie im jeweiligen Ordner abgelegt. */
  datei: string;
  /** Alt-Text für Screenreader/SEO. Bei rein dekorativen Bildern: ''. */
  alt: string;
  /** Kurze, menschenlesbare Bezeichnung für die Bildquellen-Auflistung im Impressum. */
  beschreibung: string;
  /** Quelle des Bildmaterials. */
  quelle: string;
  /** true, wenn das Bild (teilweise) KI-generiert ist — zeigt automatisch den Hinweis "mit KI erstellt" am Bild. */
  kiGeneriert: boolean;
}

export const BILDER = {
  // ---- Fallbeispiele: Vorher-Nachher-Paare, Objektfotos von Langmann ----
  // Alle sechs Bilder liegen als 1200x1200 in src/assets/bilder/ und werden
  // von Astro in WebP umgewandelt. Zufahrt und Terrasse stammen aus
  // Schnappschuessen (576x768) und wurden entrauscht, verdoppelt und
  // nachgeschaerft; der Bildausschnitt ist so gesetzt, dass Vorher und
  // Nachher denselben Bereich zeigen und die Ueberblendung nicht springt.

  zufahrtVorher: {
    datei: 'zufahrt-vorher.jpg',
    alt: 'Gepflasterte Grundstückszufahrt mit grünem Algenbelag zwischen den Steinen, im Hintergrund ein Backsteintor',
    beschreibung: 'Grundstückszufahrt vor der Reinigung',
    quelle: 'Langmann Facility Services',
    kiGeneriert: false,
  },
  zufahrtNachher: {
    datei: 'zufahrt-nachher.jpg',
    alt: 'Dieselbe Zufahrt nach der Reinigung: rotes Pflaster und heller Randstreifen, frei von Bewuchs',
    beschreibung: 'Grundstückszufahrt nach der Reinigung',
    quelle: 'Langmann Facility Services',
    kiGeneriert: false,
  },

  terrasseVorher: {
    datei: 'terrasse-vorher.jpg',
    alt: 'Natursteinterrasse mit grau-grünem Schmutzbelag, ein dunkler Pflasterstreifen verläuft quer durch die Fläche',
    beschreibung: 'Natursteinterrasse vor der Reinigung',
    quelle: 'Langmann Facility Services',
    kiGeneriert: false,
  },
  terrasseNachher: {
    datei: 'terrasse-nachher.jpg',
    alt: 'Dieselbe Terrasse nach der Reinigung: goldfarben gemaserter Granit, der Pflasterstreifen hebt sich hell ab',
    beschreibung: 'Natursteinterrasse nach der Reinigung',
    quelle: 'Langmann Facility Services',
    kiGeneriert: false,
  },

  treppeVorher: {
    datei: 'treppe-vorher.jpg',
    alt: 'Außentreppe aus Naturstein, die Stufen sind von Algen und Schmutz fast schwarz verfärbt, seitlich ein weißes Geländer',
    beschreibung: 'Natursteintreppe vor der Reinigung',
    quelle: 'Langmann Facility Services',
    kiGeneriert: false,
  },
  treppeNachher: {
    datei: 'treppe-nachher.jpg',
    alt: 'Dieselbe Treppe nach der Reinigung: die Stufen zeigen wieder den warmen, hellen Farbton des Natursteins',
    beschreibung: 'Natursteintreppe nach der Reinigung',
    quelle: 'Langmann Facility Services',
    kiGeneriert: false,
  },
  // ---- Hero-Hintergrund: Standbild des Hintergrundvideos ----
  // Erstes Einzelbild des eigenen Videos. Es wird gezeigt, solange das Video
  // lädt, und dauerhaft bei „Bewegung reduzieren". Start- und Franchise-Seite
  // nutzen dasselbe Standbild — nur so ist der Wechsel vom Bild zum Video
  // nicht zu sehen. Die frueheren Parlament-Hero-Bilder stehen deshalb nicht
  // mehr auf der Seite und sind hier ausgetragen (die Dateien liegen noch in
  // src/assets/bilder/).

  franchiseStand: {
    datei: 'franchise-stand.jpg',
    alt: 'Reinigungsmaschinen im Einsatz: Bürstenreinigung einer Photovoltaikanlage, Aufsitz-Scheuersaugmaschine und Einscheibenmaschine auf Steinboden',
    beschreibung: 'Hero-Standbild des Hintergrundvideos, Hochformat (Startseite und Franchise-Seite)',
    quelle: 'Langmann Facility Services',
    kiGeneriert: false,
  },
  franchiseStandBreit: {
    datei: 'franchise-stand-breit.jpg',
    alt: 'Reinigungsmaschinen im Einsatz: Bürstenreinigung einer Photovoltaikanlage, Aufsitz-Scheuersaugmaschine und Einscheibenmaschine auf Steinboden',
    beschreibung: 'Hero-Standbild des Hintergrundvideos, Querformat (Startseite und Franchise-Seite)',
    quelle: 'Langmann Facility Services',
    kiGeneriert: false,
  },

  // ---- Stockfotos auf den Leistungsseiten (Unsplash-Lizenz) ----
  // Keine eigenen Aufnahmen und keine konkreten Auftraege: Sie zeigen
  // typische Flaechen. Die Alt-Texte beschreiben darum nur, was zu sehen
  // ist, und behaupten kein Objekt von 123Reinigung.
  // Die Unsplash-Lizenz erlaubt die kostenlose kommerzielle Nutzung ohne
  // Namensnennung; die Nennung hier ist freiwillig und erwuenscht.

  leistungGebaeude: {
    datei: 'gebaeudereinigung-foyer.jpg',
    alt: 'Leeres Bürofoyer in Schwarzweiß: eine offene Treppe mit Glasgeländer, Aufzüge und ein spiegelnder Steinboden',
    beschreibung: 'Gebäudereinigung — Bürofoyer mit Treppe und spiegelndem Boden',
    quelle: 'Fer Troulik / Unsplash',
    kiGeneriert: false,
  },
  leistungNaturstein: {
    datei: 'naturstein-halle.jpg',
    alt: 'Große Eingangshalle mit poliertem Natursteinboden, in dem sich Leuchten und Wände spiegeln',
    beschreibung: 'Marmor & Naturstein — polierter Natursteinboden in einer Eingangshalle',
    quelle: 'Andy Wang / Unsplash',
    kiGeneriert: false,
  },
  leistungPflaster: {
    datei: 'pflaster-flaeche.jpg',
    alt: 'Nahaufnahme einer Pflasterfläche aus hellen und dunklen Betonsteinen im Reihenverband',
    beschreibung: 'Pflasterflächen — Betonsteinpflaster im Reihenverband',
    quelle: 'Shyam / Unsplash',
    kiGeneriert: false,
  },

  // ---- Referenzobjekte: je ein Objektfoto, 1200x900 (4:3) ----

  refParlament: {
    datei: 'ref-parlament.jpg',
    alt: 'Mitarbeiter mit Reinigungsmaschine vor der Säulenfront des Parlaments in Wien, im Vordergrund die geschwungene Granitmauer',
    beschreibung: 'Parlament Wien — Naturstein- und Pflasterreinigung',
    quelle: 'Langmann Facility Services',
    kiGeneriert: false,
  },
  refOebb: {
    datei: 'ref-oebb.jpg',
    alt: 'Mitarbeiter entfernt ein großflächiges Graffiti vom Seitenblech einer Lokomotive',
    beschreibung: 'ÖBB — Graffitientfernung an Schienenfahrzeugen',
    quelle: 'Langmann Facility Services',
    kiGeneriert: false,
  },
  // PLATZHALTER — zeigt einen historischen Ornamentboden, stammt aber NICHT
  // vom Objekt Unteres Belvedere. Vor dem Livegang durch das nachgereichte
  // Originalfoto ersetzen, sonst steht ein fremdes Objekt unter der Referenz.
  refBelvedere: {
    datei: 'ref-belvedere-platzhalter.jpg',
    alt: 'Historischer Ornamentboden aus Zementfliesen nach der Aufbereitung, die Musterung zeichnet sich klar ab',
    beschreibung: 'Historischer Ornamentboden (Platzhalterbild)',
    quelle: 'Langmann Facility Services',
    kiGeneriert: false,
  },

  // ---- Schirmherrschaften des UnternehmerCircle-Verbands ----
  // Freisteller des Verbands, dieselben Dateien wie auf 123pflege.at. Das Bauteil
  // SchirmFoto laedt sie ueber den Dateinamen; die Eintraege hier sorgen dafuer,
  // dass die Portraets in den Bildquellen des Impressums stehen.
  schirmHorvath: {
    datei: 'schirm-horvath.png',
    alt: 'Porträt Sascha Horvath',
    beschreibung: 'Schirmherrschaft: Porträt Sascha Horvath',
    quelle: 'UnternehmerCircle-Verband',
    kiGeneriert: false,
  },
  schirmRosinger: {
    datei: 'schirm-rosinger.png',
    alt: 'Porträt Alexandra Rosinger',
    beschreibung: 'Schirmherrschaft: Porträt Alexandra Rosinger',
    quelle: 'UnternehmerCircle-Verband',
    kiGeneriert: false,
  },
  schirmStrache: {
    datei: 'schirm-strache.png',
    alt: 'Porträt Heinz-Christian Strache',
    beschreibung: 'Schirmherrschaft: Porträt Heinz-Christian Strache',
    quelle: 'UnternehmerCircle-Verband',
    kiGeneriert: false,
  },
  schirmDoenmez: {
    datei: 'schirm-doenmez.png',
    alt: 'Porträt Efgani Dönmez',
    beschreibung: 'Schirmherrschaft: Porträt Efgani Dönmez',
    quelle: 'UnternehmerCircle-Verband',
    kiGeneriert: false,
  },
  schirmKaltenborn: {
    datei: 'schirm-kaltenborn.png',
    alt: 'Porträt Monisha Kaltenborn',
    beschreibung: 'Schirmherrschaft: Porträt Monisha Kaltenborn',
    quelle: 'UnternehmerCircle-Verband',
    kiGeneriert: false,
  },
  schirmFischl: {
    datei: 'schirm-fischl.png',
    alt: 'Porträt Harald Fischl',
    beschreibung: 'Schirmherrschaft: Porträt Harald Fischl',
    quelle: 'UnternehmerCircle-Verband',
    kiGeneriert: false,
  },
  schirmGlawischnig: {
    datei: 'schirm-glawischnig.png',
    alt: 'Porträt Dr. Eva Glawischnig',
    beschreibung: 'Schirmherrschaft: Porträt Dr. Eva Glawischnig',
    quelle: 'UnternehmerCircle-Verband',
    kiGeneriert: false,
  },
  schirmSchnabl: {
    datei: 'schirm-schnabl.png',
    alt: 'Porträt Franz Schnabl',
    beschreibung: 'Schirmherrschaft: Porträt Franz Schnabl',
    quelle: 'UnternehmerCircle-Verband',
    kiGeneriert: false,
  },
} as const satisfies Record<string, BildEintrag>;

export type BildKey = keyof typeof BILDER;

/** Liefert den Manifest-Eintrag zu einem Schlüssel, mit klarer Fehlermeldung bei Tippfehlern. */
export function getBild(eintrag: BildKey): BildEintrag {
  const bild = BILDER[eintrag];
  if (!bild) {
    throw new Error(`Kein Bild-Manifest-Eintrag für "${eintrag}" in src/config/bilder.ts gefunden.`);
  }
  return bild;
}

/** Bekannte Lizenz-/Rechte-Hinweise pro Quelle für die Bildquellen-Auflistung im Impressum. */
export const BILDQUELLEN_LIZENZ: Record<string, string> = {
  Canva: 'Canva-Inhaltslizenz',
  'Fer Troulik / Unsplash': 'Unsplash-Lizenz',
  'Andy Wang / Unsplash': 'Unsplash-Lizenz',
  'Shyam / Unsplash': 'Unsplash-Lizenz',
};
