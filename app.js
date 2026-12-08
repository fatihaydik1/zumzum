/* ==========================================================================
   Fanus — Interactive Merge Animation Studio
   - Bilingual UI (TR / EN)
   - Procedural Bubble-Pop Default Audio + Custom Audio Sample Trimmer
   - Transparent PNG/WebP Contour Physics + Safe AI/Smart BG Removal
   - Smooth Canvas-Only HD 9:16 MP4 Video Recorder (Mounted Canvas + Audio Carrier)
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. BILINGUAL TRANSLATIONS (TR & EN)
  // --------------------------------------------------------------------------
  const I18N = {
    tr: {
      pageTitle: 'Goethe zumzum',
      appTitle: 'Goethe zumzum',
      appSubtitle: 'Fizik ve nesne birleşme animasyonu',
      physicsTitle: 'Fizik Ayarları',
      physicsDesc: 'Düşüş hızı ve çarpışma sekme oranı.',
      fallSpeedLabel: 'Düşüş Hızı',
      fallSlow: '0.4x',
      fallDefault: '1.0x',
      fallFast: '2.5x',
      fallTagSlow: 'Yavaş',
      fallTagNormal: 'Normal',
      fallTagFast: 'Hızlı',
      bounceRateLabel: 'Sekme Oranı',
      bounceLow: '0.20',
      bounceNatural: '0.80',
      bounceHigh: '1.50',
      bounceTagSoft: 'Yumuşak',
      bounceTagNatural: 'Doğal',
      bounceTagEnergetic: 'Enerjik',
      bounceTagHyper: 'Yüksek',
      hierarchyTitle: 'Nesneler (Küçükten Büyüğe)',
      hierarchyDesc: 'Aynı seviyedeki iki nesne değince bir üst seviyeye birleşir.',
      objectCountLabel: 'Adet',
      bulkUploadBtn: 'Toplu Seç',
      objectRankPrefix: 'Nesne',
      roleDrop: 'Düşen',
      roleFinal: 'Final',
      roleCutout: 'PNG Obje',
      radiusHint: 'Boyut',
      pngShapeHint: 'PNG şekil sınırı aktif',
      uploadPhotoBtn: 'Fotoğraf',
      convertToObjBtn: 'Objeye Dönüştür',
      convertingBtn: 'Arka plan siliniyor...',
      convertingAiPct: 'Siliniyor',
      corsBlockedHint: 'Site görseli kilitliyor — indirip lokalden yükleyin',
      useBallModeBtn: 'Top Yap',
      useCutoutModeBtn: 'PNG Obje Yap',
      photoUrlPlaceholder: 'veya fotoğraf linki (https://...)',
      photoLoadError: 'Link yüklenemedi',
      localFilePrefix: 'Dosya: ',
      soundTitle: 'Birleşme Sesi',
      soundDesc: 'Mikrofonla kaydet, dosya yükle veya link ekle; seviye büyüdükçe ton kalınlaşır.',
      defaultSoundBadge: 'Baloncuk (Varsayılan)',
      localSoundBadge: 'Ses: ',
      urlSoundBadge: 'Özel Ses Linki',
      testSoundBtn: 'Dinle',
      recordMicBtn: 'Ses Kaydet',
      stopMicBtn: 'Durdur',
      micRecordingName: 'Mikrofon Kaydı',
      micErrorNoSupport: 'Bu tarayıcıda mikrofon kaydı desteklenmiyor.',
      micErrorDenied: 'Mikrofon izni verilmedi veya HTTPS bağlantı gerekiyor.',
      uploadAudioBtn: 'Dosya Yükle',
      soundUrlPlaceholder: 'veya ses linki (https://...mp3)',
      trimmerTitle: 'Ses Kesici',
      trimStartLabel: 'Başlangıç',
      trimEndLabel: 'Bitiş',
      trimmerHint: 'Dalga formu üzerinde sürükleyerek kesebilirsiniz',
      trimPreviewBtn: 'Kısmı Dinle',
      trimResetBtn: 'Tümü',
      nextBtn: 'İlerle',
      instTitle: 'Kısaca Nasıl Çalışır',
      instStep1: 'Düşüş hızı, sekme oranı ve fanus şeklini seçin.',
      instStep2: 'Nesneleri küçükten büyüğe ayarlayın. Şeffaf PNG\'ler kendi şekliyle düşer; normal fotoğrafları Objeye Dönüştür ile ayırabilirsiniz.',
      instStep3: 'Mikrofonla kendi sesinizi kaydedip veya MP3 ekleyip dalga formundan kısa bir sample kesin.',
      instStep4: 'İlerle ile fanus ekranına geçin; isterseniz Video Olarak Kaydet (MP4) açıp animasyonu kaydedin.',
      instTip: 'Fotoğraf eklenmeyen seviyelerde numaralı küreler otomatik kullanılır.',
      backToMenuShort: 'Menü',
      startBtn: 'Başlat',
      startAndRecordBtn: 'Başlat & Kaydet',
      saveAsVideoToggle: 'Video Olarak Kaydet (MP4)',
      emptyJarHint: 'Fanus hazır — başlatmak için basın',
      emptyJarRecordHint: 'Sadece animasyon penceresi kaydedilecek',
      downloadVideoBtn: 'Videoyu İndir',
      replayBtn: 'Tekrarla',
      mainMenuBtn: 'Ana Menüye Dön',
      vesselTitle: 'Fanus Tipi',
      vesselDesc: 'Nesnelerin içinde sekip birleşeceği kap şekli.',
      vesselClassic: 'Klasik',
      vesselClassicDesc: 'Yuvarlak küre',
      vesselFlask: 'Simya Şişesi',
      vesselFlaskDesc: 'Düz taban',
      vesselHourglass: 'Kum Saati',
      vesselHourglassDesc: 'Çift hazne',
      vesselHexagon: 'Altıgen',
      vesselHexagonDesc: 'Açılı yüzey',
      vesselHeart: 'Kalp',
      vesselHeartDesc: 'Kalp kap',
      keepRatioLabel: 'Oranı Koru',
      keepRatioHint: 'Birini değiştirince hepsi orantılı ölçeklenir',
      resetSizesBtn: 'Sıfırla',
      sizeSliderLabel: 'Boyut',
      installAppBtn: 'Yükle',
      shareVideoBtn: 'Videoyu Kaydet / Paylaş'
    },
    en: {
      pageTitle: 'Goethe zumzum',
      appTitle: 'Goethe zumzum',
      appSubtitle: 'Physics and object merge animation',
      physicsTitle: 'Physics',
      physicsDesc: 'Fall speed and collision bounce rate.',
      fallSpeedLabel: 'Fall Speed',
      fallSlow: '0.4x',
      fallDefault: '1.0x',
      fallFast: '2.5x',
      fallTagSlow: 'Slow',
      fallTagNormal: 'Normal',
      fallTagFast: 'Fast',
      bounceRateLabel: 'Bounce Rate',
      bounceLow: '0.20',
      bounceNatural: '0.80',
      bounceHigh: '1.50',
      bounceTagSoft: 'Soft',
      bounceTagNatural: 'Natural',
      bounceTagEnergetic: 'Bouncy',
      bounceTagHyper: 'High',
      hierarchyTitle: 'Objects (Smallest to Largest)',
      hierarchyDesc: 'Two matching objects merge into the next size up on contact.',
      objectCountLabel: 'Count',
      bulkUploadBtn: 'Bulk Select',
      objectRankPrefix: 'Object',
      roleDrop: 'Drops',
      roleFinal: 'Final',
      roleCutout: 'PNG Shape',
      radiusHint: 'Size',
      pngShapeHint: 'PNG contour active',
      uploadPhotoBtn: 'Photo',
      convertToObjBtn: 'Convert to Object',
      convertingBtn: 'Removing background...',
      convertingAiPct: 'Removing',
      corsBlockedHint: 'Host blocks pixel reading — save & upload locally',
      useBallModeBtn: 'Make Ball',
      useCutoutModeBtn: 'Use PNG Shape',
      photoUrlPlaceholder: 'or image URL (https://...)',
      photoLoadError: 'Could not load URL',
      localFilePrefix: 'File: ',
      soundTitle: 'Merge Sound',
      soundDesc: 'Record with mic, upload a file, or paste a link; pitch deepens with each tier.',
      defaultSoundBadge: 'Bubble Pop (Default)',
      localSoundBadge: 'Audio: ',
      urlSoundBadge: 'Custom Audio Link',
      testSoundBtn: 'Preview',
      recordMicBtn: 'Record Sound',
      stopMicBtn: 'Stop',
      micRecordingName: 'Mic Recording',
      micErrorNoSupport: 'Microphone recording is not supported in this browser.',
      micErrorDenied: 'Microphone permission denied or HTTPS required.',
      uploadAudioBtn: 'Upload File',
      soundUrlPlaceholder: 'or audio URL (https://...mp3)',
      trimmerTitle: 'Sample Trimmer',
      trimStartLabel: 'Start',
      trimEndLabel: 'End',
      trimmerHint: 'Drag directly on the waveform to trim',
      trimPreviewBtn: 'Preview Slice',
      trimResetBtn: 'Full',
      nextBtn: 'Next',
      instTitle: 'How It Works',
      instStep1: 'Pick fall speed, bounce rate, and your glass container shape.',
      instStep2: 'Arrange objects smallest to largest. Transparent PNGs keep their contour; use Convert to Object on regular photos.',
      instStep3: 'Record a quick sound with your mic or load an MP3, then trim the exact sample on the waveform.',
      instStep4: 'Click Next to open the jar screen; optionally toggle Save as Video (MP4) before starting.',
      instTip: 'Tiers left empty automatically render as numbered spheres.',
      backToMenuShort: 'Menu',
      startBtn: 'Start',
      startAndRecordBtn: 'Start & Record',
      saveAsVideoToggle: 'Save as Video (MP4)',
      emptyJarHint: 'Jar ready — press Start to begin',
      emptyJarRecordHint: 'Only the animation window will be recorded',
      downloadVideoBtn: 'Download Video',
      replayBtn: 'Replay',
      mainMenuBtn: 'Main Menu',
      vesselTitle: 'Container Shape',
      vesselDesc: 'Glass vessel shape where objects bounce and merge.',
      vesselClassic: 'Classic',
      vesselClassicDesc: 'Round globe',
      vesselFlask: 'Flask',
      vesselFlaskDesc: 'Flat bottom',
      vesselHourglass: 'Hourglass',
      vesselHourglassDesc: 'Dual chamber',
      vesselHexagon: 'Hexagon',
      vesselHexagonDesc: 'Faceted walls',
      vesselHeart: 'Heart',
      vesselHeartDesc: 'Heart vessel',
      keepRatioLabel: 'Keep Ratio',
      keepRatioHint: 'Scaling one slider resizes all proportionally',
      resetSizesBtn: 'Reset',
      sizeSliderLabel: 'Size',
      installAppBtn: 'Install',
      shareVideoBtn: 'Save / Share Video'
    }
  };

  // --------------------------------------------------------------------------
  // 2. CONSTANTS & PROCEDURAL BUBBLE WAV GENERATOR
  // --------------------------------------------------------------------------
  const MIN_OBJECTS = 3;
  const MAX_OBJECTS = 10;

  function generateBubblePopWavDataUri() {
    const sampleRate = 44100;
    const duration = 0.19;
    const numSamples = Math.floor(sampleRate * duration);
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);

    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, numSamples * 2, true);

    let phase1 = 0;
    let phase2 = 0;
    for (let i = 0; i < numSamples; i++) {
      const tSec = i / sampleRate;
      const norm = tSec / duration;
      const freq = 245 + 510 * Math.pow(Math.min(1, tSec / 0.11), 1.75);
      phase1 += (2 * Math.PI * freq) / sampleRate;
      phase2 += (2 * Math.PI * freq * 2.04) / sampleRate;

      const attack = Math.min(1, tSec / 0.012);
      const decay = Math.exp(-norm * 4.2);
      const popPeak = Math.exp(-Math.pow((tSec - 0.068) / 0.024, 2)) * 0.55;
      const sample =
        (Math.sin(phase1) * (0.62 * decay + popPeak) + Math.sin(phase2) * (0.16 * popPeak)) * attack;

      const clamped = Math.max(-0.98, Math.min(0.98, sample));
      view.setInt16(44 + i * 2, Math.round(clamped * 32767), true);
    }

    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return 'data:audio/wav;base64,' + btoa(binary);
  }

  const DEFAULT_BUBBLE_WAV_URI = generateBubblePopWavDataUri();

  const LEVEL_COLORS = [
    '#ff5c6c',
    '#ff9238',
    '#ffc933',
    '#52d165',
    '#1ec79b',
    '#38bdf8',
    '#3b82f6',
    '#f43f5e',
    '#f59e0b',
    '#ec4899'
  ];

  // Enlarged object hierarchy radii (1st object +25% larger, scaling proportionally up to 78px)
  const RADII_BY_COUNT = {
    3: [24, 46, 78],
    4: [22, 35, 54, 78],
    5: [21, 31, 43, 59, 78],
    6: [20, 28, 37, 49, 63, 78],
    7: [20, 26, 33, 42, 52, 64, 78],
    8: [18, 23, 29, 36, 44, 54, 65, 78],
    9: [17, 21, 26, 32, 39, 47, 56, 66, 78],
    10: [16, 20, 24, 29, 35, 42, 50, 58, 67, 78]
  };

  const W = 400;
  const H = 720;
  const CX = 200;
  const CY = 440;
  const R = 185;
  const PIPE_TOP = 30;
  const PIPE_BOT = CY - R + 20;

  // HD 9:16 recording dimensions (multiples of 16)
  const REC_W = 720;
  const REC_H = 1296;

  // --------------------------------------------------------------------------
  // 3. APPLICATION STATE
  // --------------------------------------------------------------------------
  const state = {
    lang: 'tr',
    fallSpeed: 1.0,
    bounceRate: 1.20,
    vesselType: 'classic', // 'classic' | 'flask' | 'hourglass' | 'hexagon' | 'heart'
    objectCount: 7,
    keepRatio: true,
    radii: RADII_BY_COUNT[7].slice(),
    slots: Array.from({ length: MAX_OBJECTS }, (_, index) => ({
      index,
      version: 0,           // Monotonic counter to prevent stale async overwrites!
      sourceType: 'none',   // 'none' | 'file' | 'url'
      src: '',
      fileName: '',
      urlText: '',
      objectUrl: '',
      img: null,
      analysisCanvas: null,
      status: 'empty',      // 'empty' | 'loading' | 'ready' | 'error'
      isCutout: false,
      nativeTransparent: false,
      cutout: null,         // { canvas, unitHull, drawRect, previewUrl }
      converting: false,
      convertProgress: '',
      corsWarning: false
    })),
    sound: {
      sourceType: 'default', // 'default' | 'file' | 'url'
      src: DEFAULT_BUBBLE_WAV_URI,
      fileName: '',
      urlText: '',
      objectUrl: '',
      decodedBuffer: null,
      duration: 0,
      trimStart: 0,
      trimEnd: 0,
      peaks: [],
      previewPlayhead: null // { startedAt, dur }
    },
    recordOnStart: false,
    lastRecordedVideo: null,
    testPitchIdx: 0,
    screen: 'menu',
    stagePhase: 'waiting'
  };

  // --------------------------------------------------------------------------
  // 4. DOM REFERENCES
  // --------------------------------------------------------------------------
  const dom = {
    setupScreen: document.getElementById('setup-screen'),
    stageScreen: document.getElementById('stage-screen'),
    langTrBtn: document.getElementById('lang-tr-btn'),
    langEnBtn: document.getElementById('lang-en-btn'),
    fallSpeedSlider: document.getElementById('fall-speed-slider'),
    fallSpeedReadout: document.getElementById('fall-speed-readout'),
    bounceRateSlider: document.getElementById('bounce-rate-slider'),
    bounceRateReadout: document.getElementById('bounce-rate-readout'),
    vesselGrid: document.getElementById('vessel-grid'),
    objectCountDec: document.getElementById('object-count-dec'),
    objectCountInc: document.getElementById('object-count-inc'),
    objectCountValue: document.getElementById('object-count-value'),
    keepRatioCheckbox: document.getElementById('keep-ratio-checkbox'),
    resetSizesBtn: document.getElementById('reset-sizes-btn'),
    bulkPhotoInput: document.getElementById('bulk-photo-input'),
    evolutionStrip: document.getElementById('evolution-strip'),
    objectsList: document.getElementById('objects-list'),
    activeSoundBadge: document.getElementById('active-sound-badge'),
    testSoundBtn: document.getElementById('test-sound-btn'),
    recordSoundBtn: document.getElementById('record-sound-btn'),
    recordSoundLabel: document.getElementById('record-sound-label'),
    micErrorMsg: document.getElementById('mic-error-msg'),
    soundFileInput: document.getElementById('sound-file-input'),
    soundUrlInput: document.getElementById('sound-url-input'),
    clearSoundBtn: document.getElementById('clear-sound-btn'),
    audioTrimmer: document.getElementById('audio-trimmer'),
    trimmerTimePill: document.getElementById('trimmer-time-pill'),
    waveformStage: document.getElementById('waveform-stage'),
    waveformCanvas: document.getElementById('waveform-canvas'),
    trimStartSlider: document.getElementById('trim-start-slider'),
    trimEndSlider: document.getElementById('trim-end-slider'),
    trimStartVal: document.getElementById('trim-start-val'),
    trimEndVal: document.getElementById('trim-end-val'),
    trimPreviewBtn: document.getElementById('trim-preview-btn'),
    trimResetBtn: document.getElementById('trim-reset-btn'),
    nextToStageBtn: document.getElementById('next-to-stage-btn'),
    cornerBackBtn: document.getElementById('corner-back-btn'),
    recLiveBadge: document.getElementById('rec-live-badge'),
    recLiveText: document.getElementById('rec-live-text'),
    stageFrame: document.getElementById('stage-frame'),
    canvas: document.getElementById('fanus-canvas'),
    prestartOverlay: document.getElementById('prestart-overlay'),
    startAnimBtn: document.getElementById('start-anim-btn'),
    startBtnLabel: document.getElementById('start-btn-label'),
    recordToggleBtn: document.getElementById('record-toggle-btn'),
    recordCheckBox: document.getElementById('record-check-box'),
    emptyJarHint: document.getElementById('empty-jar-hint'),
    completeDock: document.getElementById('complete-dock'),
    downloadVideoBtn: document.getElementById('download-video-btn'),
    downloadVideoLabel: document.getElementById('download-video-label'),
    replayAnimBtn: document.getElementById('replay-anim-btn'),
    backToMenuBtn: document.getElementById('back-to-menu-btn')
  };

  const ctx = dom.canvas.getContext('2d');
  const waveCtx = dom.waveformCanvas.getContext('2d');
  const { Engine, Bodies, Body, Composite, Events, Vertices } = Matter;

  // --------------------------------------------------------------------------
  // 5. AUDIO ENGINE (Bubble Pop + Custom Sample Trimmer + Recording Carrier)
  // --------------------------------------------------------------------------
  let audioCtx = null;
  let masterGain = null;
  let recordAudioDest = null;
  let silentCarrierOsc = null;
  let silentCarrierGain = null;
  let defaultBubbleBuffer = null;
  let audioUnlocked = false;

  const activeVoices = [];
  let finalChordTimers = [];
  let finalLoopVoice = null;

  function initAudioGraph() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.9;
      masterGain.connect(audioCtx.destination);
      if (audioCtx.createMediaStreamDestination) {
        recordAudioDest = audioCtx.createMediaStreamDestination();
        masterGain.connect(recordAudioDest);
      }
      decodeAudioDataFromUrl(DEFAULT_BUBBLE_WAV_URI).then((buf) => {
        defaultBubbleBuffer = buf;
      });
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  // Imperceptible silent keep-alive carrier prevents Chromium MP4 MediaRecorder from stalling on silence!
  function startSilentAudioCarrier() {
    initAudioGraph();
    if (!audioCtx || !recordAudioDest || silentCarrierOsc) return;
    try {
      silentCarrierOsc = audioCtx.createOscillator();
      silentCarrierOsc.frequency.value = 24;
      silentCarrierGain = audioCtx.createGain();
      silentCarrierGain.gain.value = 0.00001; // -100 dB, completely inaudible
      silentCarrierOsc.connect(silentCarrierGain);
      silentCarrierGain.connect(recordAudioDest);
      silentCarrierOsc.start();
    } catch (_) {}
  }

  function stopSilentAudioCarrier() {
    if (silentCarrierOsc) {
      try {
        silentCarrierOsc.stop();
        silentCarrierOsc.disconnect();
      } catch (_) {}
      silentCarrierOsc = null;
    }
    if (silentCarrierGain) {
      try {
        silentCarrierGain.disconnect();
      } catch (_) {}
      silentCarrierGain = null;
    }
  }

  async function decodeAudioDataFromUrl(url) {
    try {
      initAudioGraph();
      if (!audioCtx) return null;
      let resp = null;
      try {
        resp = await fetch(url);
        if (!resp.ok) resp = null;
      } catch (_) {
        resp = null;
      }
      if (!resp && /^https?:\/\//i.test(url)) {
        try {
          resp = await fetch(`/api/proxy-media?url=${encodeURIComponent(url)}`);
          if (!resp.ok) resp = null;
        } catch (_) {
          resp = null;
        }
      }
      if (!resp) return null;
      const arr = await resp.arrayBuffer();
      return await audioCtx.decodeAudioData(arr);
    } catch (_) {
      return null;
    }
  }

  function ensureAudioUnlocked() {
    initAudioGraph();
    if (!audioUnlocked) {
      audioUnlocked = true;
      try {
        const probe = new Audio(DEFAULT_BUBBLE_WAV_URI);
        probe.muted = true;
        probe.play().then(() => probe.pause()).catch(() => {});
      } catch (_) {}
    }
  }

  function getSemitoneForMerge(level, totalCount) {
    if (totalCount === 7) {
      const exact = [6, 3, 0, -3, -6, -14];
      return exact[Math.min(level, exact.length - 1)];
    }
    if (level >= totalCount - 2) return -14;
    if (totalCount <= 3) return 4;
    const steps = totalCount - 3;
    return 6 - (12 * level) / steps;
  }

  function stopVoice(v) {
    if (!v) return;
    try {
      if (v.stopTimer) clearTimeout(v.stopTimer);
      if (v.kind === 'buffer') {
        v.node.onended = null;
        v.node.stop();
      } else if (v.kind === 'element') {
        v.el.onended = null;
        v.el.onerror = null;
        v.el.pause();
        v.el.currentTime = 0;
      }
    } catch (_) {}
  }

  function stopAllSounds() {
    finalChordTimers.forEach((id) => clearTimeout(id));
    finalChordTimers = [];
    while (activeVoices.length > 0) {
      stopVoice(activeVoices.shift());
    }
    if (finalLoopVoice) {
      stopVoice(finalLoopVoice);
      finalLoopVoice = null;
    }
  }

  function playSingleVoice(semitone, loop = false) {
    initAudioGraph();
    const rate = Math.max(0.28, Math.min(3.8, Math.pow(2, semitone / 12)));

    const isCustom = state.sound.sourceType !== 'default';
    const buf = isCustom ? state.sound.decodedBuffer : defaultBubbleBuffer;

    if (audioCtx && masterGain && buf) {
      const srcNode = audioCtx.createBufferSource();
      srcNode.buffer = buf;
      srcNode.playbackRate.value = rate;
      srcNode.connect(masterGain);

      const sliceStart = isCustom ? Math.max(0, Math.min(state.sound.trimStart, buf.duration - 0.03)) : 0;
      const sliceEnd =
        isCustom && state.sound.trimEnd > sliceStart + 0.02
          ? Math.min(buf.duration, state.sound.trimEnd)
          : buf.duration;
      const sliceDur = Math.max(0.04, sliceEnd - sliceStart);

      if (loop) {
        srcNode.loop = true;
        srcNode.loopStart = sliceStart;
        srcNode.loopEnd = sliceEnd;
        const voice = { kind: 'buffer', node: srcNode };
        finalLoopVoice = voice;
        srcNode.start(0, sliceStart);
      } else {
        const voice = { kind: 'buffer', node: srcNode };
        activeVoices.push(voice);
        srcNode.onended = () => {
          const idx = activeVoices.indexOf(voice);
          if (idx >= 0) activeVoices.splice(idx, 1);
        };
        srcNode.start(0, sliceStart, sliceDur);
      }
      return;
    }

    // HTMLAudioElement fallback (if external audio link couldn't be decoded into AudioBuffer)
    const src = state.sound.src || DEFAULT_BUBBLE_WAV_URI;
    const el = new Audio(src);
    el.preservesPitch = false;
    el.mozPreservesPitch = false;
    el.webkitPreservesPitch = false;
    el.playbackRate = rate;
    el.loop = !!loop;
    const voice = { kind: 'element', el, stopTimer: null };

    if (loop) {
      finalLoopVoice = voice;
    } else {
      activeVoices.push(voice);
      el.onended = () => {
        const idx = activeVoices.indexOf(voice);
        if (idx >= 0) activeVoices.splice(idx, 1);
      };
    }

    if (isCustom && state.sound.trimStart > 0) {
      el.currentTime = state.sound.trimStart;
    }
    el.play()
      .then(() => {
        if (!loop && isCustom && state.sound.trimEnd > state.sound.trimStart + 0.02) {
          const ms = ((state.sound.trimEnd - state.sound.trimStart) / rate) * 1000;
          voice.stopTimer = setTimeout(() => stopVoice(voice), ms);
        }
      })
      .catch(() => {
        const idx = activeVoices.indexOf(voice);
        if (idx >= 0) activeVoices.splice(idx, 1);
      });
  }

  function playMergeSound(semitone, isFinal = false) {
    const maxConcurrent = isFinal ? 0 : 1;
    while (activeVoices.length > maxConcurrent) {
      stopVoice(activeVoices.shift());
    }
    if (isFinal && finalLoopVoice) {
      stopVoice(finalLoopVoice);
      finalLoopVoice = null;
    }

    if (isFinal && state.sound.sourceType === 'default') {
      playSingleVoice(-4, false);
      finalChordTimers.push(setTimeout(() => playSingleVoice(-8, false), 115));
      finalChordTimers.push(setTimeout(() => playSingleVoice(-13, false), 245));
      return;
    }

    const sliceDur =
      state.sound.sourceType !== 'default' && state.sound.decodedBuffer
        ? Math.max(0.05, state.sound.trimEnd - state.sound.trimStart)
        : 1.0;

    const customLongLoop = isFinal && state.sound.sourceType !== 'default' && sliceDur > 0.7;
    playSingleVoice(semitone, customLongLoop);
  }

  // --------------------------------------------------------------------------
  // 5B. AUDIO SAMPLE TRIMMER (WAVEFORM RENDERER & INTERACTION)
  // --------------------------------------------------------------------------
  function extractWaveformPeaks(audioBuffer, numBars = 140) {
    const ch = audioBuffer.getChannelData(0);
    const blockSize = Math.max(1, Math.floor(ch.length / numBars));
    const peaks = new Float32Array(numBars);
    let maxPeak = 0.001;
    for (let i = 0; i < numBars; i++) {
      let maxVal = 0;
      const start = i * blockSize;
      const end = Math.min(ch.length, start + blockSize);
      const step = Math.max(1, Math.floor((end - start) / 48));
      for (let j = start; j < end; j += step) {
        const v = Math.abs(ch[j]);
        if (v > maxVal) maxVal = v;
      }
      peaks[i] = maxVal;
      if (maxVal > maxPeak) maxPeak = maxVal;
    }
    for (let i = 0; i < numBars; i++) {
      peaks[i] = Math.max(0.06, peaks[i] / maxPeak);
    }
    return peaks;
  }

  function formatSec(sec) {
    return `${Math.max(0, sec).toFixed(2)}s`;
  }

  function updateTrimmerControlsUI() {
    const snd = state.sound;
    if (snd.sourceType === 'default' || !snd.decodedBuffer) {
      dom.audioTrimmer.classList.add('hidden');
      return;
    }

    dom.audioTrimmer.classList.remove('hidden');
    const dur = snd.duration || 1;
    dom.trimStartSlider.max = dur.toFixed(2);
    dom.trimEndSlider.max = dur.toFixed(2);
    dom.trimStartSlider.value = snd.trimStart.toFixed(2);
    dom.trimEndSlider.value = snd.trimEnd.toFixed(2);

    const sliceDur = Math.max(0.05, snd.trimEnd - snd.trimStart);
    dom.trimStartVal.textContent = formatSec(snd.trimStart);
    dom.trimEndVal.textContent = formatSec(snd.trimEnd);
    dom.trimmerTimePill.textContent = `${formatSec(snd.trimStart)} – ${formatSec(snd.trimEnd)} · ${formatSec(sliceDur)}`;

    drawWaveformTrimmer();
  }

  function drawWaveformTrimmer() {
    const snd = state.sound;
    if (snd.sourceType === 'default' || !snd.decodedBuffer) return;

    const rect = dom.waveformStage.getBoundingClientRect();
    const cw = Math.max(240, Math.round(rect.width || 420));
    const ch = Math.max(60, Math.round(rect.height || 76));
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    if (dom.waveformCanvas.width !== cw * ratio || dom.waveformCanvas.height !== ch * ratio) {
      dom.waveformCanvas.width = cw * ratio;
      dom.waveformCanvas.height = ch * ratio;
    }

    waveCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
    waveCtx.fillStyle = '#0f1829';
    waveCtx.fillRect(0, 0, cw, ch);

    const dur = Math.max(0.05, snd.duration);
    const startX = (snd.trimStart / dur) * cw;
    const endX = (snd.trimEnd / dur) * cw;

    // Highlight active sample slice background
    waveCtx.fillStyle = 'rgba(30, 199, 155, 0.16)';
    waveCtx.fillRect(startX, 0, Math.max(2, endX - startX), ch);

    // Draw mirrored waveform bars
    const peaks = snd.peaks;
    const n = peaks.length;
    if (n > 0) {
      const barStep = cw / n;
      const barW = Math.max(1.5, barStep * 0.68);
      for (let i = 0; i < n; i++) {
        const bx = i * barStep + (barStep - barW) * 0.5;
        const barH = peaks[i] * (ch * 0.78);
        const inSlice = bx + barW >= startX && bx <= endX;
        waveCtx.fillStyle = inSlice ? '#38e8b5' : 'rgba(148, 175, 210, 0.34)';
        waveCtx.fillRect(bx, (ch - barH) / 2, barW, barH);
      }
    }

    // Dim excluded left/right regions
    waveCtx.fillStyle = 'rgba(8, 12, 22, 0.52)';
    waveCtx.fillRect(0, 0, startX, ch);
    waveCtx.fillRect(endX, 0, cw - endX, ch);

    // Start & End handles
    const drawHandle = (x, color) => {
      waveCtx.fillStyle = color;
      waveCtx.fillRect(x - 1.5, 0, 3, ch);
      waveCtx.beginPath();
      waveCtx.roundRect(x - 6, ch / 2 - 12, 12, 24, 4);
      waveCtx.fill();
      waveCtx.fillStyle = '#ffffff';
      waveCtx.fillRect(x - 1, ch / 2 - 5, 2, 10);
    };
    drawHandle(startX, '#ff6b4a');
    drawHandle(endX, '#1ec79b');

    // Animated preview playhead
    if (snd.previewPlayhead) {
      const elapsed = (performance.now() - snd.previewPlayhead.startedAt) / 1000;
      if (elapsed >= 0 && elapsed <= snd.previewPlayhead.dur) {
        const px = ((snd.trimStart + elapsed) / dur) * cw;
        waveCtx.fillStyle = '#ffffff';
        waveCtx.fillRect(px - 1, 0, 2, ch);
        requestAnimationFrame(drawWaveformTrimmer);
      } else {
        snd.previewPlayhead = null;
      }
    }
  }

  // Drag directly on waveform to move Start or End handle
  let activeWaveformDrag = null; // 'start' | 'end' | null
  function pointerXToAudioTime(clientX) {
    const rect = dom.waveformStage.getBoundingClientRect();
    const norm = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    return norm * (state.sound.duration || 1);
  }

  dom.waveformStage.addEventListener('pointerdown', (e) => {
    if (!state.sound.decodedBuffer) return;
    dom.waveformStage.setPointerCapture(e.pointerId);
    const tSec = pointerXToAudioTime(e.clientX);
    const dStart = Math.abs(tSec - state.sound.trimStart);
    const dEnd = Math.abs(tSec - state.sound.trimEnd);
    activeWaveformDrag = dStart <= dEnd ? 'start' : 'end';
    applyWaveformDrag(tSec);
  });

  dom.waveformStage.addEventListener('pointermove', (e) => {
    if (!activeWaveformDrag || !state.sound.decodedBuffer) return;
    applyWaveformDrag(pointerXToAudioTime(e.clientX));
  });

  const endWaveformDrag = () => {
    activeWaveformDrag = null;
  };
  dom.waveformStage.addEventListener('pointerup', endWaveformDrag);
  dom.waveformStage.addEventListener('pointercancel', endWaveformDrag);

  function applyWaveformDrag(tSec) {
    const minGap = 0.06;
    const dur = state.sound.duration || 1;
    if (activeWaveformDrag === 'start') {
      state.sound.trimStart = Math.max(0, Math.min(tSec, state.sound.trimEnd - minGap));
    } else if (activeWaveformDrag === 'end') {
      state.sound.trimEnd = Math.min(dur, Math.max(tSec, state.sound.trimStart + minGap));
    }
    updateTrimmerControlsUI();
  }

  // --------------------------------------------------------------------------
  // 6. PNG/WEBP TRANSPARENCY DETECTION, POLYGON CONTOUR & SAFE BG REMOVAL
  // --------------------------------------------------------------------------
  let imglyRemoveBgFn = null;

  function drawImageToMaxCanvas(img, maxDim = 512) {
    const nw = img.naturalWidth || img.width;
    const nh = img.naturalHeight || img.height;
    const k = Math.min(1, maxDim / Math.max(nw, nh));
    const cw = Math.max(4, Math.round(nw * k));
    const ch = Math.max(4, Math.round(nh * k));
    const c = document.createElement('canvas');
    c.width = cw;
    c.height = ch;
    const cctx = c.getContext('2d', { willReadFrequently: true });
    cctx.drawImage(img, 0, 0, cw, ch);
    return c;
  }

  function hasSignificantTransparency(sourceCanvas) {
    const cctx = sourceCanvas.getContext('2d', { willReadFrequently: true });
    const w = sourceCanvas.width;
    const h = sourceCanvas.height;
    const data = cctx.getImageData(0, 0, w, h).data;

    let transparentCount = 0;
    let opaqueCount = 0;
    const step = Math.max(1, Math.floor((w * h) / 6000));
    for (let i = 0; i < w * h; i += step) {
      const a = data[i * 4 + 3];
      if (a < 130) transparentCount++;
      else opaqueCount++;
    }
    const total = transparentCount + opaqueCount;
    if (total === 0 || opaqueCount < total * 0.03) return false;

    const cornerAlpha = (cx, cy) => data[(cy * w + cx) * 4 + 3];
    const cornersTransparent =
      [
        cornerAlpha(1, 1),
        cornerAlpha(w - 2, 1),
        cornerAlpha(1, h - 2),
        cornerAlpha(w - 2, h - 2)
      ].filter((a) => a < 90).length >= 3;

    return cornersTransparent || transparentCount / total >= 0.08;
  }

  function computeConvexHull(points) {
    if (points.length <= 3) return points.slice();
    const pts = points.slice().sort((a, b) => (a.x === b.x ? a.y - b.y : a.x - b.x));
    const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);

    const lower = [];
    for (const p of pts) {
      while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
      lower.push(p);
    }

    const upper = [];
    for (let i = pts.length - 1; i >= 0; i--) {
      const p = pts[i];
      while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
      upper.push(p);
    }

    upper.pop();
    lower.pop();
    return lower.concat(upper);
  }

  function simplifyConvexHull(hull, maxVerts = 18) {
    if (hull.length <= 4) return hull;
    let perim = 0;
    for (let i = 0; i < hull.length; i++) {
      const a = hull[i];
      const b = hull[(i + 1) % hull.length];
      perim += Math.hypot(b.x - a.x, b.y - a.y);
    }
    const minEdge = perim * 0.035;
    let filtered = [hull[0]];
    for (let i = 1; i < hull.length; i++) {
      const prev = filtered[filtered.length - 1];
      if (Math.hypot(hull[i].x - prev.x, hull[i].y - prev.y) >= minEdge) filtered.push(hull[i]);
    }
    if (filtered.length < 3) filtered = hull.slice();

    while (filtered.length > maxVerts) {
      let bestIdx = 0;
      let bestArea = Infinity;
      for (let i = 0; i < filtered.length; i++) {
        const prev = filtered[(i - 1 + filtered.length) % filtered.length];
        const curr = filtered[i];
        const next = filtered[(i + 1) % filtered.length];
        const triArea = Math.abs(
          (prev.x * (curr.y - next.y) + curr.x * (next.y - prev.y) + next.x * (prev.y - curr.y)) * 0.5
        );
        if (triArea < bestArea) {
          bestArea = triArea;
          bestIdx = i;
        }
      }
      filtered.splice(bestIdx, 1);
    }
    return filtered;
  }

  function extractCutoutFromCanvas(sourceCanvas) {
    const sw = sourceCanvas.width;
    const sh = sourceCanvas.height;
    const sctx = sourceCanvas.getContext('2d', { willReadFrequently: true });
    const imgData = sctx.getImageData(0, 0, sw, sh).data;

    let minX = sw;
    let minY = sh;
    let maxX = -1;
    let maxY = -1;

    for (let y = 0; y < sh; y++) {
      for (let x = 0; x < sw; x++) {
        if (imgData[(y * sw + x) * 4 + 3] >= 36) {
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (maxX < minX || maxY < minY) return null;

    const trimW = Math.max(4, maxX - minX + 1);
    const trimH = Math.max(4, maxY - minY + 1);
    const trimmedCanvas = document.createElement('canvas');
    trimmedCanvas.width = trimW;
    trimmedCanvas.height = trimH;
    const tctx = trimmedCanvas.getContext('2d', { willReadFrequently: true });
    tctx.drawImage(sourceCanvas, minX, minY, trimW, trimH, 0, 0, trimW, trimH);

    const gk = Math.min(1, 96 / Math.max(trimW, trimH));
    const gw = Math.max(6, Math.round(trimW * gk));
    const gh = Math.max(6, Math.round(trimH * gk));
    const gCanvas = document.createElement('canvas');
    gCanvas.width = gw;
    gCanvas.height = gh;
    const gctx = gCanvas.getContext('2d', { willReadFrequently: true });
    gctx.drawImage(trimmedCanvas, 0, 0, gw, gh);
    const gData = gctx.getImageData(0, 0, gw, gh).data;

    const isSolid = (x, y) => {
      if (x < 0 || y < 0 || x >= gw || y >= gh) return false;
      return gData[(y * gw + x) * 4 + 3] >= 42;
    };

    const boundaryPts = [];
    for (let y = 0; y < gh; y++) {
      for (let x = 0; x < gw; x++) {
        if (!isSolid(x, y)) continue;
        if (!isSolid(x - 1, y) || !isSolid(x + 1, y) || !isSolid(x, y - 1) || !isSolid(x, y + 1)) {
          boundaryPts.push({
            x: ((x + 0.5) / gw) * trimW,
            y: ((y + 0.5) / gh) * trimH
          });
        }
      }
    }

    let hull = simplifyConvexHull(computeConvexHull(boundaryPts), 18);
    if (hull.length < 3) {
      hull = [
        { x: 0, y: 0 },
        { x: trimW, y: 0 },
        { x: trimW, y: trimH },
        { x: 0, y: trimH }
      ];
    }

    hull = Vertices.clockwiseSort(hull);
    if (Math.abs(Vertices.area(hull, false)) < 12) {
      hull = Vertices.clockwiseSort([
        { x: 0, y: 0 },
        { x: trimW, y: 0 },
        { x: trimW, y: trimH },
        { x: 0, y: trimH }
      ]);
    }

    const centroid = Vertices.centre(hull);
    const areaEqR = Math.sqrt(Math.max(16, Math.abs(Vertices.area(hull, false))) / Math.PI);
    let maxDist = 1;
    for (const v of hull) {
      const d = Math.hypot(v.x - centroid.x, v.y - centroid.y);
      if (d > maxDist) maxDist = d;
    }

    let normR = 0.60 * maxDist + 0.40 * areaEqR;
    normR = Math.max(normR, maxDist / 1.38);

    return {
      canvas: trimmedCanvas,
      unitHull: hull.map((v) => ({
        x: (v.x - centroid.x) / normR,
        y: (v.y - centroid.y) / normR
      })),
      drawRect: {
        x: -centroid.x / normR,
        y: -centroid.y / normR,
        w: trimW / normR,
        h: trimH / normR
      },
      previewUrl: trimmedCanvas.toDataURL('image/png')
    };
  }

  // Safe Offline Fallback: Dominant-Border Matting with Subject-Protection Guard
  // Never erases the subject — automatically tightens tolerance if foreground drops below 24%!
  function smartCanvasRemoveBackground(srcCanvas) {
    const maxW = 280;
    const scaleK = Math.min(1, maxW / Math.max(srcCanvas.width, srcCanvas.height));
    const w = Math.max(16, Math.round(srcCanvas.width * scaleK));
    const h = Math.max(16, Math.round(srcCanvas.height * scaleK));

    const work = document.createElement('canvas');
    work.width = w;
    work.height = h;
    const wctx = work.getContext('2d', { willReadFrequently: true });
    wctx.drawImage(srcCanvas, 0, 0, w, h);
    const d = wctx.getImageData(0, 0, w, h).data;

    // 1. Histogram-quantize outer border pixels to find ONLY the 1-2 dominant background colors
    const bins = new Map();
    const sampleBorder = (x, y) => {
      const idx = (y * w + x) * 4;
      if (d[idx + 3] < 40) return;
      const r = d[idx];
      const g = d[idx + 1];
      const b = d[idx + 2];
      const key = `${r >> 4},${g >> 4},${b >> 4}`;
      let entry = bins.get(key);
      if (!entry) {
        entry = { r: 0, g: 0, b: 0, n: 0 };
        bins.set(key, entry);
      }
      entry.r += r;
      entry.g += g;
      entry.b += b;
      entry.n += 1;
    };

    for (let x = 0; x < w; x++) {
      sampleBorder(x, 0);
      if (x < w * 0.22 || x > w * 0.78) sampleBorder(x, h - 1);
    }
    for (let y = 0; y < h; y++) {
      sampleBorder(0, y);
      sampleBorder(w - 1, y);
    }

    const sortedBins = Array.from(bins.values()).sort((a, b) => b.n - a.n);
    const totalBorder = sortedBins.reduce((acc, e) => acc + e.n, 0);
    if (totalBorder < 8) return srcCanvas;

    // Keep at most 2 dominant border colors (must each represent >= 18% of border)
    const domColors = [];
    for (const entry of sortedBins) {
      if (domColors.length === 0 || (domColors.length < 2 && entry.n >= totalBorder * 0.18)) {
        domColors.push([entry.r / entry.n, entry.g / entry.n, entry.b / entry.n]);
      }
    }

    const lum = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) {
      lum[i] = d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114;
    }

    const edgeMag = new Float32Array(w * h);
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const gx =
          -lum[(y - 1) * w + (x - 1)] +
          lum[(y - 1) * w + (x + 1)] -
          2 * lum[y * w + (x - 1)] +
          2 * lum[y * w + (x + 1)] -
          lum[(y + 1) * w + (x - 1)] +
          lum[(y + 1) * w + (x + 1)];
        const gy =
          -lum[(y - 1) * w + (x - 1)] -
          2 * lum[(y - 1) * w + x] -
          lum[(y - 1) * w + (x + 1)] +
          lum[(y + 1) * w + (x - 1)] +
          2 * lum[(y + 1) * w + x] +
          lum[(y + 1) * w + (x + 1)];
        edgeMag[y * w + x] = Math.hypot(gx, gy);
      }
    }

    const colorDist = (x, y) => {
      const idx = (y * w + x) * 4;
      const r = d[idx];
      const g = d[idx + 1];
      const b = d[idx + 2];
      let best = Infinity;
      for (const c of domColors) {
        const dr = r - c[0];
        const dg = g - c[1];
        const db = b - c[2];
        const dist = Math.sqrt(dr * dr * 0.3 + dg * dg * 0.59 + db * db * 0.11);
        if (dist < best) best = dist;
      }
      return best;
    };

    const runFlood = (thresh, maxEdge) => {
      const bgMask = new Uint8Array(w * h);
      const queue = new Int32Array(w * h);
      let qHead = 0;
      let qTail = 0;

      const seed = (x, y) => {
        const p = y * w + x;
        if (bgMask[p]) return;
        if (colorDist(x, y) <= thresh) {
          bgMask[p] = 1;
          queue[qTail++] = p;
        }
      };

      for (let x = 0; x < w; x++) {
        seed(x, 0);
        if (x < w * 0.22 || x > w * 0.78) seed(x, h - 1);
      }
      for (let y = 0; y < h; y++) {
        seed(0, y);
        seed(w - 1, y);
      }

      const dirs = [-1, 1, -w, w];
      let removedCount = qTail;

      while (qHead < qTail) {
        const cur = queue[qHead++];
        const cx = cur % w;
        const cy = (cur - cx) / w;
        for (let di = 0; di < 4; di++) {
          const nb = cur + dirs[di];
          if (di === 0 && cx === 0) continue;
          if (di === 1 && cx === w - 1) continue;
          if (di === 2 && cy === 0) continue;
          if (di === 3 && cy === h - 1) continue;
          if (bgMask[nb]) continue;

          const nx = nb % w;
          const ny = (nb - nx) / w;
          const stepDiff = Math.abs(lum[nb] - lum[cur]);
          const dxC = (nx / w - 0.5) * 2;
          const dyC = (ny / h - 0.5) * 2;
          const centerFactor = 0.65 + 0.35 * Math.min(1, Math.hypot(dxC, dyC));

          if (colorDist(nx, ny) <= thresh * centerFactor && stepDiff < 22 && edgeMag[nb] < maxEdge) {
            bgMask[nb] = 1;
            queue[qTail++] = nb;
            removedCount++;
          }
        }
      }

      return { bgMask, fgRatio: 1 - removedCount / (w * h) };
    };

    // Progressive subject-protection: never let flood-fill eat more than 76% of the image
    let chosenMask = null;
    for (const [thresh, maxEdge] of [
      [28, 72],
      [18, 52],
      [11, 36]
    ]) {
      const res = runFlood(thresh, maxEdge);
      if (res.fgRatio >= 0.24 && res.fgRatio <= 0.96) {
        chosenMask = res.bgMask;
        break;
      }
    }

    if (!chosenMask) {
      // Complex scene where border flood-fill cannot safely isolate subject: keep original intact
      return srcCanvas;
    }

    const alphaCanvas = document.createElement('canvas');
    alphaCanvas.width = w;
    alphaCanvas.height = h;
    const actx = alphaCanvas.getContext('2d');
    const maskImg = actx.createImageData(w, h);
    const md = maskImg.data;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const p = y * w + x;
        let fgScore = chosenMask[p] ? 0 : 1;
        if (fgScore > 0) {
          let bgNb = 0;
          if (x > 0 && chosenMask[p - 1]) bgNb++;
          if (x < w - 1 && chosenMask[p + 1]) bgNb++;
          if (y > 0 && chosenMask[p - w]) bgNb++;
          if (y < h - 1 && chosenMask[p + w]) bgNb++;
          if (bgNb >= 2) fgScore = 0.6;
          else if (bgNb === 1) fgScore = 0.85;
        }
        md[p * 4] = 255;
        md[p * 4 + 1] = 255;
        md[p * 4 + 2] = 255;
        md[p * 4 + 3] = Math.round(fgScore * 255);
      }
    }
    actx.putImageData(maskImg, 0, 0);

    const out = document.createElement('canvas');
    out.width = srcCanvas.width;
    out.height = srcCanvas.height;
    const octx = out.getContext('2d', { willReadFrequently: true });
    octx.drawImage(srcCanvas, 0, 0);
    octx.globalCompositeOperation = 'destination-in';
    octx.imageSmoothingEnabled = true;
    octx.drawImage(alphaCanvas, 0, 0, out.width, out.height);
    octx.globalCompositeOperation = 'source-over';
    return out;
  }

  async function removeBackgroundHybrid(sourceCanvas, onProgress) {
    // 1. Primary: Real Browser AI Segmentation (@imgly/background-removal IS-Net)
    try {
      if (!imglyRemoveBgFn) {
        const mod = await import('https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/+esm');
        imglyRemoveBgFn = mod.removeBackground || mod.default;
      }
      if (imglyRemoveBgFn) {
        const blob = await new Promise((res) => sourceCanvas.toBlob(res, 'image/png'));
        const aiPromise = imglyRemoveBgFn(blob, {
          model: 'isnet_quint8',
          device: 'cpu',
          proxyToWorker: false,
          publicPath: 'https://staticimgly.com/@imgly/background-removal-data/1.5.5/dist/',
          progress: (_key, current, total) => {
            if (onProgress && total > 0) {
              const pct = Math.min(99, Math.round((current / total) * 100));
              onProgress(pct);
            }
          }
        });
        const timeoutPromise = new Promise((_, rej) =>
          setTimeout(() => rej(new Error('AI segmentation timeout')), 60000)
        );
        const outBlob = await Promise.race([aiPromise, timeoutPromise]);
        if (outBlob) {
          const outUrl = URL.createObjectURL(outBlob);
          try {
            const aiImg = await new Promise((resolve, reject) => {
              const im = new Image();
              im.onload = () => resolve(im);
              im.onerror = reject;
              im.src = outUrl;
            });
            const aiCanvas = drawImageToMaxCanvas(aiImg, 512);
            // Verify AI output didn't return an empty image
            if (extractCutoutFromCanvas(aiCanvas)) {
              return aiCanvas;
            }
          } finally {
            URL.revokeObjectURL(outUrl);
          }
        }
      }
    } catch (err) {
      console.warn('[Fanus] AI background removal fallback triggered:', err);
    }

    // 2. Safe Offline Fallback with Subject Protection
    return smartCanvasRemoveBackground(sourceCanvas);
  }

  // --------------------------------------------------------------------------
  // 7. VIDEO RECORDING ENGINE (Mounted HD 9:16 Canvas + Continuous Audio Carrier)
  // --------------------------------------------------------------------------
  // Mount recCanvas off-screen in the DOM so Chromium NEVER pauses captureStream() frames!
  const recCanvas = document.createElement('canvas');
  recCanvas.width = REC_W;
  recCanvas.height = REC_H;
  recCanvas.style.cssText =
    'position:fixed;left:-9999px;top:0;width:4px;height:4px;opacity:0.01;pointer-events:none;z-index:-1;';
  document.body.appendChild(recCanvas);
  const recCtx = recCanvas.getContext('2d');

  let recorderState = null;

  function getSupportedMediaRecorderMp4Mime() {
    if (typeof MediaRecorder === 'undefined') return null;
    const candidates = [
      'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
      'video/mp4;codecs=avc1.42E01E,opus',
      'video/mp4;codecs=avc1.42E01E',
      'video/mp4;codecs=avc1',
      'video/mp4'
    ];
    for (const mime of candidates) {
      if (MediaRecorder.isTypeSupported(mime)) return mime;
    }
    return null;
  }

  function revokePreviousVideo() {
    if (state.lastRecordedVideo && state.lastRecordedVideo.url) {
      URL.revokeObjectURL(state.lastRecordedVideo.url);
    }
    state.lastRecordedVideo = null;
    dom.downloadVideoBtn.classList.add('hidden');
  }

  const isMobileTouch = () =>
    (navigator.maxTouchPoints > 0 && window.innerWidth <= 920) ||
    /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '');

  async function triggerVideoDownload(videoInfo, fromUserGesture = false) {
    if (!videoInfo || !videoInfo.url) return;
    const filename = `goethe-zumzum.${videoInfo.ext}`;

    // On iOS Safari / Android Chrome, tapping the button opens the native Share Sheet
    // so users can tap "Save Video" straight to Photos / WhatsApp / Instagram!
    if (fromUserGesture && isMobileTouch() && videoInfo.blob && navigator.share && navigator.canShare) {
      try {
        const file = new File([videoInfo.blob], filename, { type: videoInfo.mime || 'video/mp4' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: 'Goethe zumzum' });
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    const a = document.createElement('a');
    a.href = videoInfo.url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function startCanvasRecording() {
    await cancelCanvasRecording();
    revokePreviousVideo();
    initAudioGraph();
    if (audioCtx && audioCtx.state === 'suspended') {
      try {
        await audioCtx.resume();
      } catch (_) {}
    }

    // Draw initial frame immediately
    recCtx.drawImage(dom.canvas, 0, 0, REC_W, REC_H);

    const nativeMp4Mime = getSupportedMediaRecorderMp4Mime();

    // Strategy 1 (Preferred on Desktop/Android with full WebCodecs A/V):
    // WebCodecs H.264 Video + AAC Audio + Mp4Muxer (100% standard non-fragmented fastStart .mp4!)
    // On iOS Safari where AudioEncoder/MediaStreamTrackProcessor is missing, skip video-only WebCodecs
    // so Strategy 2 (native MP4 MediaRecorder) captures BOTH H.264 video AND AAC audio!
    if (typeof VideoEncoder !== 'undefined' && window.Mp4Muxer) {
      try {
        let videoConfig = null;
        for (const codec of ['avc1.420028', 'avc1.4d0028', 'avc1.640028', 'avc1.42001f']) {
          const candidate = {
            codec,
            width: REC_W,
            height: REC_H,
            bitrate: 4_000_000,
            framerate: 30
          };
          const sup = await VideoEncoder.isConfigSupported(candidate);
          if (sup && sup.supported) {
            videoConfig = candidate;
            break;
          }
        }
        if (videoConfig) {
          let useAudio = false;
          let audioEncoder = null;
          let audioReader = null;
          let audioSampleRate = (audioCtx && audioCtx.sampleRate) || 48000;

          if (
            typeof AudioEncoder !== 'undefined' &&
            typeof MediaStreamTrackProcessor !== 'undefined' &&
            recordAudioDest
          ) {
            const aTrack = recordAudioDest.stream.getAudioTracks()[0];
            if (aTrack) {
              const aConfig = {
                codec: 'mp4a.40.2',
                numberOfChannels: 2,
                sampleRate: audioSampleRate,
                bitrate: 128_000
              };
              const aSup = await AudioEncoder.isConfigSupported(aConfig);
              if (aSup && aSup.supported) {
                useAudio = true;
              }
            }
          }

          // Never record a silent video-only WebCodecs MP4 if native MP4 MediaRecorder can capture audio!
          if (!useAudio && nativeMp4Mime) {
            videoConfig = null;
          }
        }
        if (videoConfig) {
          let useAudio =
            typeof AudioEncoder !== 'undefined' &&
            typeof MediaStreamTrackProcessor !== 'undefined' &&
            !!recordAudioDest;
          let audioEncoder = null;
          let audioReader = null;
          let audioSampleRate = (audioCtx && audioCtx.sampleRate) || 48000;

          const muxerOpts = {
            target: new window.Mp4Muxer.ArrayBufferTarget(),
            video: { codec: 'avc', width: REC_W, height: REC_H },
            fastStart: 'in-memory',
            firstTimestampBehavior: 'offset'
          };
          if (useAudio) {
            muxerOpts.audio = { codec: 'aac', numberOfChannels: 2, sampleRate: audioSampleRate };
          }

          const muxer = new window.Mp4Muxer.Muxer(muxerOpts);
          const encoder = new VideoEncoder({
            output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
            error: (err) => console.warn('[Fanus] VideoEncoder error:', err)
          });
          encoder.configure(videoConfig);

          const startPerf = performance.now();
          const session = {
            mode: 'webcodecs',
            muxer,
            encoder,
            audioEncoder: null,
            audioReader: null,
            audioActive: false,
            startPerf,
            lastPushPerf: 0,
            lastVideoTsUs: -1,
            frameCount: 0,
            ext: 'mp4',
            mime: 'video/mp4'
          };

          if (useAudio) {
            startSilentAudioCarrier();
            audioEncoder = new AudioEncoder({
              output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
              error: (err) => console.warn('[Fanus] AudioEncoder error:', err)
            });
            audioEncoder.configure({
              codec: 'mp4a.40.2',
              numberOfChannels: 2,
              sampleRate: audioSampleRate,
              bitrate: 128_000
            });
            const aTrack = recordAudioDest.stream.getAudioTracks()[0];
            const processor = new MediaStreamTrackProcessor({ track: aTrack });
            audioReader = processor.readable.getReader();
            session.audioEncoder = audioEncoder;
            session.audioReader = audioReader;
            session.audioActive = true;

            (async () => {
              try {
                while (session.audioActive) {
                  const { value, done } = await audioReader.read();
                  if (done || !value) break;
                  if (session.audioActive && audioEncoder.state === 'configured') {
                    audioEncoder.encode(value);
                  }
                  value.close();
                }
              } catch (_) {}
            })();
          }

          recorderState = session;
          // Encode frame 0 at t=0 immediately so video and audio start in exact lockstep
          pushRecordedCanvasFrame(startPerf);
          dom.recLiveText.textContent = 'REC · MP4';
          dom.recLiveBadge.classList.remove('hidden');
          return;
        }
      } catch (err) {
        console.warn('[Fanus] WebCodecs MP4 init fallback:', err);
      }
    }

    // Strategy 2: Native MP4 MediaRecorder on MOUNTED recCanvas + Continuous Silent Audio Carrier
    const mp4Mime = getSupportedMediaRecorderMp4Mime();
    if (mp4Mime) {
      startSilentAudioCarrier();
      const stream = recCanvas.captureStream(30);
      const videoTrack = stream.getVideoTracks()[0] || null;
      if (recordAudioDest) {
        recordAudioDest.stream.getAudioTracks().forEach((trk) => stream.addTrack(trk));
      }
      const chunks = [];
      const mr = new MediaRecorder(stream, {
        mimeType: mp4Mime,
        videoBitsPerSecond: 4_000_000
      });
      mr.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      mr.start(250);
      recorderState = {
        mode: 'mediarecorder',
        mr,
        stream,
        videoTrack,
        chunks,
        lastPushPerf: 0,
        ext: 'mp4',
        mime: 'video/mp4'
      };
      dom.recLiveText.textContent = 'REC · MP4';
      dom.recLiveBadge.classList.remove('hidden');
      return;
    }

    // Strategy 3: Universal WebM MediaRecorder fallback
    if (typeof MediaRecorder !== 'undefined') {
      startSilentAudioCarrier();
      const stream = recCanvas.captureStream(30);
      const videoTrack = stream.getVideoTracks()[0] || null;
      if (recordAudioDest) {
        recordAudioDest.stream.getAudioTracks().forEach((trk) => stream.addTrack(trk));
      }
      const chunks = [];
      const fallbackMime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')
        ? 'video/webm;codecs=vp9,opus'
        : 'video/webm';
      const mr = new MediaRecorder(stream, {
        mimeType: fallbackMime,
        videoBitsPerSecond: 4_000_000
      });
      mr.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      mr.start(250);
      recorderState = {
        mode: 'mediarecorder',
        mr,
        stream,
        videoTrack,
        chunks,
        lastPushPerf: 0,
        ext: 'webm',
        mime: fallbackMime
      };
      dom.recLiveText.textContent = 'REC · VIDEO';
      dom.recLiveBadge.classList.remove('hidden');
    }
  }

  function pushRecordedCanvasFrame(nowPerf, forceFinal = false) {
    if (!recorderState) return;
    if (!forceFinal && recorderState.lastPushPerf && nowPerf - recorderState.lastPushPerf < 31) {
      return;
    }
    recorderState.lastPushPerf = nowPerf;

    recCtx.drawImage(dom.canvas, 0, 0, REC_W, REC_H);

    if (recorderState.mode === 'mediarecorder') {
      if (recorderState.videoTrack && typeof recorderState.videoTrack.requestFrame === 'function') {
        try {
          recorderState.videoTrack.requestFrame();
        } catch (_) {}
      }
    } else if (recorderState.mode === 'webcodecs' && recorderState.encoder.state === 'configured') {
      if (forceFinal || recorderState.encoder.encodeQueueSize < 24) {
        // Real wall-clock elapsed microseconds keep video and audio 100% in sync with zero drift!
        const elapsedUs = Math.max(0, Math.round((nowPerf - recorderState.startPerf) * 1000));
        const tsUs =
          recorderState.lastVideoTsUs < 0
            ? 0
            : Math.max(recorderState.lastVideoTsUs + 16667, elapsedUs);
        const frame = new VideoFrame(recCanvas, { timestamp: tsUs, duration: 33333 });
        const keyFrame = recorderState.frameCount % 30 === 0;
        recorderState.lastVideoTsUs = tsUs;
        recorderState.frameCount += 1;
        recorderState.encoder.encode(frame, { keyFrame });
        frame.close();
      }
    }
  }

  async function finalizeCanvasRecording() {
    if (!recorderState) return;
    const active = recorderState;
    recorderState = null;
    dom.recLiveBadge.classList.add('hidden');

    try {
      let blob = null;
      if (active.mode === 'mediarecorder') {
        stopSilentAudioCarrier();
        blob = await new Promise((resolve) => {
          active.mr.onstop = () => {
            active.stream.getTracks().forEach((trk) => trk.stop());
            resolve(new Blob(active.chunks, { type: active.mime }));
          };
          if (active.mr.state !== 'inactive') active.mr.stop();
          else resolve(new Blob(active.chunks, { type: active.mime }));
        });
      } else if (active.mode === 'webcodecs') {
        // Stop audio first, then encode one final video frame at the exact closing timestamp
        // so video NEVER ends early or freezes during the finale!
        active.audioActive = false;
        if (active.audioReader) {
          try {
            await active.audioReader.cancel();
          } catch (_) {}
        }
        stopSilentAudioCarrier();

        if (active.encoder.state === 'configured') {
          recCtx.drawImage(dom.canvas, 0, 0, REC_W, REC_H);
          const endUs = Math.max(
            active.lastVideoTsUs + 33333,
            Math.round((performance.now() - active.startPerf) * 1000)
          );
          const lastFrame = new VideoFrame(recCanvas, { timestamp: endUs, duration: 33333 });
          active.encoder.encode(lastFrame, { keyFrame: false });
          lastFrame.close();

          await active.encoder.flush();
          active.encoder.close();
        }
        if (active.audioEncoder && active.audioEncoder.state === 'configured') {
          await active.audioEncoder.flush();
          active.audioEncoder.close();
        }
        active.muxer.finalize();
        blob = new Blob([active.muxer.target.buffer], { type: 'video/mp4' });
      }

      if (blob && blob.size > 0) {
        const url = URL.createObjectURL(blob);
        state.lastRecordedVideo = { url, blob, ext: active.ext, mime: active.mime };
        updateDownloadButtonLabel();
        dom.downloadVideoBtn.classList.remove('hidden');
        if (!isMobileTouch()) {
          triggerVideoDownload(state.lastRecordedVideo, false);
        }
      }
    } catch (err) {
      console.warn('[Fanus] Video finalize error:', err);
      stopSilentAudioCarrier();
    }
  }

  async function cancelCanvasRecording() {
    if (!recorderState) return;
    const active = recorderState;
    recorderState = null;
    dom.recLiveBadge.classList.add('hidden');
    try {
      if (active.mode === 'mediarecorder') {
        active.mr.onstop = null;
        if (active.mr.state !== 'inactive') active.mr.stop();
        active.stream.getTracks().forEach((trk) => trk.stop());
      } else if (active.mode === 'webcodecs') {
        active.audioActive = false;
        if (active.audioReader) {
          try {
            await active.audioReader.cancel();
          } catch (_) {}
        }
        if (active.encoder && active.encoder.state !== 'closed') active.encoder.close();
        if (active.audioEncoder && active.audioEncoder.state !== 'closed') active.audioEncoder.close();
      }
    } catch (_) {}
    stopSilentAudioCarrier();
  }

  // --------------------------------------------------------------------------
  // 8. UI RENDERING & INTERNATIONALIZATION
  // --------------------------------------------------------------------------
  function t(key) {
    return I18N[state.lang][key] || key;
  }

  const MIN_RADIUS = 12;
  const MAX_RADIUS = 115;

  function getRadii() {
    if (!state.radii || state.radii.length !== state.objectCount) {
      state.radii = (RADII_BY_COUNT[state.objectCount] || RADII_BY_COUNT[7]).slice();
    }
    return state.radii;
  }

  function resetRadiiForCount() {
    state.radii = (RADII_BY_COUNT[state.objectCount] || RADII_BY_COUNT[7]).slice();
  }

  function syncAllSizeSlidersUI() {
    const radii = getRadii();
    for (let i = 0; i < state.objectCount; i++) {
      const rVal = radii[i];
      const slider = document.getElementById(`obj-size-slider-${i}`);
      if (slider && parseInt(slider.value, 10) !== rVal) {
        slider.value = String(rVal);
      }
      const badge = document.getElementById(`obj-size-px-${i}`);
      if (badge) {
        badge.textContent = `${rVal}px`;
      }
      const row = dom.objectsList.querySelector(`[data-slot-index="${i}"]`);
      if (row) {
        const slot = state.slots[i];
        const hint = row.querySelector('.object-size-hint');
        if (hint && slot.sourceType === 'none' && !slot.corsWarning && slot.status !== 'error') {
          hint.textContent = `${t('radiusHint')}: ${rVal}px`;
        }
      }
    }
    renderEvolutionStrip();
  }

  function handleRadiusChange(slotIndex, newVal) {
    const radii = getRadii();
    const clamped = Math.max(MIN_RADIUS, Math.min(MAX_RADIUS, Math.round(newVal)));
    const oldVal = radii[slotIndex] || clamped;
    if (clamped === oldVal) return;

    if (state.keepRatio && oldVal > 0) {
      const factor = clamped / oldVal;
      for (let i = 0; i < state.objectCount; i++) {
        radii[i] = Math.max(MIN_RADIUS, Math.min(MAX_RADIUS, Math.round(radii[i] * factor)));
      }
      radii[slotIndex] = clamped;
    } else {
      radii[slotIndex] = clamped;
    }
    syncAllSizeSlidersUI();
  }

  function updateDownloadButtonLabel() {
    const extUpper = state.lastRecordedVideo ? state.lastRecordedVideo.ext.toUpperCase() : 'MP4';
    dom.downloadVideoLabel.textContent = `${t('downloadVideoBtn')} (.${extUpper})`;
  }

  function updateRecordToggleUI() {
    dom.recordToggleBtn.classList.toggle('active', state.recordOnStart);
    dom.recordToggleBtn.setAttribute('aria-pressed', String(state.recordOnStart));
    dom.recordCheckBox.textContent = state.recordOnStart ? '✓' : '';
    dom.startBtnLabel.textContent = state.recordOnStart ? t('startAndRecordBtn') : t('startBtn');
    dom.emptyJarHint.textContent = state.recordOnStart ? t('emptyJarRecordHint') : t('emptyJarHint');
  }

  function updatePhysicsReadouts() {
    const fs = state.fallSpeed;
    let fallTag = t('fallTagNormal');
    if (fs <= 0.75) fallTag = t('fallTagSlow');
    else if (fs >= 1.45) fallTag = t('fallTagFast');
    dom.fallSpeedReadout.textContent = `${fs.toFixed(1)}x · ${fallTag}`;

    const br = state.bounceRate;
    let bounceTag = t('bounceTagEnergetic');
    if (br < 0.55) bounceTag = t('bounceTagSoft');
    else if (br < 0.95) bounceTag = t('bounceTagNatural');
    else if (br > 1.32) bounceTag = t('bounceTagHyper');
    dom.bounceRateReadout.textContent = `${br.toFixed(2)} · ${bounceTag}`;
  }

  function updateSoundBadge() {
    if (state.sound.sourceType === 'file') {
      dom.activeSoundBadge.textContent = `${t('localSoundBadge')}${state.sound.fileName}`;
      dom.clearSoundBtn.classList.remove('hidden');
    } else if (state.sound.sourceType === 'url') {
      dom.activeSoundBadge.textContent = `${t('urlSoundBadge')}`;
      dom.clearSoundBtn.classList.remove('hidden');
    } else {
      dom.activeSoundBadge.textContent = t('defaultSoundBadge');
      dom.clearSoundBtn.classList.add('hidden');
    }
    updateTrimmerControlsUI();
  }

  function renderEvolutionStrip() {
    const radii = getRadii();
    dom.evolutionStrip.innerHTML = '';

    for (let i = 0; i < state.objectCount; i++) {
      const slot = state.slots[i];
      const node = document.createElement('div');
      node.className = 'evo-node';

      const minR = radii[0];
      const maxR = radii[radii.length - 1];
      const ratio = maxR > minR ? (radii[i] - minR) / (maxR - minR) : 0.5;
      const sizePx = Math.round(26 + ratio * 28);

      const bubble = document.createElement('div');
      bubble.className = 'evo-bubble';
      bubble.style.width = `${sizePx}px`;
      bubble.style.height = `${sizePx}px`;
      bubble.style.backgroundColor = LEVEL_COLORS[i % LEVEL_COLORS.length];
      bubble.style.fontSize = `${Math.max(11, Math.round(sizePx * 0.42))}px`;

      if (slot.status === 'ready' && slot.isCutout && slot.cutout) {
        bubble.classList.add('cutout-mode');
        bubble.style.backgroundImage = `url("${slot.cutout.previewUrl}")`;
        bubble.textContent = '';
      } else if (slot.status === 'ready' && slot.src) {
        bubble.style.backgroundImage = `url("${slot.src.replace(/"/g, '%22')}")`;
        bubble.textContent = '';
      } else {
        bubble.textContent = `${i + 1}`;
      }

      node.appendChild(bubble);

      if (i < state.objectCount - 1) {
        const arrow = document.createElement('span');
        arrow.className = 'evo-arrow';
        arrow.textContent = '→';
        node.appendChild(arrow);
      }

      dom.evolutionStrip.appendChild(node);
    }
  }

  function loadImgWithCors(url, useCors) {
    return new Promise((resolve, reject) => {
      const im = new Image();
      if (useCors) im.crossOrigin = 'anonymous';
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = url;
    });
  }

  async function resolveReadableImage(src) {
    if (src.startsWith('blob:') || src.startsWith('data:')) {
      const im = await loadImgWithCors(src, false);
      return { img: im, canReadPixels: true };
    }
    try {
      const im = await loadImgWithCors(src, true);
      return { img: im, canReadPixels: true };
    } catch (_) {}

    try {
      const proxied = `/api/proxy-media?url=${encodeURIComponent(src)}`;
      const im = await loadImgWithCors(proxied, true);
      return { img: im, canReadPixels: true };
    } catch (_) {}

    const im = await loadImgWithCors(src, false);
    return { img: im, canReadPixels: false };
  }

  async function loadSlotImage(slotIndex, src) {
    const slot = state.slots[slotIndex];
    // Increment version immediately so ANY prior load or BG-removal is discarded!
    slot.version += 1;
    const myVersion = slot.version;

    slot.isCutout = false;
    slot.nativeTransparent = false;
    slot.cutout = null;
    slot.analysisCanvas = null;
    slot.converting = false;
    slot.convertProgress = '';
    slot.corsWarning = false;

    if (!src) {
      slot.img = null;
      slot.status = 'empty';
      updateSlotRowInPlace(slotIndex);
      renderEvolutionStrip();
      return;
    }

    slot.status = 'loading';
    updateSlotRowInPlace(slotIndex);

    let resolved = null;
    try {
      resolved = await resolveReadableImage(src);
    } catch (_) {
      if (slot.version !== myVersion) return;
      slot.img = null;
      slot.status = 'error';
      updateSlotRowInPlace(slotIndex);
      renderEvolutionStrip();
      return;
    }

    if (slot.version !== myVersion) return;

    slot.img = resolved.img;
    slot.status = 'ready';

    if (resolved.canReadPixels) {
      try {
        const analysisCanvas = drawImageToMaxCanvas(resolved.img, 512);
        slot.analysisCanvas = analysisCanvas;
        if (hasSignificantTransparency(analysisCanvas)) {
          const cutout = extractCutoutFromCanvas(analysisCanvas);
          if (cutout && slot.version === myVersion) {
            slot.cutout = cutout;
            slot.isCutout = true;
            slot.nativeTransparent = true;
          }
        }
      } catch (_) {
        slot.analysisCanvas = null;
      }
    }

    updateSlotRowInPlace(slotIndex);
    renderEvolutionStrip();
  }

  async function convertSlotToObject(slotIndex) {
    const slot = state.slots[slotIndex];
    if (!slot || slot.status !== 'ready' || slot.converting) return;
    const myVersion = slot.version;

    slot.converting = true;
    slot.convertProgress = '';
    slot.corsWarning = false;
    updateSlotRowInPlace(slotIndex);

    try {
      // If analysisCanvas wasn't available initially (e.g. external WebP), retry via CORS/proxy on demand
      if (!slot.analysisCanvas && slot.src) {
        try {
          const resolved = await resolveReadableImage(slot.src);
          if (slot.version !== myVersion) return;
          if (resolved.canReadPixels) {
            slot.img = resolved.img;
            slot.analysisCanvas = drawImageToMaxCanvas(resolved.img, 512);
          }
        } catch (_) {}
      }

      if (slot.version !== myVersion) return;

      if (!slot.analysisCanvas) {
        slot.corsWarning = true;
        return;
      }

      const mattedCanvas = await removeBackgroundHybrid(slot.analysisCanvas, (pct) => {
        if (slot.version !== myVersion) return;
        slot.convertProgress = `${pct}%`;
        const btn = document.getElementById(`obj-convert-btn-${slotIndex}`);
        if (btn) btn.textContent = `${t('convertingAiPct')} ${pct}%...`;
      });

      if (slot.version !== myVersion) return;

      const cutout = extractCutoutFromCanvas(mattedCanvas);
      if (cutout) {
        slot.cutout = cutout;
        slot.isCutout = true;
      }
    } finally {
      if (slot.version === myVersion) {
        slot.converting = false;
        slot.convertProgress = '';
        updateSlotRowInPlace(slotIndex);
        renderEvolutionStrip();
      }
    }
  }

  function updateSlotRowInPlace(slotIndex) {
    const row = dom.objectsList.querySelector(`[data-slot-index="${slotIndex}"]`);
    if (!row) {
      renderObjectsList();
      return;
    }

    const slot = state.slots[slotIndex];
    const radii = getRadii();
    const isFirst = slotIndex === 0;
    const isLast = slotIndex === state.objectCount - 1;

    // 1. Update Rank + Badges
    const rankTitle = row.querySelector('.object-rank');
    rankTitle.innerHTML = '';
    rankTitle.appendChild(document.createTextNode(`${slotIndex + 1}. ${t('objectRankPrefix')}`));

    if (isFirst) {
      const tag = document.createElement('span');
      tag.className = 'role-tag';
      tag.textContent = t('roleDrop');
      rankTitle.appendChild(tag);
    } else if (isLast) {
      const tag = document.createElement('span');
      tag.className = 'role-tag final';
      tag.textContent = t('roleFinal');
      rankTitle.appendChild(tag);
    }

    if (slot.status === 'ready' && slot.isCutout && slot.cutout) {
      const cutTag = document.createElement('span');
      cutTag.className = 'role-tag cutout';
      cutTag.textContent = t('roleCutout');
      rankTitle.appendChild(cutTag);
    }

    // 2. Update Status Hint
    const sizeHint = row.querySelector('.object-size-hint');
    if (slot.corsWarning) {
      sizeHint.textContent = t('corsBlockedHint');
      sizeHint.style.color = 'var(--accent-danger)';
    } else if (slot.status === 'error') {
      sizeHint.textContent = t('photoLoadError');
      sizeHint.style.color = 'var(--accent-danger)';
    } else if (slot.status === 'ready' && slot.isCutout && slot.cutout) {
      sizeHint.textContent = t('pngShapeHint');
      sizeHint.style.color = 'var(--accent-success)';
    } else if (slot.sourceType === 'file') {
      sizeHint.textContent = `${t('localFilePrefix')}${slot.fileName}`;
      sizeHint.style.color = 'var(--accent-teal)';
    } else {
      sizeHint.textContent = `${t('radiusHint')}: ${radii[slotIndex]}px`;
      sizeHint.style.color = '';
    }

    // 3. Update Preview Avatar
    const previewWrap = row.querySelector('.object-preview-wrap');
    previewWrap.innerHTML = '';
    const minR = radii[0];
    const maxR = radii[radii.length - 1];
    const ratio = maxR > minR ? (radii[slotIndex] - minR) / (maxR - minR) : 0.5;
    const avatarPx = Math.round(30 + ratio * 18);

    const avatar = document.createElement('div');
    avatar.className = 'object-avatar';
    if (slot.status === 'error') avatar.classList.add('error');

    if (slot.status === 'ready' && slot.isCutout && slot.cutout) {
      avatar.classList.add('cutout-mode');
      avatar.style.width = '46px';
      avatar.style.height = '46px';
      const cutImg = document.createElement('img');
      cutImg.className = 'object-avatar-cutout-img';
      cutImg.src = slot.cutout.previewUrl;
      cutImg.alt = '';
      avatar.appendChild(cutImg);
    } else {
      avatar.style.width = `${avatarPx}px`;
      avatar.style.height = `${avatarPx}px`;
      avatar.style.fontSize = `${Math.max(12, Math.round(avatarPx * 0.44))}px`;
      avatar.style.backgroundColor = LEVEL_COLORS[slotIndex % LEVEL_COLORS.length];
      if (slot.status === 'ready' && slot.src) {
        avatar.style.backgroundImage = `url("${slot.src.replace(/"/g, '%22')}")`;
      } else {
        avatar.textContent = `${slotIndex + 1}`;
      }
    }
    previewWrap.appendChild(avatar);

    // 4. Update Clear button visibility & Action button (Convert to Object / Ball Toggle)
    const clearBtn = row.querySelector('.clear-media-btn');
    if (clearBtn) {
      clearBtn.classList.toggle('hidden', slot.sourceType === 'none');
    }

    const actionHolder = row.querySelector('.slot-action-holder');
    actionHolder.innerHTML = '';

    // ALWAYS offer "✨ Objeye Dönüştür" for any loaded image (JPG, PNG, WebP, URL, local)
    if (slot.status === 'ready') {
      if (slot.converting) {
        const convBtn = document.createElement('button');
        convBtn.type = 'button';
        convBtn.id = `obj-convert-btn-${slotIndex}`;
        convBtn.className = 'btn-convert-obj';
        convBtn.disabled = true;
        convBtn.textContent = slot.convertProgress
          ? `${t('convertingAiPct')} ${slot.convertProgress}...`
          : t('convertingBtn');
        actionHolder.appendChild(convBtn);
      } else if (!slot.cutout) {
        const convBtn = document.createElement('button');
        convBtn.type = 'button';
        convBtn.id = `obj-convert-btn-${slotIndex}`;
        convBtn.className = 'btn-convert-obj';
        convBtn.textContent = t('convertToObjBtn');
        convBtn.addEventListener('click', () => convertSlotToObject(slotIndex));
        actionHolder.appendChild(convBtn);
      } else {
        const toggleShapeBtn = document.createElement('button');
        toggleShapeBtn.type = 'button';
        toggleShapeBtn.id = `obj-shape-toggle-${slotIndex}`;
        toggleShapeBtn.className = 'btn-shape-toggle';
        toggleShapeBtn.textContent = slot.isCutout ? t('useBallModeBtn') : t('useCutoutModeBtn');
        toggleShapeBtn.addEventListener('click', () => {
          slot.isCutout = !slot.isCutout;
          updateSlotRowInPlace(slotIndex);
          renderEvolutionStrip();
        });
        actionHolder.appendChild(toggleShapeBtn);
      }
    }
  }

  function renderObjectsList() {
    dom.objectCountValue.textContent = `${state.objectCount}`;
    dom.objectCountDec.disabled = state.objectCount <= MIN_OBJECTS;
    dom.objectCountInc.disabled = state.objectCount >= MAX_OBJECTS;

    dom.objectsList.innerHTML = '';

    for (let i = 0; i < state.objectCount; i++) {
      const slot = state.slots[i];

      const row = document.createElement('div');
      row.className = 'object-row';
      row.dataset.slotIndex = `${i}`;

      const meta = document.createElement('div');
      meta.className = 'object-meta';
      const rankTitle = document.createElement('div');
      rankTitle.className = 'object-rank';
      const sizeHint = document.createElement('div');
      sizeHint.className = 'object-size-hint';
      meta.appendChild(rankTitle);
      meta.appendChild(sizeHint);

      const previewWrap = document.createElement('div');
      previewWrap.className = 'object-preview-wrap';

      const controls = document.createElement('div');
      controls.className = 'media-controls';

      const fileInputId = `obj-file-input-${i}`;
      const uploadLabel = document.createElement('label');
      uploadLabel.htmlFor = fileInputId;
      uploadLabel.className = 'btn-secondary';
      uploadLabel.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
        <span>${t('uploadPhotoBtn')}</span>
      `;

      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.id = fileInputId;
      fileInput.accept = 'image/*';
      fileInput.className = 'hidden';

      const urlWrap = document.createElement('div');
      urlWrap.className = 'url-input-wrap';

      const urlInput = document.createElement('input');
      urlInput.type = 'url';
      urlInput.id = `obj-url-input-${i}`;
      urlInput.className = 'url-input';
      urlInput.placeholder = t('photoUrlPlaceholder');
      urlInput.value = slot.sourceType === 'url' ? slot.urlText : '';

      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.id = `obj-clear-btn-${i}`;
      clearBtn.className = `clear-media-btn${slot.sourceType === 'none' ? ' hidden' : ''}`;
      clearBtn.textContent = '×';
      clearBtn.setAttribute('aria-label', 'Clear image');

      const actionHolder = document.createElement('span');
      actionHolder.className = 'slot-action-holder';
      actionHolder.style.display = 'inline-flex';

      fileInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (slot.objectUrl) URL.revokeObjectURL(slot.objectUrl);
        const objUrl = URL.createObjectURL(file);
        slot.objectUrl = objUrl;
        slot.sourceType = 'file';
        slot.fileName = file.name;
        slot.urlText = '';
        slot.src = objUrl;
        urlInput.value = '';
        loadSlotImage(i, objUrl);
        fileInput.value = '';
      });

      let urlDebounce = null;
      const handleUrlCommit = () => {
        if (urlDebounce) {
          clearTimeout(urlDebounce);
          urlDebounce = null;
        }
        const val = urlInput.value.trim();
        if (slot.sourceType === 'url' && slot.urlText === val && slot.src === val && slot.status !== 'empty') {
          return;
        }
        if (slot.objectUrl) {
          URL.revokeObjectURL(slot.objectUrl);
          slot.objectUrl = '';
        }
        if (!val) {
          slot.sourceType = 'none';
          slot.fileName = '';
          slot.urlText = '';
          slot.src = '';
          loadSlotImage(i, '');
          return;
        }
        slot.sourceType = 'url';
        slot.fileName = '';
        slot.urlText = val;
        slot.src = val;
        loadSlotImage(i, val);
      };

      urlInput.addEventListener('input', () => {
        // Immediately invalidate previous cutout on any edit so stale PNG can never reappear!
        if (slot.cutout || slot.isCutout) {
          slot.version += 1;
          slot.cutout = null;
          slot.isCutout = false;
          slot.analysisCanvas = null;
          updateSlotRowInPlace(i);
          renderEvolutionStrip();
        }
        if (urlDebounce) clearTimeout(urlDebounce);
        urlDebounce = setTimeout(handleUrlCommit, 380);
      });
      urlInput.addEventListener('change', handleUrlCommit);

      clearBtn.addEventListener('click', () => {
        if (urlDebounce) {
          clearTimeout(urlDebounce);
          urlDebounce = null;
        }
        if (slot.objectUrl) {
          URL.revokeObjectURL(slot.objectUrl);
          slot.objectUrl = '';
        }
        slot.sourceType = 'none';
        slot.fileName = '';
        slot.urlText = '';
        slot.src = '';
        urlInput.value = '';
        loadSlotImage(i, '');
      });

      urlWrap.appendChild(urlInput);
      urlWrap.appendChild(clearBtn);
      controls.appendChild(uploadLabel);
      controls.appendChild(fileInput);
      controls.appendChild(urlWrap);
      controls.appendChild(actionHolder);

      // Per-object size slider bar
      const radiiNow = getRadii();
      const curRadius = radiiNow[i] || 20;
      const sizeBar = document.createElement('div');
      sizeBar.className = 'object-size-control';

      const sizeLbl = document.createElement('label');
      sizeLbl.className = 'obj-size-label';
      sizeLbl.htmlFor = `obj-size-slider-${i}`;
      sizeLbl.textContent = t('sizeSliderLabel');

      const sizeSlider = document.createElement('input');
      sizeSlider.type = 'range';
      sizeSlider.id = `obj-size-slider-${i}`;
      sizeSlider.className = 'range-input obj-size-slider';
      sizeSlider.min = String(MIN_RADIUS);
      sizeSlider.max = String(MAX_RADIUS);
      sizeSlider.step = '1';
      sizeSlider.value = String(curRadius);

      const sizePxBadge = document.createElement('span');
      sizePxBadge.id = `obj-size-px-${i}`;
      sizePxBadge.className = 'obj-size-px';
      sizePxBadge.textContent = `${curRadius}px`;

      sizeSlider.addEventListener('input', () => {
        handleRadiusChange(i, parseInt(sizeSlider.value, 10));
      });

      sizeBar.appendChild(sizeLbl);
      sizeBar.appendChild(sizeSlider);
      sizeBar.appendChild(sizePxBadge);

      row.appendChild(meta);
      row.appendChild(previewWrap);
      row.appendChild(controls);
      row.appendChild(sizeBar);

      dom.objectsList.appendChild(row);
      updateSlotRowInPlace(i);
    }

    renderEvolutionStrip();
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    document.title = t('pageTitle');

    dom.langTrBtn.classList.toggle('active', lang === 'tr');
    dom.langTrBtn.setAttribute('aria-pressed', String(lang === 'tr'));
    dom.langEnBtn.classList.toggle('active', lang === 'en');
    dom.langEnBtn.setAttribute('aria-pressed', String(lang === 'en'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[lang][key]) el.innerHTML = I18N[lang][key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (I18N[lang][key]) el.setAttribute('placeholder', I18N[lang][key]);
    });

    updatePhysicsReadouts();
    updateSoundBadge();
    updateRecordToggleUI();
    updateDownloadButtonLabel();
    renderObjectsList();
  }

  // --------------------------------------------------------------------------
  // 9. MATTER.JS FANUS PHYSICS (Circle & PNG Polygon Silhouettes)
  // --------------------------------------------------------------------------
  let engine = null;
  let world = null;
  const objs = new Set();
  const particles = [];
  let finalState = null;
  let postCompleteTimer = null;

  let scale = 1;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let lastSpawnTime = 0;
  let blockedSince = 0;
  let lastFrameTime = performance.now();
  let accumulator = 0;

  const ambientMotes = Array.from({ length: 14 }, (_, i) => ({
    angle: (i / 14) * Math.PI * 2,
    dist: 40 + ((i * 37) % 120),
    speed: 0.0004 + (i % 4) * 0.00018,
    size: 1.5 + (i % 3) * 0.9
  }));

  function resizeStage() {
    dpr = Math.max(1.5, Math.min(window.devicePixelRatio || 1, 2));
    const pad = window.innerWidth > 640 ? 24 : 0;
    const availW = Math.max(240, window.innerWidth - pad);
    const availH = Math.max(360, window.innerHeight - pad);
    scale = Math.min(availW / W, availH / H);
    dom.stageFrame.style.width = `${Math.round(W * scale)}px`;
    dom.stageFrame.style.height = `${Math.round(H * scale)}px`;
    dom.canvas.width = Math.max(2, Math.floor((W * scale * dpr) / 2) * 2);
    dom.canvas.height = Math.max(2, Math.floor((H * scale * dpr) / 2) * 2);
    drawWaveformTrimmer();
  }

  window.addEventListener('resize', resizeStage);

  function clearCompletionTimer() {
    if (postCompleteTimer) {
      clearTimeout(postCompleteTimer);
      postCompleteTimer = null;
    }
  }

  function getDynamicPipeHalfWidth() {
    const radii = getRadii();
    const r0 = radii[0] || 20;
    const r1 = radii[1] || r0 * 1.3;
    // Generous throat width so even merged level-2 objects and PNG cutouts pass effortlessly without jamming
    return Math.max(64, Math.min(96, Math.round(Math.max(r0 * 2.1, r1 * 1.6) + 22)));
  }

  // Returns clockwise polyline points from right neck (CX + PW, neckY) around the vessel to left neck (CX - PW, neckY)
  function getVesselGeometry(type, pw) {
    const pts = [];
    let neckY = CY - R;

    if (type === 'flask') {
      neckY = 258;
      const rightEdge = [
        { x: CX + pw, y: neckY },
        { x: CX + pw + 6, y: 288 },
        { x: CX + 174, y: 556 }
      ];
      for (let i = 0; i <= 10; i++) {
        const a = -0.25 + (i / 10) * (Math.PI / 2 + 0.25);
        rightEdge.push({ x: CX + 142 + Math.cos(a) * 34, y: 592 + Math.sin(a) * 34 });
      }
      const leftArc = [];
      for (let i = 0; i <= 10; i++) {
        const a = Math.PI / 2 + (i / 10) * (Math.PI / 2 + 0.25);
        leftArc.push({ x: CX - 142 + Math.cos(a) * 34, y: 592 + Math.sin(a) * 34 });
      }
      pts.push(...rightEdge, ...leftArc, { x: CX - 174, y: 556 }, { x: CX - pw - 6, y: 288 }, { x: CX - pw, y: neckY });
      return { pts, neckY, pw, accentTint: 'rgba(110, 225, 200, 0.08)', strokeColor: 'rgba(175, 240, 235, 0.62)' };
    }

    if (type === 'hourglass') {
      neckY = 256;
      const waistHalf = Math.max(92, Math.min(116, pw + 26));
      const rightSide = [];
      const steps = 38;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const y = neckY + u * (624 - neckY);
        let halfW;
        if (u < 0.08) {
          const k = u / 0.08;
          halfW = pw + (156 - pw) * Math.sin(k * Math.PI * 0.5);
        } else if (u < 0.88) {
          const wPhase = ((u - 0.08) / 0.80) * Math.PI * 2;
          const mid = (168 + waistHalf) / 2;
          const amp = (168 - waistHalf) / 2;
          halfW = mid + amp * Math.cos(wPhase);
        } else {
          const k = (u - 0.88) / 0.12;
          halfW = 168 * Math.cos(k * Math.PI * 0.5);
        }
        rightSide.push({ x: CX + halfW, y });
      }
      const leftSide = rightSide
        .slice(0, -1)
        .reverse()
        .map((p) => ({ x: 2 * CX - p.x, y: p.y }));
      pts.push(...rightSide, ...leftSide);
      return { pts, neckY, pw, accentTint: 'rgba(255, 210, 140, 0.07)', strokeColor: 'rgba(245, 225, 185, 0.60)' };
    }

    if (type === 'hexagon') {
      neckY = 264;
      const topShoulder = Math.max(pw + 18, 114);
      pts.push(
        { x: CX + pw, y: neckY },
        { x: CX + topShoulder, y: neckY },
        { x: CX + 184, y: 446 },
        { x: CX + 108, y: 626 },
        { x: CX - 108, y: 626 },
        { x: CX - 184, y: 446 },
        { x: CX - topShoulder, y: neckY },
        { x: CX - pw, y: neckY }
      );
      return { pts, neckY, pw, accentTint: 'rgba(130, 210, 255, 0.08)', strokeColor: 'rgba(180, 232, 255, 0.66)' };
    }

    if (type === 'heart') {
      const sx = 11.4;
      const sy = 11.5;
      const cyHeart = 426;
      const ratio = Math.min(0.92, pw / (16 * sx));
      const tStart = Math.asin(Math.cbrt(ratio));
      const steps = 76;
      for (let i = 0; i <= steps; i++) {
        const t = tStart + (i / steps) * (2 * Math.PI - 2 * tStart);
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        pts.push({ x: CX + hx * sx, y: cyHeart + hy * sy });
      }
      neckY = pts[0].y;
      return { pts, neckY, pw, accentTint: 'rgba(255, 130, 165, 0.10)', strokeColor: 'rgba(255, 190, 212, 0.66)' };
    }

    // Default: 'classic' round apothecary Glass Jar
    const gapA = Math.asin(Math.min(0.85, pw / R));
    const startA = -Math.PI / 2 + gapA;
    const endA = 1.5 * Math.PI - gapA;
    const steps = 84;
    for (let i = 0; i <= steps; i++) {
      const a = startA + (i / steps) * (endA - startA);
      pts.push({ x: CX + R * Math.cos(a), y: CY + R * Math.sin(a) });
    }
    neckY = CY - Math.sqrt(Math.max(100, R * R - pw * pw));
    return { pts, neckY, pw, accentTint: 'rgba(110, 175, 255, 0.05)', strokeColor: 'rgba(190, 228, 255, 0.58)' };
  }

  function buildPhysicsWorld() {
    clearCompletionTimer();
    objs.clear();
    particles.length = 0;
    finalState = null;
    lastSpawnTime = 0;
    blockedSince = 0;
    accumulator = 0;

    const gravityY = 0.40 * state.fallSpeed;
    engine = Engine.create({ gravity: { x: 0, y: gravityY } });
    world = engine.world;

    const pw = getDynamicPipeHalfWidth();
    const geom = getVesselGeometry(state.vesselType, pw);
    const walls = [];
    const T = 26;

    // Build watertight static wall segments along the clockwise vessel polyline
    for (let i = 0; i < geom.pts.length - 1; i++) {
      const p1 = geom.pts[i];
      const p2 = geom.pts[i + 1];
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const len = Math.hypot(dx, dy);
      if (len < 1) continue;

      const nx = dy / len;
      const ny = -dx / len;
      const midX = (p1.x + p2.x) / 2 + nx * (T / 2);
      const midY = (p1.y + p2.y) / 2 + ny * (T / 2);
      const angle = Math.atan2(dy, dx);

      walls.push(
        Bodies.rectangle(midX, midY, len + 10, T, {
          isStatic: true,
          angle,
          friction: 0.06,
          restitution: state.bounceRate
        })
      );
    }

    // Top feeding pipe walls ending cleanly flush at geom.neckY (zero inward lip!) with ultra-low friction
    const pipeBot = geom.neckY;
    const pipeLen = Math.max(24, pipeBot - PIPE_TOP);
    [-1, 1].forEach((side) => {
      walls.push(
        Bodies.rectangle(
          CX + side * (pw + 6),
          (PIPE_TOP + pipeBot) / 2,
          12,
          pipeLen,
          {
            isStatic: true,
            friction: 0.01,
            restitution: Math.min(0.85, state.bounceRate)
          }
        )
      );
    });

    Composite.add(world, walls);

    Events.on(engine, 'beforeUpdate', () => {
      const MAX_SPEED = 15.5;
      objs.forEach((b) => {
        const vx = b.velocity.x;
        const vy = b.velocity.y;
        const spdSq = vx * vx + vy * vy;
        if (spdSq > MAX_SPEED * MAX_SPEED) {
          const factor = MAX_SPEED / Math.sqrt(spdSq);
          Body.setVelocity(b, { x: vx * factor, y: vy * factor });
        }
        if (b.position.y < PIPE_TOP + 8 && b.velocity.y < 0) {
          Body.setVelocity(b, { x: b.velocity.x * 0.7, y: Math.abs(b.velocity.y) * 0.45 });
        }
      });
    });

    const mergedThisStep = new Set();
    Events.on(engine, 'collisionStart', (ev) => {
      if (finalState || state.stagePhase !== 'running') return;
      const targetFinalLevel = state.objectCount - 1;

      for (const pair of ev.pairs) {
        const a = pair.bodyA.parent || pair.bodyA;
        const b = pair.bodyB.parent || pair.bodyB;
        if (
          a === b ||
          !objs.has(a) ||
          !objs.has(b) ||
          a.level !== b.level ||
          mergedThisStep.has(a) ||
          mergedThisStep.has(b)
        ) {
          continue;
        }

        mergedThisStep.add(a);
        mergedThisStep.add(b);

        const lv = a.level;
        const mx = (a.position.x + b.position.x) / 2;
        const my = (a.position.y + b.position.y) / 2;

        Composite.remove(world, a);
        Composite.remove(world, b);
        objs.delete(a);
        objs.delete(b);

        const nextLevel = lv + 1;
        const isFinalMerge = nextLevel === targetFinalLevel;
        const semitone = getSemitoneForMerge(lv, state.objectCount);

        playMergeSound(semitone, isFinalMerge);
        spawnMergeParticles(mx, my, nextLevel, isFinalMerge ? 22 : 10);

        const created = createObjectBody(nextLevel, mx, my, 0, true);
        if (isFinalMerge) {
          triggerFinalCelebration(created);
          break;
        }
      }
      mergedThisStep.clear();
    });
  }

  function createObjectBody(level, x, y, vy, withPop) {
    const radii = getRadii();
    const radius = radii[level];
    const slot = state.slots[level];
    const physOpts = {
      restitution: state.bounceRate,
      friction: 0.16,
      frictionAir: 0.002,
      density: 0.0012
    };

    let body = null;
    if (slot && slot.isCutout && slot.cutout && slot.cutout.unitHull.length >= 3) {
      const scaledVerts = slot.cutout.unitHull.map((v) => ({
        x: v.x * radius,
        y: v.y * radius
      }));
      body = Bodies.fromVertices(x, y, [scaledVerts], physOpts);
    }

    if (!body) {
      body = Bodies.circle(x, y, radius, physOpts);
    }

    body.level = level;
    body.born = withPop ? performance.now() : -1e9;
    Body.setVelocity(body, { x: 0, y: vy || 0 });
    Composite.add(world, body);
    objs.add(body);
    return body;
  }

  function spawnMergeParticles(x, y, level, count) {
    const color = LEVEL_COLORS[level % LEVEL_COLORS.length];
    const radii = getRadii();
    const baseR = radii[level] || 24;
    const now = performance.now();

    particles.push({
      kind: 'ring',
      x,
      y,
      r0: baseR * 0.7,
      r1: baseR * 1.65,
      color,
      born: now,
      duration: 380
    });

    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const spd = 1.2 + Math.random() * 2.6;
      particles.push({
        kind: 'dot',
        x: x + Math.cos(ang) * (baseR * 0.4),
        y: y + Math.sin(ang) * (baseR * 0.4),
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 2.2 + Math.random() * 2.4,
        color,
        born: now,
        duration: 420 + Math.random() * 140
      });
    }
  }

  function triggerFinalCelebration(finalBody) {
    state.stagePhase = 'final';
    finalState = {
      t0: performance.now(),
      body: finalBody,
      x0: finalBody.position.x,
      y0: finalBody.position.y,
      a0: finalBody.angle
    };
    Composite.remove(world, finalBody);

    clearCompletionTimer();
    postCompleteTimer = setTimeout(async () => {
      if (state.screen === 'stage' && state.stagePhase === 'final') {
        await finalizeCanvasRecording();
        state.stagePhase = 'completed';
        dom.completeDock.classList.remove('hidden');
      }
    }, 3000);
  }

  function trySpawnDrop(now) {
    if (finalState || state.stagePhase !== 'running') return;

    const spawnPerSec = 1.5 * Math.pow(state.fallSpeed, 0.55);
    const intervalMs = 1000 / spawnPerSec;
    if (now - lastSpawnTime < intervalMs) return;

    const radii = getRadii();
    const r0 = radii[0];
    const pw = getDynamicPipeHalfWidth();
    const maxJitter = Math.max(2, Math.min(18, pw - r0 - 10));
    const spawnX = CX + (Math.random() * 2 - 1) * maxJitter;
    const spawnY = PIPE_TOP + Math.max(24, r0 + 4);

    let pipeBlocked = false;
    for (const o of objs) {
      const dx = o.position.x - spawnX;
      const dy = o.position.y - spawnY;
      const minClear = (r0 + (radii[o.level] || r0)) * 1.12 + 4;
      if (dx * dx + dy * dy < minClear * minClear) {
        pipeBlocked = true;
        break;
      }
    }

    if (pipeBlocked) {
      if (!blockedSince) blockedSince = now;
      if (now - blockedSince > 1100) {
        blockedSince = now;
        objs.forEach((o) => {
          const inNeck = o.position.y < CY - R + 55;
          Body.setVelocity(o, {
            x: o.velocity.x + (Math.random() * 2 - 1) * 2.2,
            y: inNeck ? Math.max(2.6, o.velocity.y + 2.4) : o.velocity.y - (1.0 + Math.random() * 1.4)
          });
        });
      }
      return;
    }

    blockedSince = 0;
    lastSpawnTime = now;

    const dropVy = 1.0 * Math.sqrt(state.fallSpeed);
    const ball = createObjectBody(0, spawnX, spawnY, dropVy, false);
    Body.setVelocity(ball, {
      x: (Math.random() * 2 - 1) * 1.5,
      y: dropVy
    });
    Body.setAngularVelocity(ball, (Math.random() * 2 - 1) * 0.1);
  }

  // --------------------------------------------------------------------------
  // 10. CANVAS RENDERING (5 Glass Vessel Shapes, PNG Cutouts, Orbs, Finale)
  // --------------------------------------------------------------------------
  function drawGlassJar(alpha, now) {
    if (alpha <= 0.005) return;
    const pw = getDynamicPipeHalfWidth();
    const geom = getVesselGeometry(state.vesselType, pw);

    ctx.save();
    ctx.globalAlpha = alpha;

    // Floating ambient light motes inside glass
    ambientMotes.forEach((m) => {
      const a = m.angle + now * m.speed;
      const mx = CX + Math.cos(a) * (m.dist * 0.85);
      const my = CY + Math.sin(a * 1.3) * (m.dist * 0.78);
      ctx.beginPath();
      ctx.arc(mx, my, m.size, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(200, 232, 255, 0.11)';
      ctx.fill();
    });

    // Translucent glass vessel interior fill
    const g = ctx.createRadialGradient(CX - 60, CY - 80, 20, CX, CY, R + 12);
    g.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
    g.addColorStop(1, geom.accentTint);

    ctx.beginPath();
    ctx.moveTo(CX - pw, PIPE_TOP);
    ctx.lineTo(CX + pw, PIPE_TOP);
    for (let i = 0; i < geom.pts.length; i++) {
      ctx.lineTo(geom.pts[i].x, geom.pts[i].y);
    }
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();

    // Outer glass rim along exact physics contour
    ctx.lineWidth = 6;
    ctx.strokeStyle = geom.strokeColor;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i < geom.pts.length; i++) {
      if (i === 0) ctx.moveTo(geom.pts[i].x, geom.pts[i].y);
      else ctx.lineTo(geom.pts[i].x, geom.pts[i].y);
    }
    ctx.stroke();

    // Top feeding pipe walls
    ctx.lineWidth = 6;
    [-1, 1].forEach((side) => {
      ctx.beginPath();
      ctx.moveTo(CX + side * pw, PIPE_TOP);
      ctx.lineTo(CX + side * pw, geom.neckY + 2);
      ctx.stroke();
    });

    // Pipe lip ring
    ctx.lineWidth = 8;
    ctx.strokeStyle = 'rgba(220, 240, 255, 0.78)';
    ctx.beginPath();
    ctx.moveTo(CX - pw - 9, PIPE_TOP);
    ctx.lineTo(CX + pw + 9, PIPE_TOP);
    ctx.stroke();

    // Subtle specular glass highlight tailored to vessel silhouette
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
    if (state.vesselType === 'classic') {
      ctx.beginPath();
      ctx.arc(CX, CY, R - 14, Math.PI * 0.62, Math.PI * 0.88);
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.beginPath();
      ctx.arc(CX, CY, R - 14, -Math.PI * 0.25, -Math.PI * 0.1);
      ctx.stroke();
    } else if (state.vesselType === 'flask') {
      ctx.beginPath();
      ctx.moveTo(CX - pw - 16, 330);
      ctx.lineTo(CX - 150, 540);
      ctx.stroke();
    } else if (state.vesselType === 'hexagon') {
      ctx.beginPath();
      ctx.moveTo(CX - 162, 446);
      ctx.lineTo(CX - 98, 606);
      ctx.stroke();
    } else if (state.vesselType === 'heart') {
      ctx.beginPath();
      ctx.arc(CX - 86, 384, 52, Math.PI * 0.85, Math.PI * 1.28);
      ctx.stroke();
    } else if (state.vesselType === 'hourglass') {
      ctx.beginPath();
      ctx.arc(CX - 85, 550, 56, Math.PI * 0.68, Math.PI * 1.05);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawSceneObject(x, y, angle, r, level, alpha) {
    if (alpha <= 0.005 || r <= 0.5) return;
    const slot = state.slots[level];

    if (slot && slot.status === 'ready' && slot.isCutout && slot.cutout) {
      const dr = slot.cutout.drawRect;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.shadowColor = 'rgba(0, 0, 0, 0.34)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 2;
      ctx.drawImage(slot.cutout.canvas, dr.x * r, dr.y * r, dr.w * r, dr.h * r);
      ctx.restore();
      return;
    }

    const baseColor = LEVEL_COLORS[level % LEVEL_COLORS.length];
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(angle);

    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = baseColor;
    ctx.fill();

    const im = slot && slot.img;
    const hasPhoto = slot && slot.status === 'ready' && im && im.complete && im.naturalWidth > 0;

    if (hasPhoto) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.clip();
      const k = Math.max((2 * r) / im.naturalWidth, (2 * r) / im.naturalHeight);
      const dw = im.naturalWidth * k;
      const dh = im.naturalHeight * k;
      ctx.drawImage(im, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
    } else {
      const shade = ctx.createRadialGradient(-r * 0.32, -r * 0.35, r * 0.08, 0, 0, r);
      shade.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
      shade.addColorStop(0.45, 'rgba(255, 255, 255, 0.06)');
      shade.addColorStop(1, 'rgba(0, 0, 0, 0.24)');
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = shade;
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
      ctx.font = `700 ${Math.max(10, Math.round(r * 0.82))}px Fredoka, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${level + 1}`, 0, r * 0.04);
    }

    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  function drawParticles(now) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      const tNorm = (now - p.born) / p.duration;
      if (tNorm >= 1) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      if (p.kind === 'ring') {
        const ease = 1 - Math.pow(1 - tNorm, 3);
        const curR = p.r0 + (p.r1 - p.r0) * ease;
        ctx.globalAlpha = (1 - tNorm) * 0.55;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2.5 * (1 - tNorm * 0.6);
        ctx.beginPath();
        ctx.arc(p.x, p.y, curR, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        p.x += p.vx;
        p.y += p.vy;
        ctx.globalAlpha = (1 - tNorm) * 0.85;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - tNorm * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function renderFrame(now) {
    requestAnimationFrame(renderFrame);

    if (state.screen !== 'stage') {
      lastFrameTime = now;
      return;
    }

    const dt = Math.min(now - lastFrameTime, 50);
    lastFrameTime = now;

    if (state.stagePhase === 'running' && !finalState && engine) {
      trySpawnDrop(now);
      accumulator += dt;
      const STEP = 1000 / 60;
      while (accumulator >= STEP) {
        Engine.update(engine, STEP);
        accumulator -= STEP;
      }
    }

    const sx = dom.canvas.width / W;
    const sy = dom.canvas.height / H;
    ctx.setTransform(sx, 0, 0, sy, 0, 0);

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#131f33');
    bg.addColorStop(1, '#090e18');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const radii = getRadii();

    if (!finalState) {
      drawGlassJar(1, now);
      objs.forEach((o) => {
        const age = (now - o.born) / 300;
        const popScale =
          age >= 1
            ? 1
            : 0.6 + 0.4 * (1 - Math.pow(1 - Math.max(0, age), 3)) + 0.15 * Math.sin(Math.max(0, age) * Math.PI);
        drawSceneObject(o.position.x, o.position.y, o.angle, radii[o.level] * popScale, o.level, 1);
      });
      drawParticles(now);
    } else {
      const f = finalState;
      const tNorm = Math.min((now - f.t0) / 1400, 1);
      const ease = 1 - Math.pow(1 - tNorm, 3);

      drawGlassJar(1 - ease, now);
      objs.forEach((o) => {
        if (o !== f.body) {
          drawSceneObject(o.position.x, o.position.y, o.angle, radii[o.level], o.level, 1 - ease);
        }
      });
      drawParticles(now);

      const finalLevel = state.objectCount - 1;
      const startR = radii[finalLevel];
      const targetR = Math.min(W * 0.36, 138);
      const curR = startR + (targetR - startR) * ease;
      const targetX = W / 2;
      const targetY = H / 2 - 30;

      const cx = f.x0 + (targetX - f.x0) * ease;
      const cy = f.y0 + (targetY - f.y0) * ease;

      ctx.save();
      const pulse = 1 + 0.04 * Math.sin(now * 0.004);
      const halo = ctx.createRadialGradient(cx, cy, curR * 0.5, cx, cy, curR * 1.5 * pulse);
      halo.addColorStop(0, 'rgba(255, 220, 150, 0.26)');
      halo.addColorStop(1, 'rgba(255, 220, 150, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, curR * 1.5 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      drawSceneObject(cx, cy, f.a0 * (1 - ease), curR, finalLevel, 1);
    }

    pushRecordedCanvasFrame(now);
  }

  // --------------------------------------------------------------------------
  // 11. SCREEN NAVIGATION & EVENT BINDINGS
  // --------------------------------------------------------------------------
  async function enterStageWaiting() {
    stopAllSounds();
    clearCompletionTimer();
    await cancelCanvasRecording();
    revokePreviousVideo();

    state.screen = 'stage';
    state.stagePhase = 'waiting';

    dom.setupScreen.classList.add('hidden');
    dom.stageScreen.classList.remove('hidden');
    dom.prestartOverlay.classList.remove('hidden');
    dom.completeDock.classList.add('hidden');
    updateRecordToggleUI();

    resizeStage();
    buildPhysicsWorld();
  }

  async function startAnimationRun() {
    ensureAudioUnlocked();
    stopAllSounds();
    clearCompletionTimer();
    await cancelCanvasRecording();

    buildPhysicsWorld();
    state.stagePhase = 'running';
    lastFrameTime = performance.now();
    lastSpawnTime = 0;

    dom.prestartOverlay.classList.add('hidden');
    dom.completeDock.classList.add('hidden');

    if (state.recordOnStart) {
      await startCanvasRecording();
    }
  }

  async function returnToMainMenu() {
    stopAllSounds();
    clearCompletionTimer();
    await cancelCanvasRecording();

    state.screen = 'menu';
    state.stagePhase = 'waiting';
    finalState = null;
    objs.clear();

    dom.stageScreen.classList.add('hidden');
    dom.completeDock.classList.add('hidden');
    dom.setupScreen.classList.remove('hidden');
    drawWaveformTrimmer();
  }

  async function applyCustomAudioSource(sourceType, src, fileName = '', urlText = '') {
    state.sound.sourceType = sourceType;
    state.sound.src = src;
    state.sound.fileName = fileName;
    state.sound.urlText = urlText;
    state.sound.decodedBuffer = null;
    state.sound.duration = 0;
    state.sound.trimStart = 0;
    state.sound.trimEnd = 0;
    state.sound.peaks = [];
    updateSoundBadge();

    if (sourceType !== 'default' && src) {
      const buf = await decodeAudioDataFromUrl(src);
      if (state.sound.src !== src) return;
      if (buf) {
        state.sound.decodedBuffer = buf;
        state.sound.duration = buf.duration;
        state.sound.trimStart = 0;
        // Default slice: full audio if <= 1.2s, or first 0.8s snippet ready to trim!
        state.sound.trimEnd = buf.duration <= 1.5 ? buf.duration : Math.min(buf.duration, 0.8);
        state.sound.peaks = extractWaveformPeaks(buf, 140);
        updateSoundBadge();
      }
    }
  }

  // Language buttons
  dom.langTrBtn.addEventListener('click', () => applyLanguage('tr'));
  dom.langEnBtn.addEventListener('click', () => applyLanguage('en'));

  // Physics sliders
  dom.fallSpeedSlider.addEventListener('input', () => {
    state.fallSpeed = parseFloat(dom.fallSpeedSlider.value) || 1.0;
    updatePhysicsReadouts();
  });

  dom.bounceRateSlider.addEventListener('input', () => {
    state.bounceRate = parseFloat(dom.bounceRateSlider.value) || 1.2;
    updatePhysicsReadouts();
  });

  // Fanus Vessel Type Selector
  if (dom.vesselGrid) {
    dom.vesselGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.vessel-card');
      if (!card || !card.dataset.vessel) return;
      state.vesselType = card.dataset.vessel;
      dom.vesselGrid.querySelectorAll('.vessel-card').forEach((btn) => {
        const isSelected = btn.dataset.vessel === state.vesselType;
        btn.classList.toggle('active', isSelected);
        btn.setAttribute('aria-checked', String(isSelected));
      });
    });
  }

  // Keep Ratio checkbox & Reset Sizes button
  if (dom.keepRatioCheckbox) {
    dom.keepRatioCheckbox.addEventListener('change', () => {
      state.keepRatio = dom.keepRatioCheckbox.checked;
    });
  }

  if (dom.resetSizesBtn) {
    dom.resetSizesBtn.addEventListener('click', () => {
      resetRadiiForCount();
      syncAllSizeSlidersUI();
    });
  }

  // Object count stepper
  dom.objectCountDec.addEventListener('click', () => {
    if (state.objectCount > MIN_OBJECTS) {
      state.objectCount -= 1;
      resetRadiiForCount();
      renderObjectsList();
    }
  });

  dom.objectCountInc.addEventListener('click', () => {
    if (state.objectCount < MAX_OBJECTS) {
      state.objectCount += 1;
      resetRadiiForCount();
      renderObjectsList();
    }
  });

  // Bulk photo upload
  dom.bulkPhotoInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    if (files.length > state.objectCount && files.length <= MAX_OBJECTS) {
      state.objectCount = Math.max(MIN_OBJECTS, Math.min(MAX_OBJECTS, files.length));
      resetRadiiForCount();
      renderObjectsList();
    }

    const limit = Math.min(files.length, state.objectCount);
    for (let i = 0; i < limit; i++) {
      const slot = state.slots[i];
      if (slot.objectUrl) URL.revokeObjectURL(slot.objectUrl);
      const objUrl = URL.createObjectURL(files[i]);
      slot.objectUrl = objUrl;
      slot.sourceType = 'file';
      slot.fileName = files[i].name;
      slot.urlText = '';
      slot.src = objUrl;
      const urlInp = document.getElementById(`obj-url-input-${i}`);
      if (urlInp) urlInp.value = '';
      loadSlotImage(i, objUrl);
    }
    dom.bulkPhotoInput.value = '';
  });

  // Direct Microphone Voice/Sound Recording (Mobile iOS/Android & Desktop -> Sample Trimmer)
  let micRec = null;

  function showMicError(msg) {
    if (!dom.micErrorMsg) return;
    if (!msg) {
      dom.micErrorMsg.textContent = '';
      dom.micErrorMsg.classList.add('hidden');
    } else {
      dom.micErrorMsg.textContent = msg;
      dom.micErrorMsg.classList.remove('hidden');
    }
  }

  function resetMicButtonUI() {
    if (!dom.recordSoundBtn || !dom.recordSoundLabel) return;
    dom.recordSoundBtn.classList.remove('recording');
    dom.recordSoundLabel.textContent = t('recordMicBtn');
  }

  function stopMicRecording() {
    if (!micRec) return;
    const active = micRec;
    micRec = null;
    if (active.timerId) clearInterval(active.timerId);
    if (active.maxTimeoutId) clearTimeout(active.maxTimeoutId);
    try {
      if (active.mr && active.mr.state !== 'inactive') {
        active.mr.stop();
      }
    } catch (_) {}
    resetMicButtonUI();
  }

  async function toggleMicRecording() {
    showMicError('');
    if (micRec) {
      stopMicRecording();
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      showMicError(t('micErrorNoSupport'));
      return;
    }

    try {
      ensureAudioUnlocked();
      stopAllSounds();
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: true
        }
      });

      let mimeType = '';
      const audioCandidates = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus'];
      for (const m of audioCandidates) {
        if (MediaRecorder.isTypeSupported(m)) {
          mimeType = m;
          break;
        }
      }

      const mr = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      const chunks = [];
      const startedAt = performance.now();

      mr.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      mr.onstop = async () => {
        stream.getTracks().forEach((trk) => trk.stop());
        if (!chunks.length) return;
        const blob = new Blob(chunks, { type: mimeType || mr.mimeType || 'audio/webm' });
        if (blob.size === 0) return;

        if (state.sound.objectUrl) URL.revokeObjectURL(state.sound.objectUrl);
        const objUrl = URL.createObjectURL(blob);
        state.sound.objectUrl = objUrl;
        dom.soundUrlInput.value = '';
        await applyCustomAudioSource('file', objUrl, t('micRecordingName'), '');
      };

      mr.start(150);

      dom.recordSoundBtn.classList.add('recording');
      dom.recordSoundLabel.textContent = `${t('stopMicBtn')} (0.0s)`;

      const timerId = setInterval(() => {
        if (!micRec) return;
        const sec = ((performance.now() - startedAt) / 1000).toFixed(1);
        dom.recordSoundLabel.textContent = `${t('stopMicBtn')} (${sec}s)`;
      }, 100);

      // Auto-stop at 15 seconds so short mobile samples stay snappy
      const maxTimeoutId = setTimeout(() => {
        stopMicRecording();
      }, 15000);

      micRec = { mr, stream, timerId, maxTimeoutId };
    } catch (_) {
      showMicError(t('micErrorDenied'));
      resetMicButtonUI();
    }
  }

  if (dom.recordSoundBtn) {
    dom.recordSoundBtn.addEventListener('click', toggleMicRecording);
  }

  // Sound upload, URL, clear, and sample trimmer events
  dom.soundFileInput.addEventListener('change', async (e) => {
    showMicError('');
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (state.sound.objectUrl) URL.revokeObjectURL(state.sound.objectUrl);
    const objUrl = URL.createObjectURL(file);
    state.sound.objectUrl = objUrl;
    dom.soundUrlInput.value = '';
    await applyCustomAudioSource('file', objUrl, file.name, '');
    dom.soundFileInput.value = '';
  });

  let soundUrlDebounce = null;
  const commitSoundUrl = async () => {
    if (soundUrlDebounce) {
      clearTimeout(soundUrlDebounce);
      soundUrlDebounce = null;
    }
    const val = dom.soundUrlInput.value.trim();
    if (state.sound.sourceType === 'url' && state.sound.urlText === val) return;
    if (state.sound.objectUrl) {
      URL.revokeObjectURL(state.sound.objectUrl);
      state.sound.objectUrl = '';
    }
    if (!val) {
      await applyCustomAudioSource('default', DEFAULT_BUBBLE_WAV_URI, '', '');
    } else {
      await applyCustomAudioSource('url', val, '', val);
    }
  };

  dom.soundUrlInput.addEventListener('input', () => {
    if (soundUrlDebounce) clearTimeout(soundUrlDebounce);
    soundUrlDebounce = setTimeout(commitSoundUrl, 450);
  });
  dom.soundUrlInput.addEventListener('change', commitSoundUrl);

  dom.clearSoundBtn.addEventListener('click', () => {
    if (soundUrlDebounce) clearTimeout(soundUrlDebounce);
    if (state.sound.objectUrl) {
      URL.revokeObjectURL(state.sound.objectUrl);
      state.sound.objectUrl = '';
    }
    dom.soundUrlInput.value = '';
    applyCustomAudioSource('default', DEFAULT_BUBBLE_WAV_URI, '', '');
  });

  dom.trimStartSlider.addEventListener('input', () => {
    const val = parseFloat(dom.trimStartSlider.value) || 0;
    state.sound.trimStart = Math.max(0, Math.min(val, state.sound.trimEnd - 0.06));
    updateTrimmerControlsUI();
  });

  dom.trimEndSlider.addEventListener('input', () => {
    const val = parseFloat(dom.trimEndSlider.value) || state.sound.duration;
    state.sound.trimEnd = Math.min(state.sound.duration, Math.max(val, state.sound.trimStart + 0.06));
    updateTrimmerControlsUI();
  });

  dom.trimPreviewBtn.addEventListener('click', () => {
    ensureAudioUnlocked();
    stopAllSounds();
    const sliceDur = Math.max(0.05, state.sound.trimEnd - state.sound.trimStart);
    state.sound.previewPlayhead = { startedAt: performance.now(), dur: sliceDur };
    playSingleVoice(0, false);
    drawWaveformTrimmer();
  });

  dom.trimResetBtn.addEventListener('click', () => {
    if (!state.sound.decodedBuffer) return;
    state.sound.trimStart = 0;
    state.sound.trimEnd = state.sound.duration;
    updateTrimmerControlsUI();
  });

  dom.testSoundBtn.addEventListener('click', () => {
    ensureAudioUnlocked();
    const demoPitches = [6, 1, -4, -10];
    const semi = demoPitches[state.testPitchIdx % demoPitches.length];
    state.testPitchIdx += 1;
    playMergeSound(semi, false);
  });

  dom.recordToggleBtn.addEventListener('click', () => {
    state.recordOnStart = !state.recordOnStart;
    updateRecordToggleUI();
  });

  dom.downloadVideoBtn.addEventListener('click', () => {
    triggerVideoDownload(state.lastRecordedVideo, true);
  });

  dom.nextToStageBtn.addEventListener('click', enterStageWaiting);
  dom.startAnimBtn.addEventListener('click', startAnimationRun);
  dom.replayAnimBtn.addEventListener('click', startAnimationRun);
  dom.backToMenuBtn.addEventListener('click', returnToMainMenu);
  dom.cornerBackBtn.addEventListener('click', returnToMainMenu);

  window.addEventListener('pointerdown', ensureAudioUnlocked, { once: true });

  // PWA Service Worker & Install Prompt
  let deferredInstallPrompt = null;
  const installBtn = document.getElementById('pwa-install-btn');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installBtn) installBtn.classList.remove('hidden');
  });

  if (installBtn) {
    installBtn.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      try {
        await deferredInstallPrompt.userChoice;
      } catch (_) {}
      deferredInstallPrompt = null;
      installBtn.classList.add('hidden');
    });
  }

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (installBtn) installBtn.classList.add('hidden');
  });

  if ('serviceWorker' in navigator && /^https?:$/i.test(window.location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  applyLanguage('tr');
  requestAnimationFrame(renderFrame);
})();
