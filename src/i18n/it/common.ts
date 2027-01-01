export const common = {
  brand: 'ledbanner.com',
  nav: { ledMatrix: 'Matrice LED', neon: 'Insegna al Neon', graffiti: 'Graffiti', lightstick: 'Bacchetta Luminosa' },
  fullscreen: { label: 'Schermo Intero', exit: 'Esci da Schermo Intero (Esc)', concert: 'Schermo Intero Concerto' },
  skip: { presets: 'Salta a Predefiniti', studio: 'Salta a Studio' },
  rail: { stage: 'Palco', presets: 'Predefiniti', studio: 'Studio', export: 'Esporta & QR', shortcuts: 'Scorciatoie' },
  pinned: { back: '↑ Indietro' },
  btn: {
    fullscreen: 'Schermo Intero', concertFullscreen: 'Schermo Intero Concerto', copyLink: 'Copia Link',
    copied: 'Copiato !', resetDefaults: 'Ripristina Predefiniti', saveCurrent: 'Salva Attuale',
    play: 'Riproduci', pause: 'Pausa', beatSyncOff: 'Sincronia Battito : Spento',
    beatSyncOn: 'Sincronia Battito : Attivo', micSyncOff: 'Sincronia Microfono : Spento',
    micSyncOn: 'Sincronia Microfono : Attivo', powerOn: 'Luce : Accesa', powerOff: 'Luce : Spenta',
    shufflePalette: 'Mescola Tavolozza', dayNight: 'Notte',
  },
  copy: {
    play: 'Riproduci', pause: 'Pausa', beatSyncOn: 'Sincronia Battito : Attivo',
    beatSyncOff: 'Sincronia Battito : Spento', copied: 'Copiato !', copyLink: 'Copia Link',
    recording: 'Registrazione (4s)…', recordWebm: 'Registra 4s WebM',
    micPermission: 'È richiesta l\'autorizzazione del microfono per Sincronia Battito Audio.',
    webmUnsupported: 'La registrazione WebM non è supportata da questo browser.',
    savedUntitled: 'Senza Titolo', deleteTitle: 'Elimina banner salvato',
  },
  label: { screenAwake: 'Schermo Attivo', liveStage: 'Palco Live', liveSign: 'Cartello Live', livePiece: 'Pezzo Live' },
  alert: {
    micPermission: 'È richiesta l\'autorizzazione del microfono per Sincronia Battito Audio.',
    webmUnsupported: 'La registrazione WebM non è supportata da questo browser.',
  },
  saved: { untitled: 'Senza Titolo', delete: 'Elimina' },
};

export type CommonDict = typeof common;
