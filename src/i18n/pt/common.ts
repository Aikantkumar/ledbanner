export const common = {
  brand: 'ledbanner.com',
  nav: { ledMatrix: 'Matriz LED', neon: 'Placa de Neon', graffiti: 'Graffiti', lightstick: 'Luminoso de Show' },
  fullscreen: { label: 'Tela Cheia', exit: 'Sair da Tela Cheia (Esc)', concert: 'Tela Cheia de Show' },
  skip: { presets: 'Pular para Predefinições', studio: 'Pular para Estúdio' },
  rail: { stage: 'Palco', presets: 'Predefinições', studio: 'Estúdio', export: 'Exportar & QR', shortcuts: 'Atalhos' },
  pinned: { back: '↑ Voltar' },
  btn: {
    fullscreen: 'Tela Cheia', concertFullscreen: 'Tela Cheia de Show', copyLink: 'Copiar Link',
    copied: 'Copiado !', resetDefaults: 'Redefinir Padrões', saveCurrent: 'Salvar Atual',
    play: 'Reproduzir', pause: 'Pausar', beatSyncOff: 'Sincronia de Batida : Desligado',
    beatSyncOn: 'Sincronia de Batida : Ligado', micSyncOff: 'Sincronia de Microfone : Desligado',
    micSyncOn: 'Sincronia de Microfone : Ligado', powerOn: 'Luz : Ligada', powerOff: 'Luz : Desligada',
    shufflePalette: 'Embaralhar Paleta', dayNight: 'Noite',
  },
  copy: {
    play: 'Reproduzir', pause: 'Pausar', beatSyncOn: 'Sincronia de Batida : Ligado',
    beatSyncOff: 'Sincronia de Batida : Desligado', copied: 'Copiado !', copyLink: 'Copiar Link',
    recording: 'Gravando (4s)…', recordWebm: 'Gravar 4s WebM',
    micPermission: 'A permissão do microfone é necessária para Sincronia de Batida com Áudio.',
    webmUnsupported: 'A gravação WebM não é suportada neste navegador.',
    savedUntitled: 'Sem Título', deleteTitle: 'Excluir banner salvo',
  },
  label: { screenAwake: 'Tela Ativa', liveStage: 'Palco ao Vivo', liveSign: 'Placa ao Vivo', livePiece: 'Peça ao Vivo' },
  alert: {
    micPermission: 'A permissão do microfone é necessária para Sincronia de Batida com Áudio.',
    webmUnsupported: 'A gravação WebM não é suportada neste navegador.',
  },
  saved: { untitled: 'Sem Título', delete: 'Excluir' },
};

export type CommonDict = typeof common;
