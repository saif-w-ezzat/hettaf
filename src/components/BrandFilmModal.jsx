import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, Play, Pause, RotateCcw, Volume2, VolumeX, ArrowUpRight } from 'lucide-react';

// Fast-paced cinematic trailer shot list (~21 seconds total)
const SHOTS = [
  { id: 'ksa', duration: 2400, type: 'ksa', kineticAr: 'المملكة', kineticEn: 'SAUDI ARABIA', subAr: 'رؤية وطن.. تصنع المستقبل', subEn: 'A Vision Shaping Tomorrow', sfx: 'boom' },
  { id: 'riyadh', duration: 2400, type: 'riyadh', src: '/images/riyadh_drone.jpg', kineticAr: 'الرياض', kineticEn: 'RIYADH', subAr: 'تصوير جوي • قلب النهضة العمرانية', subEn: 'Aerial View • Heart of Urban Renaissance', sfx: 'whoosh' },
  { id: 'row', duration: 1800, type: 'photo', src: '/images/hero_villas.webp', motion: 'zoom-in', kineticAr: 'أحياء راقية', kineticEn: 'UPSCALE LIVING', subAr: 'حي السويدي الغربي', subEn: 'Al-Suwaidi Al-Gharbi', sfx: 'hit' },
  { id: 'v3-ext', duration: 1500, type: 'photo', src: '/images/projects/villa3/cover.webp', motion: 'pan-left', kineticAr: 'فيلا 3', kineticEn: 'VILLA 3', subAr: 'مدخلان مستقلان', subEn: 'Dual Independent Entrances', sfx: 'hit' },
  { id: 'v2-ext', duration: 1400, type: 'photo', src: '/images/projects/villa2/cover.webp', motion: 'zoom-out', kineticAr: 'فيلا 2', kineticEn: 'VILLA 2', subAr: 'واجهات حجرية فاخرة', subEn: 'Natural Stone Architecture', sfx: 'hit' },
  { id: 'v1-ext', duration: 1400, type: 'photo', src: '/images/projects/villa1/cover.webp', motion: 'pan-right', kineticAr: 'فيلا 1', kineticEn: 'VILLA 1', subAr: 'فناء وممر جانبي خاص', subEn: 'Private Courtyard & Patio', sfx: 'hit' },
  { id: 'stairs', duration: 1100, type: 'photo', src: '/images/projects/villa3/02_staircase.webp', motion: 'tilt-up', kineticAr: 'فخامة', kineticEn: 'CRAFT', subAr: 'درج رخامي • درابزين زجاجي', subEn: 'Marble & Glass Balustrade', sfx: 'tick' },
  { id: 'patio', duration: 1100, type: 'photo', src: '/images/projects/villa2/04_patio_doors.webp', motion: 'zoom-in', kineticAr: 'اتساع', kineticEn: 'SPACE', subAr: 'إطلالات بانورامية', subEn: 'Panoramic Sliding Glazing', sfx: 'tick' },
  { id: 'corner', duration: 1100, type: 'photo', src: '/images/projects/villa3/05_bedroom1_corner.webp', motion: 'pan-left', kineticAr: 'إشراقة', kineticEn: 'LIGHT', subAr: 'نوافذ زاوية مفتوحة', subEn: 'Corner Daylight Suites', sfx: 'tick' },
  { id: 'bath', duration: 1100, type: 'photo', src: '/images/projects/villa3/06_marble_vanity.webp', motion: 'zoom-out', kineticAr: 'تفاصيل', kineticEn: 'DETAILS', subAr: 'مغاسل رخامية معلقة', subEn: 'Suspended Marble Vanity', sfx: 'tick' },
  { id: 'terrace', duration: 2000, type: 'photo', src: '/images/projects/villa3/11_sky_terrace.webp', motion: 'zoom-in-slow', kineticAr: 'سكاي تيراس', kineticEn: 'SKY TERRACE', subAr: 'شهادة إشغال رسمية من أمانة الرياض', subEn: 'Officially Certified by Riyadh Municipality', sfx: 'riser' },
  { id: 'logo', duration: 4000, type: 'logo', kineticAr: '', kineticEn: '', subAr: 'صروح ترتقي بالحياة.. واستثمارات تصنع الغد', subEn: 'Spaces Crafted for Life & Enduring Value', sfx: 'finale' },
];

const TOTAL_DURATION = SHOTS.reduce((a, b) => a + b.duration, 0);

// Synthesized dramatic trailer SFX via Web Audio API (zero external dependencies)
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

  const playSfx = useCallback((kind) => {
    if (mutedRef.current) return;
    const ctx = ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (kind === 'boom' || kind === 'finale') {
      // Deep sub-drop cinematic boom
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(kind === 'finale' ? 110 : 95, now);
      osc.frequency.exponentialRampToValueAtTime(28, now + (kind === 'finale' ? 1.8 : 1.1));
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(kind === 'finale' ? 0.34 : 0.28, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (kind === 'finale' ? 2.2 : 1.3));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 2.4);

      if (kind === 'finale') {
        // Warm golden shimmer chord
        [220, 277.18, 329.63].forEach((freq) => {
          const pad = ctx.createOscillator();
          const pg = ctx.createGain();
          pad.type = 'triangle';
          pad.frequency.setValueAtTime(freq, now);
          pg.gain.setValueAtTime(0.0001, now);
          pg.gain.linearRampToValueAtTime(0.045, now + 0.25);
          pg.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
          pad.connect(pg);
          pg.connect(ctx.destination);
          pad.start(now);
          pad.stop(now + 3.0);
        });
      }
    } else if (kind === 'hit' || kind === 'tick') {
      // Punchy percussive trailer hit
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(kind === 'hit' ? 130 : 170, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.28);
      gain.gain.setValueAtTime(kind === 'hit' ? 0.24 : 0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    } else if (kind === 'whoosh') {
      // Filtered noise whoosh sweep
      const bufSize = Math.floor(ctx.sampleRate * 0.45);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(220, now);
      filter.frequency.exponentialRampToValueAtTime(1600, now + 0.22);
      filter.frequency.exponentialRampToValueAtTime(300, now + 0.44);
      filter.Q.value = 1.6;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    } else if (kind === 'riser') {
      // Rising cinematic tension swell before logo reveal
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(180, now);
      filter.frequency.exponentialRampToValueAtTime(1800, now + 1.85);
      osc.frequency.setValueAtTime(55, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 1.85);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 1.7);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.98);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 2.0);
    }
  }, [ensureCtx]);

  const setMuted = useCallback((m) => {
    mutedRef.current = m;
  }, []);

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

  const lastShotRef = useRef(-1);
  const isAr = lang === 'ar';
  const { playSfx, setMuted, cleanup } = useCinemaAudio();

  // Compute current shot from elapsed time
  let acc = 0;
  let shotIdx = 0;
  let shotElapsed = 0;
  for (let i = 0; i < SHOTS.length; i++) {
    if (elapsed < acc + SHOTS[i].duration || i === SHOTS.length - 1) {
      shotIdx = i;
      shotElapsed = Math.max(0, elapsed - acc);
      break;
    }
    acc += SHOTS[i].duration;
  }
  const currentShot = SHOTS[shotIdx];
  const overallProgress = Math.min(100, (elapsed / TOTAL_DURATION) * 100);

  // Trigger SFX + flash on every shot cut
  useEffect(() => {
    if (shotIdx !== lastShotRef.current) {
      lastShotRef.current = shotIdx;
      setFlashKey((k) => k + 1);
      if (isPlaying) playSfx(SHOTS[shotIdx].sfx);
    }
  }, [shotIdx, isPlaying, playSfx]);

  // Smooth RAF-style playback loop (40ms tick)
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

  // Preload all project images immediately for razor-fast cuts
  useEffect(() => {
    SHOTS.forEach((s) => {
      if (s.src) {
        const img = new Image();
        img.src = s.src;
      }
    });
    return cleanup;
  }, [cleanup]);

  // Keyboard controls
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const toggleMute = () => {
    setIsMuted((m) => {
      setMuted(!m);
      return !m;
    });
  };

  const handleRestart = () => {
    lastShotRef.current = -1;
    setElapsed(0);
    setIsPlaying(true);
  };

  const handleScrub = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = isAr
      ? 1 - (e.clientX - rect.left) / rect.width
      : (e.clientX - rect.left) / rect.width;
    const clamped = Math.max(0, Math.min(1, ratio));
    setElapsed(clamped * TOTAL_DURATION);
  };

  const formatSec = (ms) => {
    const s = Math.floor(ms / 1000);
    return `00:${String(s).padStart(2, '0')}`;
  };

  const motionClass =
    currentShot.motion === 'zoom-in' ? 'cine-zoom-in' :
    currentShot.motion === 'zoom-out' ? 'cine-zoom-out' :
    currentShot.motion === 'pan-left' ? 'cine-pan-left' :
    currentShot.motion === 'pan-right' ? 'cine-pan-right' :
    currentShot.motion === 'tilt-up' ? 'cine-tilt-up' :
    'cine-zoom-slow';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-black/95 backdrop-blur-xl animate-fade-in">
      <style>{`
        @keyframes cineFlash {
          0% { opacity: 0.72; }
          100% { opacity: 0; }
        }
        @keyframes cineSlam {
          0% { transform: scale(1.65); opacity: 0; filter: blur(10px); }
          55% { transform: scale(0.98); opacity: 1; filter: blur(0px); }
          100% { transform: scale(1.0); opacity: 1; filter: blur(0px); }
        }
        @keyframes cineZoomIn {
          0% { transform: scale(1.02); }
          100% { transform: scale(1.18); }
        }
        @keyframes cineZoomOut {
          0% { transform: scale(1.22); }
          100% { transform: scale(1.04); }
        }
        @keyframes cinePanLeft {
          0% { transform: scale(1.16) translateX(2.5%); }
          100% { transform: scale(1.16) translateX(-2.5%); }
        }
        @keyframes cinePanRight {
          0% { transform: scale(1.16) translateX(-2.5%); }
          100% { transform: scale(1.16) translateX(2.5%); }
        }
        @keyframes cineTiltUp {
          0% { transform: scale(1.18) translateY(3%); }
          100% { transform: scale(1.18) translateY(-3%); }
        }
        @keyframes cineZoomSlow {
          0% { transform: scale(1.0); }
          100% { transform: scale(1.12); }
        }
        @keyframes cineDraw {
          from { stroke-dashoffset: 1200; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes cineRiseFast {
          0% { transform: translateY(48px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes cineFlare {
          0% { transform: translateX(-120%) skewX(-20deg); opacity: 0; }
          45% { opacity: 0.45; }
          100% { transform: translateX(180%) skewX(-20deg); opacity: 0; }
        }
        @keyframes cineShock {
          0% { transform: scale(0.4); opacity: 1; }
          100% { transform: scale(3.8); opacity: 0; }
        }
        @keyframes cineLogoReveal {
          0% { transform: scale(1.32); opacity: 0; filter: blur(14px); }
          40% { transform: scale(1.0); opacity: 1; filter: blur(0px); }
          100% { transform: scale(1.04); opacity: 1; filter: blur(0px); }
        }
        .cine-flash { animation: cineFlash 0.28s ease-out forwards; }
        .cine-slam { animation: cineSlam 0.48s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .cine-zoom-in { animation: cineZoomIn 2.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
        .cine-zoom-out { animation: cineZoomOut 2.0s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
        .cine-pan-left { animation: cinePanLeft 1.9s ease-out forwards; }
        .cine-pan-right { animation: cinePanRight 1.9s ease-out forwards; }
        .cine-tilt-up { animation: cineTiltUp 1.6s ease-out forwards; }
        .cine-zoom-slow { animation: cineZoomSlow 2.6s ease-out forwards; }
        @keyframes cineDrone {
          0% { transform: scale(1.24) translate3d(0%, -3.5%, 0); }
          100% { transform: scale(1.06) translate3d(0%, 2.0%, 0); }
        }
        .cine-drone { animation: cineDrone 2.6s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .cine-draw { stroke-dasharray: 1200; stroke-dashoffset: 1200; animation: cineDraw 1.2s cubic-bezier(0.2, 1, 0.3, 1) forwards; }
        .cine-rise-fast { animation: cineRiseFast 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .cine-flare { animation: cineFlare 1.1s ease-out forwards; }
        .cine-shock { animation: cineShock 1.4s ease-out infinite; transform-origin: center; transform-box: fill-box; }
        .cine-logo { animation: cineLogoReveal 1.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>

      <div className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-black border border-hettaf-camel/30 shadow-[0_0_90px_rgba(0,0,0,0.95)] flex flex-col">
        {/* Top Cinema Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 bg-black border-b border-white/10 z-30">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-hettaf-camel">
              {isAr ? 'فيلم الهوية السينمائي • هتاف العقارية' : 'HETTAF CINEMATIC REEL • 2026'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 16:9 Anamorphic Cinema Screen */}
        <div
          className="relative aspect-[16/9] w-full bg-black overflow-hidden cursor-pointer select-none"
          onClick={() => {
            if (elapsed >= TOTAL_DURATION) handleRestart();
            else setIsPlaying((p) => !p);
          }}
        >
          {/* Letterbox Cinema Bars */}
          <div className="absolute top-0 inset-x-0 h-[7%] bg-black z-20 pointer-events-none" />
          <div className="absolute bottom-0 inset-x-0 h-[7%] bg-black z-20 pointer-events-none" />

          {/* Subtle Film Grain */}
          <div
            className="absolute inset-0 z-10 pointer-events-none opacity-[0.06]"
            style={{
              backgroundImage: 'repeating-radial-gradient(circle at 17% 32%, #fff 0, #000 1px, transparent 2px)',
              backgroundSize: '4px 4px',
            }}
          />

          {/* Golden Anamorphic Shutter Flash on Cut */}
          <div
            key={`flash-${flashKey}`}
            className="cine-flash absolute inset-0 z-20 pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(255,244,214,0.85) 0%, rgba(196,176,149,0.25) 50%, transparent 80%)' }}
          />

          {/* Light Flare Sweep on Cut */}
          <div
            key={`flare-${flashKey}`}
            className="cine-flare absolute inset-y-0 w-1/3 z-20 pointer-events-none bg-gradient-to-r from-transparent via-hettaf-camel/35 to-transparent"
          />

          {/* SHOT TYPE: KSA MAP & FLAG */}
          {currentShot.type === 'ksa' && (
            <div
              key={currentShot.id}
              className="absolute inset-0 flex items-center justify-center overflow-hidden"
              style={{ background: 'radial-gradient(circle at 50% 50%, #064023 0%, #051b11 50%, #000 100%)' }}
            >
              {/* Subtle Official Saudi Flag background accent */}
              <div className="absolute inset-0 opacity-[0.14] pointer-events-none flex items-center justify-center overflow-hidden">
                <img
                  src="/brand/saudi_flag.svg"
                  alt=""
                  className="w-full h-full object-cover blur-[1px]"
                />
              </div>

              <svg viewBox="0 0 420 300" className="relative z-10 w-[56%] sm:w-[44%] h-auto drop-shadow-[0_0_45px_rgba(16,185,129,0.45)]">
                <path
                  d="M68,42 L106,28 L138,52 L176,48 L216,66 L262,88 L292,102 L306,128 L334,142 L352,158 L372,188 L354,218 L294,244 L236,262 L192,276 L154,282 L132,268 L118,242 L94,214 L76,178 L58,142 L44,108 L48,74 Z"
                  fill="rgba(0,108,53,0.45)"
                  stroke="#C4B095"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                  className="cine-draw"
                />
                {/* Riyadh shockwave */}
                <circle cx="228" cy="150" r="11" fill="none" stroke="#C4B095" strokeWidth="2.2" className="cine-shock" />
                <circle cx="228" cy="150" r="6" fill="#fff" stroke="#C4B095" strokeWidth="2" />
              </svg>

              {/* Official Flag of Saudi Arabia (Authentic SVG) */}
              <div className="absolute top-[13%] end-[6%] w-28 sm:w-44 md:w-52 aspect-[3/2] rounded-lg overflow-hidden border border-white/35 shadow-[0_0_38px_rgba(0,84,48,0.85)] z-10 cine-slam">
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
                style={{ filter: 'contrast(1.08) saturate(1.1)' }}
              />
              {/* Warm golden-hour cinematic gradient & vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/45 pointer-events-none" />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(circle at 50% 45%, transparent 45%, rgba(0,0,0,0.55) 100%)' }}
              />
            </div>
          )}

          {/* SHOT TYPE: REAL PHOTOGRAPH (HIGH-SPEED CINEMATIC CUT) */}
          {currentShot.type === 'photo' && (
            <div key={currentShot.id} className="absolute inset-0 overflow-hidden bg-black">
              <img
                src={currentShot.src}
                alt={currentShot.kineticEn}
                className={`w-full h-full object-cover ${motionClass}`}
                style={{ filter: 'contrast(1.08) saturate(1.06)' }}
              />
              {/* Dramatic cinematic vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/45 pointer-events-none" />
            </div>
          )}

          {/* SHOT TYPE: GRAND HETTAF LOGO FINALE */}
          {currentShot.type === 'logo' && (
            <div
              key="finale-logo"
              className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center overflow-hidden"
              style={{ background: 'radial-gradient(circle at center, #33291e 0%, #120f0c 55%, #000 100%)' }}
            >
              <div className="cine-logo relative z-10 flex flex-col items-center gap-4">
                <img
                  src="/brand/hettaf_logo_light.png"
                  alt="Hettaf Real Estate"
                  className="h-14 sm:h-22 md:h-28 w-auto object-contain drop-shadow-[0_0_45px_rgba(196,176,149,0.5)]"
                />
                <p className="text-xs sm:text-base md:text-lg text-hettaf-camel font-bold tracking-wide max-w-md">
                  {isAr ? currentShot.subAr : currentShot.subEn}
                </p>
                <div className="flex items-center gap-3 pt-2" onClick={(e) => e.stopPropagation()}>
                  <a
                    href="#projects"
                    onClick={onClose}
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
              <h2 className="cine-slam text-4xl sm:text-6xl md:text-8xl font-extrabold text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)] tracking-tight leading-none mb-2 sm:mb-3">
                {isAr ? currentShot.kineticAr : currentShot.kineticEn}
              </h2>
              <p className="cine-rise-fast text-xs sm:text-sm md:text-base font-bold text-hettaf-sand bg-black/50 backdrop-blur-sm px-4 py-1 rounded-full border border-hettaf-camel/35">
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

        {/* Bottom Scrubber & Controls */}
        <div className="px-4 sm:px-6 py-3 bg-[#0b0a08] border-t border-white/10 space-y-2.5 z-30">
          {/* Interactive Progress Scrubber */}
          <div
            onClick={handleScrub}
            className="w-full h-1.5 rounded-full bg-white/15 cursor-pointer relative overflow-hidden group hover:h-2 transition-all"
          >
            <div
              className="h-full bg-gradient-to-r from-hettaf-camel to-hettaf-sand transition-[width] duration-75"
              style={{ width: `${overallProgress}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-xs text-gray-300">
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => {
                  if (elapsed >= TOTAL_DURATION) handleRestart();
                  else setIsPlaying((p) => !p);
                }}
                className="w-8 h-8 rounded-full bg-hettaf-camel hover:bg-hettaf-sand text-hettaf-obsidian flex items-center justify-center transition-colors"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ms-0.5" />}
              </button>

              <button
                onClick={handleRestart}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                aria-label="Replay"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={toggleMute}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-gray-400" /> : <Volume2 className="w-3.5 h-3.5 text-hettaf-camel" />}
              </button>

              <span className="font-mono text-[11px] text-gray-400">
                {formatSec(elapsed)} / {formatSec(TOTAL_DURATION)}
              </span>
            </div>

            <span className="text-[11px] text-hettaf-camel font-semibold hidden sm:inline">
              {isAr ? `لقطة ${shotIdx + 1} من ${SHOTS.length}` : `Shot ${shotIdx + 1} / ${SHOTS.length}`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
