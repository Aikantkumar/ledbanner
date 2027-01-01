export const common = {
  brand: 'ledbanner.com',
  nav: { ledMatrix: 'Matrice LED', neon: 'Néon', graffiti: 'Graffiti', lightstick: 'Bâton Lumineux' },
  fullscreen: { label: 'Plein écran', exit: 'Quitter le plein écran (Esc)', concert: 'Plein écran Concert' },
  skip: { presets: 'Passer aux Préréglages', studio: 'Passer au Studio' },
  rail: { stage: 'Scène', presets: 'Préréglages', studio: 'Studio', export: 'Export & QR', shortcuts: 'Raccourcis' },
  pinned: { back: '↑ Retour' },
  btn: {
    fullscreen: 'Plein écran', concertFullscreen: 'Plein écran Concert', copyLink: 'Copier le lien',
    copied: 'Copié !', resetDefaults: 'Réinitialiser', saveCurrent: 'Enregistrer l\'actuel',
    play: 'Lecture', pause: 'Pause', beatSyncOff: 'Synchronisation Battement : Arrêté',
    beatSyncOn: 'Synchronisation Battement : Activé', micSyncOff: 'Synchronisation Micro : Arrêtée',
    micSyncOn: 'Synchronisation Micro : Activée', powerOn: 'Lumière : Allumée', powerOff: 'Lumière : Éteinte',
    shufflePalette: 'Mélanger la Palette', dayNight: 'Nuit',
  },
  copy: {
    play: 'Lecture', pause: 'Pause', beatSyncOn: 'Synchronisation Battement : Activé',
    beatSyncOff: 'Synchronisation Battement : Arrêté', copied: 'Copié !', copyLink: 'Copier le lien',
    recording: 'Enregistrement (4s)…', recordWebm: 'Enregistrer 4s WebM',
    micPermission: 'L\'autorisation du microphone est requise pour la Synchronisation Battement Audio.',
    webmUnsupported: 'L\'enregistrement WebM n\'est pas pris en charge par ce navigateur.',
    savedUntitled: 'Sans titre', deleteTitle: 'Supprimer la bannière enregistrée',
  },
  label: { screenAwake: 'Éveil Écran', liveStage: 'Scène Live', liveSign: 'Panneau Live', livePiece: 'Pièce Live' },
  alert: {
    micPermission: 'L\'autorisation du microphone est requise pour la Synchronisation Battement Audio.',
    webmUnsupported: 'L\'enregistrement WebM n\'est pas pris en charge par ce navigateur.',
  },
  saved: { untitled: 'Sans titre', delete: 'Supprimer' },
};

export type CommonDict = typeof common;
