import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, Play, Pause, RotateCcw, Volume2, VolumeX, ArrowUpRight, CheckCircle2 } from 'lucide-react';

// High-impact cinematic launch film (~22.5s total)
const SHOTS = [
  { id: 'ksa', chapter: 'ksa', duration: 2500, type: 'ksa', tagAr: 'المملكة العربية السعودية', tagEn: 'KINGDOM OF SAUDI ARABIA', kineticAr: 'رؤية وطن', kineticEn: 'VISION 2030', subAr: 'تصنع المستقبل العمراني', subEn: 'Shaping Tomorrow’s Skyline', sfx: 'boom' },
  { id: 'riyadh', chapter: 'riyadh', duration: 2600, type: 'riyadh', src: '/images/riyadh_drone.jpg', tagAr: '24.7136° N  •  46.6753° E', tagEn: '24.7136° N  •  46.6753° E', kineticAr: 'الرياض', kineticEn: 'RIYADH', subAr: 'تصوير جوي • قلب النهضة الحديثة', subEn: 'Aerial View • Heart of Modern Growth', sfx: 'whoosh' },
  { id: 'row', chapter: 'villas', duration: 1900, type: 'photo', src: '/images/hero_villas.webp', motion: 'zoom-in', tagAr: 'حي السويدي الغربي', tagEn: 'AL-SUWAIDI AL-GHARBI', kineticAr: 'هتاف للفلل', kineticEn: 'HETTAF VILLAS', subAr: 'واجهات حجرية • مجتمع عصري متكامل', subEn: 'Stone Facades • Contemporary Community', sfx: 'hit' },
  { id: 'v3-ext', chapter: 'villas', duration: 1600, type: 'photo', src: '/images/projects/villa3/cover.webp', motion: 'pan-left', tagAr: 'نموذج 03 • مدخلان مستقلان', tagEn: 'MODEL 03 • DUAL ENTRY', kineticAr: 'فيلا 3', kineticEn: 'VILLA 3', subAr: '4 غرف نوم • صالة روف • سكاي تيراس', subEn: '4 Beds • Roof Lounge • Sky Terrace', sfx: 'hit' },
  { id: 'v2-ext', chapter: 'villas', duration: 1500, type: 'photo', src: '/images/projects/villa2/cover.webp', motion: 'zoom-out', tagAr: 'نموذج 02 • واجهة حجرية', tagEn: 'MODEL 02 • STONE FACADE', kineticAr: 'فيلا 2', kineticEn: 'VILLA 2', subAr: 'فناء خاص • أبواب زجاجية بانورامية', subEn: 'Private Patio • Full Glass Doors', sfx: 'hit' },
  { id: 'v1-ext', chapter: 'villas', duration: 1500, type: 'photo', src: '/images/projects/villa1/cover.webp', motion: 'pan-right', tagAr: 'نموذج 01 • تصميم معاصر', tagEn: 'MODEL 01 • MODERN DESIGN', kineticAr: 'فيلا 1', kineticEn: 'VILLA 1', subAr: 'ممر جانبي زجاجي • صالتان متصلتان', subEn: 'Glass Walkway • Dual Living Halls', sfx: 'hit' },
  { id: 'stairs', chapter: 'details', duration: 1150, type: 'montage', src: '/images/projects/villa3/02_staircase.webp', motion: 'tilt-up', kineticAr: 'إتقان', kineticEn: 'CRAFT', subAr: 'درج رخامي • درابزين زجاجي شفاف', subEn: 'Marble Stairs • Frameless Glass', sfx: 'soft' },
  { id: 'patio', chapter: 'details', duration: 1150, type: 'montage', src: '/images/projects/villa2/04_patio_doors.webp', motion: 'zoom-in', kineticAr: 'اتساع', kineticEn: 'SPACE', subAr: 'أبواب منزلقة تفتح على الفناء', subEn: 'Sliding Doors Opening to Patio', sfx: 'soft' },
  { id: 'corner', chapter: 'details', duration: 1150, type: 'montage', src: '/images/projects/villa3/05_bedroom1_corner.webp', motion: 'pan-left', kineticAr: 'إشراقة', kineticEn: 'LIGHT', subAr: 'نوافذ زاوية بانورامية طبيعية', subEn: 'Panoramic Corner Daylight', sfx: 'soft' },
  { id: 'bath', chapter: 'details', duration: 1150, type: 'montage', src: '/images/projects/villa3/06_marble_vanity.webp', motion: 'zoom-out', kineticAr: 'تفاصيل', kineticEn: 'DETAILS', subAr: 'مغاسل رخامية معلقة • تشطيبات فاخرة', subEn: 'Suspended Marble • Refined Finishes', sfx: 'soft' },
  { id: 'terrace', chapter: 'details', duration: 2200, type: 'photo', src: '/images/projects/villa3/11_sky_terrace.webp', motion: 'zoom-in-slow', certified: true, tagAr: 'جاهز للتسليم الفوري', tagEn: 'READY FOR HANDOVER', kineticAr: 'سكاي تيراس', kineticEn: 'SKY TERRACE', subAr: 'شهادة إشغال رسمية من أمانة منطقة الرياض', subEn: 'Officially Certified by Riyadh Municipality', sfx: 'riser' },
  { id: 'logo', chapter: 'finale', duration: 4100, type: 'logo', kineticAr: '', kineticEn: '', subAr: 'صروح ترتقي بالحياة.. واستثمارات تصنع الغد', subEn: 'Spaces Crafted for Life & Enduring Value', sfx: 'finale' },
];

const CHAPTERS = [
  { id: 'ksa', labelAr: 'المملكة', labelEn: 'KSA', targetShot: 0 },
  { id: 'riyadh', labelAr: 'الرياض', labelEn: 'Riyadh', targetShot: 1 },
  { id: 'villas', labelAr: 'الفلل', labelEn: 'Villas', targetShot: 2 },
  { id: 'details', labelAr: 'التفاصيل', labelEn: 'Details', targetShot: 6 },
  { id: 'finale', labelAr: 'هتاف', labelEn: 'Hettaf', targetShot: 11 },
];

const TOTAL_DURATION = SHOTS.reduce((a, b) => a + b.duration, 0);

function getShotStartMs(idx) {
  let ms = 0;
  for (let i = 0; i < idx; i++) ms += SHOTS[i].duration;
  return ms;
}

// Soft warm luxury ambient audio (gentle low-pass piano/pad chords, no harsh booms)
function useCinemaAudio() {
  const ctxRef = useRef(null);
  const mutedRef = useRef(false);

  const ensureCtx = useCallback(() => {
    try {
      if (!ctxRef.current) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctxRef.current = new AudioCtx();
      }
      if (ctxRef.current && ctxRef.current.state === 'suspended') {
        ctxRef.current.resume().catch(() => {});
      }
      return ctxRef.current;
    } catch {
      return null;
    }
  }, []);

  const playChord = useCallback((freqs, duration = 2.4, volume = 0.032) => {
    const ctx = ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(680, now);
    filter.connect(ctx.destination);

    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.06);
      gain.gain.setValueAtTime(0.0001, now + i * 0.06);
      gain.gain.linearRampToValueAtTime(volume, now + i * 0.06 + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + duration);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + duration + 0.1);
    });
  }, [ensureCtx]);

  const playSfx = useCallback((kind) => {
    if (mutedRef.current) return;
    // Warm pentatonic / maj7 luxury progression (Fmaj7 → Dm9 → Bbmaj7 → C6)
    if (kind === 'boom') {
      playChord([174.61, 220.0, 261.63, 329.63], 2.8, 0.03);
    } else if (kind === 'whoosh') {
      playChord([196.0, 246.94, 293.66, 369.99], 2.6, 0.026);
    } else if (kind === 'hit') {
      playChord([220.0, 261.63, 329.63], 1.7, 0.022);
    } else if (kind === 'soft') {
      playChord([261.63, 329.63], 1.1, 0.014);
    } else if (kind === 'riser') {
      playChord([146.83, 220.0, 261.63, 329.63], 2.4, 0.028);
    } else if (kind === 'finale') {
      playChord([174.61, 261.63, 329.63, 392.0, 440.0], 3.8, 0.032);
    }
  }, [playChord]);

  const setMuted = useCallback((m) => { mutedRef.current = m; }, []);
  const cleanup = useCallback(() => {
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
  }, []);

  return { playSfx, setMuted, cleanup };
}

export default function BrandFilmModal({ onClose, t, lang }) {
  const [elapsed, setElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [flashKey, setFlashKey] = useState(0);
  const [isClosing, setIsClosing] = useState(false);

  const lastShotRef = useRef(-1);
  const isAr = lang === 'ar';
  const { playSfx, setMuted, cleanup } = useCinemaAudio();

  const handleClose = useCallback(() => {
    if (isClosing) return;
    setIsPlaying(false);
    setIsClosing(true);
    setTimeout(() => onClose(), 290);
  }, [isClosing, onClose]);

  let acc = 0;
  let shotIdx = 0;
  for (let i = 0; i < SHOTS.length; i++) {
    if (elapsed < acc + SHOTS[i].duration || i === SHOTS.length - 1) {
      shotIdx = i;
      break;
    }
    acc += SHOTS[i].duration;
  }
  const currentShot = SHOTS[shotIdx];
  const overallProgress = Math.min(100, (elapsed / TOTAL_DURATION) * 100);

  useEffect(() => {
    if (shotIdx !== lastShotRef.current) {
      lastShotRef.current = shotIdx;
      setFlashKey((k) => k + 1);
      if (isPlaying) playSfx(SHOTS[shotIdx].sfx);
    }
  }, [shotIdx, isPlaying, playSfx]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 40;
        if (next >= TOTAL_DURATION) {
          setIsPlaying(false);
          return TOTAL_DURATION;
        }
        return next;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    SHOTS.forEach((s) => {
      if (s.src) {
        const img = new Image();
        img.src = s.src;
      }
    });
    return cleanup;
  }, [cleanup]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleClose]);

  const toggleMute = () => setIsMuted((m) => { setMuted(!m); return !m; });

  const handleRestart = () => {
    lastShotRef.current = -1;
    setElapsed(0);
    setIsPlaying(true);
  };

  const jumpToShot = (idx) => {
    lastShotRef.current = -1;
    setElapsed(getShotStartMs(idx));
    setIsPlaying(true);
  };

  const handleScrub = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    setElapsed(Math.max(0, Math.min(1, ratio)) * TOTAL_DURATION);
  };

  const formatSec = (ms) => `00:${String(Math.floor(ms / 1000)).padStart(2, '0')}`;

  const motionClass =
    currentShot.motion === 'zoom-in' ? 'cine-zoom-in' :
    currentShot.motion === 'zoom-out' ? 'cine-zoom-out' :
    currentShot.motion === 'pan-left' ? 'cine-pan-left' :
    currentShot.motion === 'pan-right' ? 'cine-pan-right' :
    currentShot.motion === 'tilt-up' ? 'cine-tilt-up' :
    'cine-zoom-slow';

  return createPortal(
    <div
      onClick={handleClose}
      className={`fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 bg-black/92 backdrop-blur-xl ${
        isClosing ? 'anim-backdrop-out' : 'anim-backdrop-in'
      }`}
    >
      <style>{`
        @keyframes cineFlash { 0% { opacity: 0.68; } 100% { opacity: 0; } }
        @keyframes cineSlam {
          0% { transform: scale(1.45); opacity: 0; filter: blur(10px); }
          55% { transform: scale(0.985); opacity: 1; filter: blur(0px); }
          100% { transform: scale(1); opacity: 1; filter: blur(0px); }
        }
        @keyframes cineBarGrow {
          0% { transform: scaleX(0); opacity: 0; }
          100% { transform: scaleX(1); opacity: 1; }
        }
        @keyframes cineDrone {
          0% { transform: scale(1.24) translate3d(0%, -3.5%, 0); }
          100% { transform: scale(1.06) translate3d(0%, 2.0%, 0); }
        }
        @keyframes cineZoomIn { 0% { transform: scale(1.02); } 100% { transform: scale(1.16); } }
        @keyframes cineZoomOut { 0% { transform: scale(1.2); } 100% { transform: scale(1.04); } }
        @keyframes cinePanLeft { 0% { transform: scale(1.15) translateX(2.5%); } 100% { transform: scale(1.15) translateX(-2.5%); } }
        @keyframes cinePanRight { 0% { transform: scale(1.15) translateX(-2.5%); } 100% { transform: scale(1.15) translateX(2.5%); } }
        @keyframes cineTiltUp { 0% { transform: scale(1.18) translateY(3%); } 100% { transform: scale(1.18) translateY(-3%); } }
        @keyframes cineZoomSlow { 0% { transform: scale(1.0); } 100% { transform: scale(1.12); } }
        @keyframes cineDraw { from { stroke-dashoffset: 1200; } to { stroke-dashoffset: 0; } }
        @keyframes cineRiseFast { 0% { transform: translateY(28px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
        @keyframes cineFlare {
          0% { transform: translateX(-120%) skewX(-22deg); opacity: 0; }
          45% { opacity: 0.42; }
          100% { transform: translateX(190%) skewX(-22deg); opacity: 0; }
        }
        @keyframes cineShock {
          0% { transform: scale(0.4); opacity: 1; }
          100% { transform: scale(3.8); opacity: 0; }
        }
        @keyframes cineLogoReveal {
          0% { transform: scale(1.28); opacity: 0; filter: blur(12px); }
          35% { transform: scale(1); opacity: 1; filter: blur(0px); }
          100% { transform: scale(1.04); opacity: 1; filter: blur(0px); }
        }
        @keyframes cineHaloSpin {
          0% { transform: rotate(0deg) scale(0.92); opacity: 0.25; }
          100% { transform: rotate(45deg) scale(1.08); opacity: 0.5; }
        }
        .cine-flash { animation: cineFlash 0.28s ease-out forwards; }
        .cine-slam { animation: cineSlam 0.48s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .cine-bar-grow { animation: cineBarGrow 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .cine-drone { animation: cineDrone 2.8s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .cine-zoom-in { animation: cineZoomIn 2.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
        .cine-zoom-out { animation: cineZoomOut 2.0s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
        .cine-pan-left { animation: cinePanLeft 1.9s ease-out forwards; }
        .cine-pan-right { animation: cinePanRight 1.9s ease-out forwards; }
        .cine-tilt-up { animation: cineTiltUp 1.6s ease-out forwards; }
        .cine-zoom-slow { animation: cineZoomSlow 2.6s ease-out forwards; }
        .cine-draw { stroke-dasharray: 1200; stroke-dashoffset: 1200; animation: cineDraw 1.2s cubic-bezier(0.2, 1, 0.3, 1) forwards; }
        .cine-rise-fast { animation: cineRiseFast 0.58s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .cine-flare { animation: cineFlare 1.05s ease-out forwards; }
        .cine-shock { animation: cineShock 1.4s ease-out infinite; transform-origin: center; transform-box: fill-box; }
        .cine-logo { animation: cineLogoReveal 1.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .cine-halo { animation: cineHaloSpin 4.2s ease-out forwards; }
      `}</style>

      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden bg-black border border-hettaf-camel/35 shadow-[0_0_95px_rgba(0,0,0,0.95)] flex flex-col ${
          isClosing ? 'anim-panel-out' : 'anim-panel-in'
        }`}
      >
        {/* Top Cinema Bar */}
        <div className="shrink-0 flex items-center justify-between px-4 sm:px-6 py-2.5 bg-black/95 border-b border-white/10 z-30">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-hettaf-camel">
              {isAr ? 'فيلم الهوية السينمائي • هتاف العقارية' : 'HETTAF CINEMATIC REEL • 2026'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span dir="ltr" className="hidden sm:inline text-[10px] font-mono text-white/40 tracking-widest">
              4K • 60FPS
            </span>
            <button
              onClick={handleClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all hover:rotate-90 duration-300"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 16:9 Anamorphic Cinema Screen */}
        <div
          className="relative flex-1 min-h-0 aspect-[16/9] max-h-[calc(90vh-128px)] w-full bg-black overflow-hidden cursor-pointer select-none"
          onClick={() => {
            if (elapsed >= TOTAL_DURATION) handleRestart();
            else setIsPlaying((p) => !p);
          }}
        >
          {/* Letterbox Cinema Bars */}
          <div className="absolute top-0 inset-x-0 h-[6.5%] bg-black z-20 pointer-events-none" />
          <div className="absolute bottom-0 inset-x-0 h-[6.5%] bg-black z-20 pointer-events-none" />

          {/* Subtle Gold Viewfinder Corners */}
          {currentShot.type !== 'logo' && (
            <div className="absolute inset-x-4 inset-y-[9%] z-20 pointer-events-none opacity-45">
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-hettaf-camel" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-hettaf-camel" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-hettaf-camel" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-hettaf-camel" />
            </div>
          )}

          {/* Subtle Film Grain */}
          <div
            className="absolute inset-0 z-10 pointer-events-none opacity-[0.055]"
            style={{
              backgroundImage: 'repeating-radial-gradient(circle at 17% 32%, #fff 0, #000 1px, transparent 2px)',
              backgroundSize: '4px 4px',
            }}
          />

          {/* Golden Shutter Flash & Light Flare Sweep */}
          <div
            key={`flash-${flashKey}`}
            className="cine-flash absolute inset-0 z-20 pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(255,244,214,0.82) 0%, rgba(196,176,149,0.22) 50%, transparent 80%)' }}
          />
          <div
            key={`flare-${flashKey}`}
            className="cine-flare absolute inset-y-0 w-1/3 z-20 pointer-events-none bg-gradient-to-r from-transparent via-hettaf-camel/35 to-transparent"
          />

          {/* SHOT TYPE: KSA MAP & OFFICIAL FLAG */}
          {currentShot.type === 'ksa' && (
            <div
              key={currentShot.id}
              className="absolute inset-0 flex items-center justify-center overflow-hidden"
              style={{ background: 'radial-gradient(circle at 50% 50%, #074727 0%, #051c12 52%, #000 100%)' }}
            >
              <div className="absolute inset-0 opacity-[0.14] pointer-events-none">
                <img src="/brand/saudi_flag.svg" alt="" className="w-full h-full object-cover blur-[1px]" />
              </div>

              {/* Expanding golden meridian radar rings */}
              <div className="absolute w-[42%] aspect-square rounded-full border border-hettaf-camel/20 pointer-events-none" />
              <div className="absolute w-[62%] aspect-square rounded-full border border-hettaf-camel/10 pointer-events-none" />

              <svg viewBox="0 0 420 300" className="relative z-10 w-[56%] sm:w-[44%] h-auto drop-shadow-[0_0_48px_rgba(16,185,129,0.5)]">
                <path
                  d="M68,42 L106,28 L138,52 L176,48 L216,66 L262,88 L292,102 L306,128 L334,142 L352,158 L372,188 L354,218 L294,244 L236,262 L192,276 L154,282 L132,268 L118,242 L94,214 L76,178 L58,142 L44,108 L48,74 Z"
                  fill="rgba(0,108,53,0.5)"
                  stroke="#C4B095"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                  className="cine-draw"
                />
                <circle cx="228" cy="150" r="11" fill="none" stroke="#C4B095" strokeWidth="2.4" className="cine-shock" />
                <circle cx="228" cy="150" r="6" fill="#fff" stroke="#C4B095" strokeWidth="2" />
              </svg>

              {/* Official Flag of Saudi Arabia */}
              <div className="absolute top-[13%] end-[7%] w-28 sm:w-40 md:w-48 aspect-[3/2] rounded-lg overflow-hidden border border-white/40 shadow-[0_0_38px_rgba(0,84,48,0.88)] z-10 cine-slam">
                <img
                  src="/brand/saudi_flag.svg"
                  alt={isAr ? 'علم المملكة العربية السعودية' : 'Flag of Saudi Arabia'}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          {/* SHOT TYPE: RIYADH AERIAL DRONE VIEW */}
          {currentShot.type === 'riyadh' && (
            <div key={currentShot.id} className="absolute inset-0 overflow-hidden bg-black">
              <img
                src={currentShot.src}
                alt={isAr ? 'تصوير درون جوي للرياض من الأعلى' : 'Aerial drone view of Riyadh'}
                className="w-full h-full object-cover cine-drone"
                style={{ filter: 'contrast(1.1) saturate(1.12)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/45 pointer-events-none" />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(circle at 50% 45%, transparent 45%, rgba(0,0,0,0.55) 100%)' }}
              />
            </div>
          )}

          {/* SHOT TYPE: REAL PHOTOGRAPH & RAPID MONTAGE */}
          {(currentShot.type === 'photo' || currentShot.type === 'montage') && (
            <div key={currentShot.id} className="absolute inset-0 overflow-hidden bg-black">
              <img
                src={currentShot.src}
                alt={currentShot.kineticEn}
                className={`w-full h-full object-cover ${motionClass}`}
                style={{ filter: 'contrast(1.1) saturate(1.08)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/18 to-black/45 pointer-events-none" />
            </div>
          )}

          {/* SHOT TYPE: GRAND HETTAF LOGO FINALE */}
          {currentShot.type === 'logo' && (
            <div
              key="finale-logo"
              className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center overflow-hidden"
              style={{ background: 'radial-gradient(circle at center, #382c20 0%, #14110d 55%, #000 100%)' }}
            >
              {/* Rotating golden geometric diamond frame echoing Hettaf's brand identity */}
              <div className="cine-halo absolute w-56 h-56 sm:w-72 sm:h-72 border border-hettaf-camel/35 pointer-events-none" />
              <div className="cine-halo absolute w-48 h-48 sm:w-64 sm:h-64 border border-white/10 pointer-events-none" style={{ animationDelay: '0.2s' }} />

              <div className="cine-logo relative z-10 flex flex-col items-center gap-4">
                <img
                  src="/brand/hettaf_logo_light.png"
                  alt="Hettaf Real Estate"
                  className="h-14 sm:h-20 md:h-24 w-auto object-contain drop-shadow-[0_0_48px_rgba(196,176,149,0.58)]"
                />
                <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-hettaf-camel to-transparent cine-bar-grow" />
                <p className="text-xs sm:text-base md:text-lg text-hettaf-camel font-bold tracking-wide max-w-md">
                  {isAr ? currentShot.subAr : currentShot.subEn}
                </p>
                <div className="flex items-center gap-3 pt-1" onClick={(e) => e.stopPropagation()}>
                  <a
                    href="#projects"
                    onClick={handleClose}
                    className="px-6 py-2.5 rounded-full bg-hettaf-camel hover:bg-hettaf-sand text-hettaf-obsidian font-extrabold text-xs sm:text-sm transition-all shadow-lg flex items-center gap-1.5"
                  >
                    <span>{t.hero.exploreProjects}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    onClick={handleRestart}
                    className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إعادة' : 'Replay'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* DRAMATIC KINETIC TYPOGRAPHY SLAM OVERLAY */}
          {currentShot.type !== 'logo' && (
            <div
              key={`txt-${currentShot.id}`}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
            >
              {/* Top micro-tag pill */}
              {(currentShot.tagAr || currentShot.certified) && (
                <div className={`cine-rise-fast mb-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-wider backdrop-blur-md border ${
                  currentShot.certified
                    ? 'bg-emerald-950/85 border-emerald-400/50 text-emerald-300'
                    : 'bg-black/55 border-hettaf-camel/40 text-hettaf-sand'
                }`}>
                  {currentShot.certified && <CheckCircle2 className="w-3.5 h-3.5" />}
                  <span dir={currentShot.id === 'riyadh' ? 'ltr' : undefined}>
                    {isAr ? currentShot.tagAr : currentShot.tagEn}
                  </span>
                </div>
              )}

              <h2 className="cine-slam text-4xl sm:text-6xl md:text-7xl font-extrabold text-white drop-shadow-[0_6px_32px_rgba(0,0,0,0.88)] tracking-tight leading-none">
                {isAr ? currentShot.kineticAr : currentShot.kineticEn}
              </h2>

              <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-hettaf-camel to-transparent my-2.5 cine-bar-grow" />

              <p className="cine-rise-fast text-xs sm:text-sm md:text-base font-semibold text-white/95 bg-black/45 backdrop-blur-sm px-4 py-1 rounded-full border border-white/15">
                {isAr ? currentShot.subAr : currentShot.subEn}
              </p>
            </div>
          )}

          {/* Pause Indicator */}
          {!isPlaying && elapsed < TOTAL_DURATION && (
            <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/35 pointer-events-none">
              <div className="w-16 h-16 rounded-full bg-hettaf-camel/90 text-hettaf-obsidian flex items-center justify-center shadow-2xl">
                <Play className="w-7 h-7 fill-current ms-1" />
              </div>
            </div>
          )}
        </div>

        {/* Bottom Scrubber & Chapter Jump Controls */}
        <div className="shrink-0 px-4 sm:px-6 py-3 bg-[#0b0a08] border-t border-white/10 space-y-2.5 z-30">
          <div
            dir="ltr"
            onClick={handleScrub}
            className="w-full h-1.5 rounded-full bg-white/15 cursor-pointer relative overflow-hidden hover:h-2 transition-all"
          >
            <div
              className="h-full bg-gradient-to-r from-hettaf-camel to-hettaf-sand transition-[width] duration-75"
              style={{ width: `${overallProgress}%` }}
            />
          </div>

          <div className="flex items-center justify-between gap-2 text-xs text-gray-300">
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  if (elapsed >= TOTAL_DURATION) handleRestart();
                  else setIsPlaying((p) => !p);
                }}
                className="w-8 h-8 rounded-full bg-hettaf-camel hover:bg-hettaf-sand text-hettaf-obsidian flex items-center justify-center transition-colors shrink-0"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ms-0.5" />}
              </button>
              <button
                onClick={handleRestart}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
                aria-label="Replay"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={toggleMute}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-gray-400" /> : <Volume2 className="w-3.5 h-3.5 text-hettaf-camel" />}
              </button>
              <span dir="ltr" className="font-mono text-[11px] text-gray-400 tabular-nums whitespace-nowrap">
                {formatSec(elapsed)} / {formatSec(TOTAL_DURATION)}
              </span>
            </div>

            {/* Interactive Chapter Pills */}
            <div className="hidden sm:flex items-center gap-1 overflow-x-auto no-scrollbar">
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => jumpToShot(ch.targetShot)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition-all ${
                    currentShot.chapter === ch.id
                      ? 'bg-hettaf-camel text-hettaf-obsidian'
                      : 'bg-white/5 text-gray-400 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {isAr ? ch.labelAr : ch.labelEn}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
