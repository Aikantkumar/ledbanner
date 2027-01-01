export const common = {
  brand: 'ledbanner.com',
  nav: { ledMatrix: 'LED 매트릭스', neon: '네온 사인', graffiti: '그래피티', lightstick: '라이트 스틱' },
  fullscreen: { label: '전체 화면', exit: '전체 화면 종료 (Esc)', concert: '콘서트 전체 화면' },
  skip: { presets: '프리셋으로 건너뛰기', studio: '스튜디오로 건너뛰기' },
  rail: { stage: '무대', presets: '프리셋', studio: '스튜디오', export: '내보내기 & QR', shortcuts: '단축키' },
  pinned: { back: '↑ 뒤로' },
  btn: {
    fullscreen: '전체 화면', concertFullscreen: '콘서트 전체 화면', copyLink: '링크 복사',
    copied: '복사됨!', resetDefaults: '기본값 재설정', saveCurrent: '현재 저장',
    play: '재생', pause: '일시정지', beatSyncOff: '비트 동기화: 꺼짐',
    beatSyncOn: '비트 동기화: 켬', micSyncOff: '마이크 동기화: 꺼짐',
    micSyncOn: '마이크 동기화: 켬', powerOn: '조명: 켬', powerOff: '조명: 끔',
    shufflePalette: '팔레트 섞기', dayNight: '야간',
  },
  copy: {
    play: '재생', pause: '일시정지', beatSyncOn: '비트 동기화: 켬',
    beatSyncOff: '비트 동기화: 꺼짐', copied: '복사됨!', copyLink: '링크 복사',
    recording: '녹화 중 (4s)…', recordWebm: '4s WebM 녹화',
    micPermission: '오디오-반응 비트 동기화에는 마이크 권한이 필요합니다.',
    webmUnsupported: '이 브라우저에서는 WebM 녹화가 지원되지 않습니다.',
    savedUntitled: '제목 없음', deleteTitle: '저장된 배너 삭제',
  },
  label: { screenAwake: '화면 켜짐', liveStage: '라이브 무대', liveSign: '라이브 사인', livePiece: '라이브 피스' },
  alert: {
    micPermission: '오디오-반응 비트 동기화에는 마이크 권한이 필요합니다.',
    webmUnsupported: '이 브라우저에서는 WebM 녹화가 지원되지 않습니다.',
  },
  saved: { untitled: '제목 없음', delete: '삭제' },
};

export type CommonDict = typeof common;
