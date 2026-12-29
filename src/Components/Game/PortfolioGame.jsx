import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { X, ChevronLeft, ChevronRight, Play, Pause, MapPin, ArrowLeft, ExternalLink, Github, Mail, Phone, Youtube } from "lucide-react";
import {
  ABOUT,
  ACTIVITIES,
  CONTACT,
  EDUCATION,
  EXPERIENCE,
  SKILL_GROUPS,
  STOPS,
  WORLD_WIDTH,
  YOUTUBE,
} from "../../data/gameWorld";

const GROUND_Y = 420; // px from top of world
const PLAYER_W = 44;
const PLAYER_H = 64;
const WALK_SPEED = 260; // px/s
const RUN_SPEED = 430;
const INTERACT_DIST = 90;

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener?.("change", onChange);
    mq.addListener?.(onChange);
    return () => {
      mq.removeEventListener?.("change", onChange);
      mq.removeListener?.(onChange);
    };
  }, []);
  return reduced;
}

function Building({ stop, isNear, isActive }) {
  // Visual building; size varies a bit by kind.
  const isProject = stop.kind === "project";
  const w = isProject ? 170 : 190;
  const h = isProject ? 200 : 220;
  const accent = isNear || isActive ? "#c9a86a" : "rgba(201,168,106,0.35)";
  const roof = isProject ? "#1f2937" : "#27272a";
  const body = isProject ? "#18181b" : "#141416";
  const label = isProject ? (stop.shortLabel || stop.label) : stop.label;
  return (
    <div
      className="absolute bottom-[120px]"
      style={{ left: stop.x - w / 2, width: w }}
      aria-hidden="true"
    >
      {/* sign */}
      <div className="mb-2 flex justify-center">
        <div
          className="max-w-[190px] rounded-md border px-2 py-1 text-center text-[10px] font-bold uppercase tracking-[0.18em] shadow-lg"
          style={{
            borderColor: accent,
            color: isNear || isActive ? "#f4f4f2" : "#d4d4d8",
            background: "rgba(10,10,11,0.9)",
          }}
        >
          {label}
        </div>
      </div>
      {/* building */}
      <div
        className="relative mx-auto rounded-t-md border shadow-2xl"
        style={{ width: w - 20, height: h, background: body, borderColor: accent }}
      >
        {/* roof */}
        <div
          className="absolute -top-4 left-1/2 h-4 -translate-x-1/2 rounded-t-sm border border-b-0"
          style={{ width: w - 8, background: roof, borderColor: accent }}
        />
        {/* windows */}
        <div className="grid grid-cols-3 gap-2 p-4 pt-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-5 rounded-[2px] border"
              style={{
                background: i % 2 === 0 ? "rgba(201,168,106,0.18)" : "rgba(255,255,255,0.04)",
                borderColor: "rgba(255,255,255,0.08)",
              }}
            />
          ))}
        </div>
        {/* door */}
        <div
          className="absolute bottom-0 left-1/2 h-14 w-10 -translate-x-1/2 rounded-t-md border border-b-0"
          style={{
            background: "linear-gradient(#27272a,#18181b)",
            borderColor: accent,
          }}
        >
          <div className="absolute right-1.5 top-7 h-1.5 w-1.5 rounded-full" style={{ background: "#c9a86a" }} />
        </div>
      </div>
    </div>
  );
}

function Character({ facing, moving, running, reducedMotion }) {
  // Simple SVG/CSS placeholder character. Built so it can be swapped for a sprite sheet later.
  const anim = reducedMotion || !moving ? "none" : running ? "pg-run 0.28s steps(2) infinite" : "pg-walk 0.45s steps(2) infinite";
  const bob = reducedMotion || !moving ? "none" : running ? "pg-bob 0.28s ease-in-out infinite" : "pg-bob 0.45s ease-in-out infinite";
  return (
    <div
      style={{ width: PLAYER_W, height: PLAYER_H, animation: bob, transform: `scaleX(${facing})` }}
      className="relative origin-bottom"
    >
      <svg width="44" height="64" viewBox="0 0 44 64" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ animation: anim }}>
        {/* head */}
        <circle cx="22" cy="10" r="7" fill="#f4d6b0" />
        <path d="M15 8c0-5 3-8 7-8s7 3 7 8" fill="#27272a" />
        {/* body */}
        <rect x="15" y="18" width="14" height="20" rx="4" fill="#c9a86a" />
        <rect x="17" y="22" width="10" height="10" rx="2" fill="#a16207" opacity="0.25" />
        {/* legs */}
        <g className="pg-legs">
          <rect x="16" y="38" width="5" height="16" rx="2" fill="#3f3f46" />
          <rect x="23" y="38" width="5" height="16" rx="2" fill="#52525b" />
        </g>
        {/* arms */}
        <rect x="9" y="20" width="5" height="14" rx="2" fill="#b8935a" />
        <rect x="30" y="20" width="5" height="14" rx="2" fill="#b8935a" />
        {/* shoes */}
        <rect x="14" y="52" width="8" height="4" rx="2" fill="#18181b" />
        <rect x="22" y="52" width="8" height="4" rx="2" fill="#18181b" />
        {/* eye */}
        <circle cx="25" cy="10" r="1.2" fill="#18181b" />
      </svg>
      {/* idle blink / state indicator */}
      {!moving && !reducedMotion && (
        <div className="absolute -right-1 top-0 h-1.5 w-1.5 rounded-full bg-accent/70 animate-pulse" />
      )}
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-label={title}>
      <button className="absolute inset-0 bg-black/70" aria-label="Close" onClick={onClose} />
      <div className="relative z-10 max-h-[85vh] w-full sm:max-w-3xl overflow-auto rounded-t-2xl sm:rounded-2xl border border-white/10 bg-zinc-950/95 p-5 sm:p-7 shadow-2xl backdrop-blur">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">{title}</h2>
          <button onClick={onClose} className="rounded-lg border border-white/15 p-2 text-zinc-300 hover:border-accent hover:text-accent" aria-label="Close dialog">
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
        <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-zinc-500">Press Esc to close</p>
      </div>
    </div>
  );
}

function ProjectCardContent({ project }) {
  return (
    <div>
      <p className="text-zinc-300 leading-relaxed">{project.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.technologies.slice(0, 10).map((t) => (
          <span key={t} className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[11px] text-accent">
            {t}
          </span>
        ))}
      </div>
      {project.images?.length > 0 && (
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {project.images.slice(0, 2).map((img, i) => (
            <img key={i} src={img} alt={`${project.title} screenshot ${i + 1}`} className="w-full rounded-lg border border-white/10 object-cover" loading="lazy" />
          ))}
        </div>
      )}
      <div className="mt-5 flex flex-wrap gap-3">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-accent/90">
            <ExternalLink className="h-4 w-4" /> Live site
          </a>
        )}
        {project.codeUrl && (
          <a href={project.codeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white hover:border-accent hover:text-accent">
            <Github className="h-4 w-4" /> Source code
          </a>
        )}
      </div>
    </div>
  );
}

function StopContent({ stop, loadedVideos, onLoadVideo }) {
  if (stop.kind === "start") {
    return (
      <div className="space-y-3 text-zinc-300">
        <p className="text-lg text-white font-semibold">{ABOUT.name}</p>
        <p className="text-accent font-medium">{ABOUT.role}</p>
        <p>{ABOUT.bio}</p>
        <p className="text-sm text-zinc-400">Location: {ABOUT.location}</p>
        <p className="text-sm text-zinc-500">Walk right to discover my story, projects, and contact details.</p>
      </div>
    );
  }
  if (stop.kind === "about") {
    return (
      <div className="space-y-4 text-zinc-300">
        <div className="flex items-center gap-4">
          <img src={ABOUT.image} alt={ABOUT.name} className="h-20 w-20 rounded-full border border-white/10 object-cover bg-zinc-900" />
          <div>
            <p className="text-white font-semibold">{ABOUT.name}</p>
            <p className="text-sm text-accent">{ABOUT.role} · {ABOUT.location}</p>
          </div>
        </div>
        <p className="leading-relaxed">{ABOUT.bio}</p>
        <ul className="space-y-2">
          {ABOUT.bullets.map((b) => <li key={b} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />{b}</li>)}
        </ul>
      </div>
    );
  }
  if (stop.kind === "education") {
    return (
      <div className="space-y-4 text-zinc-300">
        <div className="flex items-center gap-4">
          <img src={EDUCATION.logo} alt="University of Dhaka logo" className="h-16 w-16 rounded-lg border border-white/10 object-contain bg-white/5 p-1" />
          <div>
            <p className="text-white font-semibold text-lg">{EDUCATION.degree}</p>
            <p className="text-accent">{EDUCATION.school} · {EDUCATION.location}</p>
            <p className="text-sm text-zinc-400">{EDUCATION.period}</p>
          </div>
        </div>
        <p><span className="text-zinc-400">CGPA:</span> <span className="text-white font-semibold">{EDUCATION.cgpa}</span></p>
        <ul className="space-y-2">
          {EDUCATION.details.map((d) => <li key={d} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />{d}</li>)}
        </ul>
      </div>
    );
  }
  if (stop.kind === "experience") {
    return (
      <div className="space-y-4 text-zinc-300">
        <div>
          <p className="text-white font-semibold text-lg">{EXPERIENCE.role}</p>
          <p className="text-accent">{EXPERIENCE.company}</p>
          <p className="text-sm text-zinc-400">{EXPERIENCE.period} · {EXPERIENCE.location}</p>
        </div>
        <ul className="space-y-3">
          {EXPERIENCE.points.map((p) => <li key={p} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />{p}</li>)}
        </ul>
      </div>
    );
  }
  if (stop.kind === "skills") {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {SKILL_GROUPS.map((g) => (
          <div key={g.title} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="text-sm font-semibold text-accent mb-2">{g.title}</p>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((item) => (
                <span key={item} className="rounded-md border border-white/10 px-2 py-1 text-[11px] text-zinc-300">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (stop.kind === "project") {
    return <ProjectCardContent project={stop.project} />;
  }
  if (stop.kind === "activities") {
    return (
      <div className="space-y-4">
        {ACTIVITIES.map((a) => (
          <div key={a.title} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-white">{a.title}</p>
                <p className="text-sm text-accent">{a.stat}</p>
              </div>
              <a href={a.href} target="_blank" rel="noreferrer" className="text-xs text-zinc-400 hover:text-accent underline">Visit</a>
            </div>
            <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{a.description}</p>
          </div>
        ))}
      </div>
    );
  }
  if (stop.kind === "youtube") {
    return (
      <div className="space-y-4">
        <p className="text-zinc-300">Videos about studying abroad, student visas, living costs, and international student decisions. Click a video to load it.</p>
        <a href={YOUTUBE.channelUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-accent hover:underline">
          <Youtube className="h-4 w-4" /> Visit channel
        </a>
        <div className="grid gap-4 sm:grid-cols-2">
          {YOUTUBE.videos.map((v) => {
            const loaded = loadedVideos.has(v.id);
            return (
              <div key={v.id} className="rounded-xl border border-white/10 bg-black/30 overflow-hidden">
                <div className="aspect-video relative bg-zinc-900">
                  {loaded ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
                      title={v.title}
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  ) : (
                    <button
                      onClick={() => onLoadVideo(v.id)}
                      className="absolute inset-0 flex w-full flex-col items-center justify-center gap-2 bg-gradient-to-b from-zinc-800/60 to-zinc-950 text-white hover:from-zinc-700/60"
                      aria-label={`Play ${v.title}`}
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-zinc-950">
                        <Play className="h-5 w-5 ml-0.5" />
                      </span>
                      <span className="px-3 text-xs text-zinc-300">Click to load video</span>
                    </button>
                  )}
                </div>
                <p className="p-3 text-sm font-medium text-zinc-200 leading-snug">{v.title}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  if (stop.kind === "contact") {
    return (
      <div className="space-y-4 text-zinc-300">
        <p>Want to collaborate or say hello? Reach out.</p>
        <div className="space-y-3">
          <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 hover:border-accent/40">
            <Mail className="h-4 w-4 text-accent" />
            <span>
              <span className="block text-xs text-zinc-500">Email</span>
              <span className="text-white">{CONTACT.email}</span>
            </span>
          </a>
          <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 hover:border-accent/40">
            <Phone className="h-4 w-4 text-accent" />
            <span>
              <span className="block text-xs text-zinc-500">Phone</span>
              <span className="text-white">{CONTACT.phone}</span>
            </span>
          </a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm hover:border-accent hover:text-accent">
            WhatsApp
          </a>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-2">Socials</p>
          <div className="flex flex-wrap gap-2">
            {CONTACT.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-300 hover:border-accent hover:text-accent">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  }
  return null;
}

export default function PortfolioGame() {
  const reducedMotion = usePrefersReducedMotion();
  const viewportRef = useRef(null);
  const worldRef = useRef(null);
  const playerRef = useRef(null);
  const midRef = useRef(null);
  const rafRef = useRef(0);
  const lastTimeRef = useRef(0);
  const posRef = useRef(140);
  const camRef = useRef(0);
  const keysRef = useRef({ left: false, right: false, run: false });
  const facingRef = useRef(1);
  const pausedRef = useRef(false);

  const [nearStopId, setNearStopId] = useState(null);
  const [activeStopId, setActiveStopId] = useState(null);
  const [travelOpen, setTravelOpen] = useState(false);
  const [loadedVideos, setLoadedVideos] = useState(() => new Set());
  const [hud, setHud] = useState({ moving: false, running: false, facing: 1, progress: 0 });
  const [viewportW, setViewportW] = useState(1200);

  const activeStop = useMemo(() => STOPS.find((s) => s.id === activeStopId) || null, [activeStopId]);
  const nearStop = useMemo(() => STOPS.find((s) => s.id === nearStopId) || null, [nearStopId]);

  // Pause movement when modal is open.
  useEffect(() => {
    pausedRef.current = !!activeStopId;
    if (activeStopId) {
      keysRef.current.left = false;
      keysRef.current.right = false;
      keysRef.current.run = false;
    }
  }, [activeStopId]);

  // Measure viewport.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const update = () => setViewportW(el.clientWidth || 1200);
    update();
    let ro;
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(update);
      ro.observe(el);
    } else {
      window.addEventListener("resize", update);
    }
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const applyTransform = useCallback((x, camX) => {
    if (playerRef.current) {
      playerRef.current.style.transform = `translate3d(${x - PLAYER_W / 2}px, ${GROUND_Y - PLAYER_H}px, 0)`;
    }
    if (worldRef.current) {
      worldRef.current.style.transform = `translate3d(${-camX}px, 0, 0)`;
    }
    if (midRef.current) {
      midRef.current.style.transform = `translate3d(${-camX * 0.2}px, 0, 0)`;
    }
  }, []);

  const jumpToStop = useCallback((stopId) => {
    const stop = STOPS.find((s) => s.id === stopId);
    if (!stop) return;
    posRef.current = clamp(stop.x, 60, WORLD_WIDTH - 60);
    const camMax = Math.max(0, WORLD_WIDTH - (viewportRef.current?.clientWidth || viewportW));
    const targetCam = clamp(posRef.current - (viewportRef.current?.clientWidth || viewportW) / 2, 0, camMax);
    camRef.current = targetCam;
    applyTransform(posRef.current, camRef.current);
    setNearStopId(stop.id);
    setTravelOpen(false);
    setHud((h) => ({ ...h, progress: posRef.current / WORLD_WIDTH }));
  }, [applyTransform, viewportW]);

  const openNear = useCallback(() => {
    // determine nearest stop at moment of press
    const x = posRef.current;
    let best = null;
    let bestDist = Infinity;
    for (const s of STOPS) {
      const d = Math.abs(s.x - x);
      if (d < bestDist) { bestDist = d; best = s; }
    }
    if (best && bestDist <= INTERACT_DIST) {
      setActiveStopId(best.id);
      setTravelOpen(false);
    }
  }, []);

  const closeModal = useCallback(() => setActiveStopId(null), []);

  // Keyboard controls.
  useEffect(() => {
    const isTypingTarget = (t) => {
      if (!t) return false;
      const tag = t.tagName?.toLowerCase();
      return tag === "input" || tag === "textarea" || tag === "select" || t.isContentEditable;
    };

    const onKeyDown = (e) => {
      if (isTypingTarget(e.target)) return;
      if (e.key === "Escape") {
        e.preventDefault();
        setActiveStopId(null);
        setTravelOpen(false);
        return;
      }
      if (activeStopId) return; // movement paused while modal open
      const k = e.key.toLowerCase();
      if (k === "arrowleft" || k === "a") { keysRef.current.left = true; e.preventDefault(); }
      if (k === "arrowright" || k === "d") { keysRef.current.right = true; e.preventDefault(); }
      if (k === "shift") { keysRef.current.run = true; }
      if (k === "e" || k === "enter") { e.preventDefault(); openNear(); }
    };
    const onKeyUp = (e) => {
      const k = e.key.toLowerCase();
      if (k === "arrowleft" || k === "a") keysRef.current.left = false;
      if (k === "arrowright" || k === "d") keysRef.current.right = false;
      if (k === "shift") keysRef.current.run = false;
    };
    const resetKeys = () => { keysRef.current.left = false; keysRef.current.right = false; keysRef.current.run = false; };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", resetKeys);
    document.addEventListener("visibilitychange", () => { if (document.hidden) resetKeys(); });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", resetKeys);
    };
  }, [activeStopId, openNear]);

  // Main loop.
  useEffect(() => {
    let mounted = true;
    const tick = (time) => {
      if (!mounted) return;
      const last = lastTimeRef.current || time;
      const dt = Math.min((time - last) / 1000, 0.05); // clamp big jumps
      lastTimeRef.current = time;

      const keys = keysRef.current;
      const paused = pausedRef.current;
      let dir = 0;
      if (!paused) {
        if (keys.left) dir -= 1;
        if (keys.right) dir += 1;
      }
      const running = !!(dir && keys.run && !paused);
      const speed = running ? RUN_SPEED : WALK_SPEED;
      if (dir !== 0) {
        posRef.current = clamp(posRef.current + dir * speed * dt, 60, WORLD_WIDTH - 60);
        facingRef.current = dir;
      }

      const viewW = viewportRef.current?.clientWidth || 1200;
      const camMax = Math.max(0, WORLD_WIDTH - viewW);
      const targetCam = clamp(posRef.current - viewW * 0.45, 0, camMax);
      // Smooth camera a bit unless reduced motion.
      if (reducedMotion) {
        camRef.current = targetCam;
      } else {
        const lerp = 1 - Math.pow(0.0008, dt); // frame-rate independent smoothing
        camRef.current = camRef.current + (targetCam - camRef.current) * clamp(lerp, 0, 1);
        if (Math.abs(targetCam - camRef.current) < 0.5) camRef.current = targetCam;
      }

      applyTransform(posRef.current, camRef.current);

      // Proximity (cheap; update React state only when it changes).
      let best = null;
      let bestDist = Infinity;
      for (const s of STOPS) {
        const d = Math.abs(s.x - posRef.current);
        if (d < bestDist) { bestDist = d; best = s; }
      }
      const nextNear = best && bestDist <= INTERACT_DIST ? best.id : null;
      setNearStopId((prev) => (prev === nextNear ? prev : nextNear));

      const moving = dir !== 0;
      const progress = posRef.current / WORLD_WIDTH;
      // Update HUD at low frequency-ish by only setting when changed.
      setHud((prev) => {
        if (prev.moving === moving && prev.running === running && prev.facing === facingRef.current && Math.abs(prev.progress - progress) < 0.002) return prev;
        return { moving, running, facing: facingRef.current, progress };
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    // initial position
    applyTransform(posRef.current, camRef.current);
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      mounted = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, [applyTransform, reducedMotion]);

  // Mobile hold handlers.
  const hold = (key, value) => {
    if (activeStopId) return;
    keysRef.current[key] = value;
    if (!value && (key === "left" || key === "right")) {
      // no-op
    }
  };
  const bindHold = (key) => ({
    onPointerDown: (e) => { e.preventDefault(); hold(key, true); },
    onPointerUp: (e) => { e.preventDefault(); hold(key, false); },
    onPointerLeave: () => hold(key, false),
    onPointerCancel: () => hold(key, false),
    onContextMenu: (e) => e.preventDefault(),
  });

  const handleLoadVideo = useCallback((id) => {
    setLoadedVideos((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }, []);

  const progressPct = Math.round(hud.progress * 100);

  return (
    <div className="fixed inset-0 bg-[#0a0a0b] text-zinc-100 overflow-hidden select-none">
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between gap-3 border-b border-white/10 bg-zinc-950/80 px-3 sm:px-5 py-2.5 backdrop-blur">
        <div className="flex items-center gap-3 min-w-0">
          <Link to="/" className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm font-medium text-zinc-200 hover:border-accent hover:text-accent">
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Exit game</span>
            <span className="sm:hidden">Exit</span>
          </Link>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-semibold text-white truncate">Mehedi Hasan — Portfolio World</p>
            <p className="text-[10px] sm:text-[11px] text-zinc-500 truncate">Walk the road to discover my work</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTravelOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm text-zinc-200 hover:border-accent hover:text-accent"
            aria-expanded={travelOpen}
            aria-controls="travel-menu"
          >
            <MapPin className="h-4 w-4" />
            <span className="hidden sm:inline">Quick travel</span>
          </button>
        </div>
      </div>

      {/* Quick travel */}
      {travelOpen && (
        <div id="travel-menu" className="absolute top-[62px] right-3 sm:right-5 z-50 w-[min(92vw,340px)] rounded-xl border border-white/10 bg-zinc-950/95 p-3 shadow-2xl backdrop-blur">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">Jump to a stop</p>
          <div className="max-h-[50vh] overflow-auto space-y-1">
            {STOPS.map((s) => (
              <button
                key={s.id}
                onClick={() => jumpToStop(s.id)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-white/5 ${nearStopId === s.id ? "text-accent" : "text-zinc-200"}`}
              >
                <span className="truncate">{s.kind === "project" ? (s.shortLabel || s.label) : s.label}</span>
                <span className="ml-2 text-[10px] text-zinc-600">{Math.round((s.x / WORLD_WIDTH) * 100)}%</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* World viewport */}
      <div ref={viewportRef} className="absolute inset-0 top-[57px] bottom-[88px] sm:bottom-[96px] overflow-hidden touch-pan-y" aria-label="Portfolio game world" role="application">
        {/* Parallax sky */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #09090b 0%, #111827 45%, #18181b 100%)" }} />
        {!reducedMotion && (
          <>
            <div className="absolute inset-x-0 top-8 h-24 opacity-40" style={{ backgroundImage: "radial-gradient(circle at 15% 40%, rgba(201,168,106,0.18) 0 2px, transparent 2px), radial-gradient(circle at 65% 20%, rgba(255,255,255,0.12) 0 1px, transparent 1px), radial-gradient(circle at 85% 60%, rgba(255,255,255,0.1) 0 1px, transparent 1px)", backgroundSize: "100% 100%" }} />
            <div className="absolute left-[10%] top-10 h-20 w-20 rounded-full bg-accent/10 blur-2xl" />
          </>
        )}
        {/* Far mountains */}
        <div className="absolute bottom-[120px] left-0 h-48 w-full opacity-50" style={{ background: "linear-gradient(180deg, transparent, rgba(39,39,42,0.0) 20%, #1c1c20 100%)", clipPath: "polygon(0% 100%, 0% 70%, 8% 55%, 16% 72%, 28% 38%, 40% 65%, 52% 30%, 62% 58%, 74% 35%, 86% 62%, 100% 45%, 100% 100%)" }} />
        {/* Mid buildings silhouette */}
        <div ref={midRef} className="absolute bottom-[120px] left-0 h-40 w-[200%] opacity-30 will-change-transform" style={{ backgroundImage: "repeating-linear-gradient(90deg, #27272a 0 40px, #1f1f23 40px 90px, #2a2a2f 90px 130px)", clipPath: "polygon(0 100%,0 55%,4% 55%,4% 30%,8% 30%,8% 60%,12% 60%,12% 20%,16% 20%,16% 65%,22% 65%,22% 35%,28% 35%,28% 55%,34% 55%,34% 25%,40% 25%,40% 60%,46% 60%,46% 40%,52% 40%,52% 15%,58% 15%,58% 60%,64% 60%,64% 35%,70% 35%,70% 55%,76% 55%,76% 25%,82% 25%,82% 65%,88% 65%,88% 30%,94% 30%,94% 50%,100% 50%,100% 100%)" }} />

        {/* World layer (moves with camera) */}
        <div ref={worldRef} className="absolute left-0 top-0 h-full will-change-transform" style={{ width: WORLD_WIDTH }}>
          {/* ground / road */}
          <div className="absolute left-0 right-0" style={{ top: GROUND_Y, height: 160 }}>
            <div className="h-6 border-y border-white/10 bg-zinc-800/90" />
            <div className="h-[96px] bg-[#1a1a1d] relative overflow-hidden">
              <div className="absolute top-1/2 left-0 right-0 h-[3px] -translate-y-1/2" style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(201,168,106,0.7) 0 36px, transparent 36px 72px)" }} />
            </div>
            <div className="h-8 bg-zinc-900/90 border-t border-white/5" />
          </div>

          {/* Distance markers / decor */}
          {STOPS.filter(s => s.kind !== "project" || true).map((stop) => (
            <div key={`pole-${stop.id}`} className="absolute bottom-[120px]" style={{ left: stop.x - 1 }}>
              <div className="h-24 w-[2px] bg-white/10" />
              <div className="absolute -top-1 -left-1 h-2.5 w-2.5 rounded-full" style={{ background: nearStopId === stop.id ? '#c9a86a' : 'rgba(255,255,255,0.2)' }} />
            </div>
          ))}

          {/* Buildings */}
          {STOPS.filter((s) => s.kind !== "start").map((stop) => (
            <Building key={stop.id} stop={stop} isNear={nearStopId === stop.id} isActive={activeStopId === stop.id} />
          ))}

          {/* Start marker */}
          <div className="absolute bottom-[130px]" style={{ left: 90 }}>
            <div className="rounded-xl border border-accent/30 bg-zinc-950/80 px-4 py-3 shadow-lg">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent">Start</p>
              <p className="mt-1 text-lg font-black text-white">Mehedi Hasan</p>
              <p className="text-xs text-zinc-400">Frontend Software Engineer</p>
            </div>
          </div>

          {/* Finish hint */}
          <div className="absolute bottom-[130px]" style={{ left: WORLD_WIDTH - 260 }}>
            <div className="rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-sm text-zinc-400">
              <p className="font-semibold text-white">You reached the end 🎉</p>
              <p className="text-xs mt-1">Use quick travel or walk back.</p>
            </div>
          </div>

          {/* Player */}
          <div ref={playerRef} className="absolute left-0 top-0 will-change-transform" style={{ width: PLAYER_W, height: PLAYER_H }}>
            {nearStop && !activeStopId && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-accent/40 bg-zinc-950/90 px-3 py-1 text-[10px] font-semibold text-accent shadow-lg">
                Press E / Open
              </div>
            )}
            <Character facing={hud.facing} moving={hud.moving} running={hud.running} reducedMotion={reducedMotion} />
          </div>
        </div>

        {/* HUD */}
        <div className="pointer-events-none absolute left-3 top-3 z-30 rounded-lg border border-white/10 bg-zinc-950/70 px-3 py-2 text-[11px] text-zinc-300 backdrop-blur">
          <p><span className="text-zinc-500">Near:</span> <span className="text-white font-medium">{nearStop ? (nearStop.shortLabel || nearStop.label) : "Walk to a building"}</span></p>
          <p className="mt-0.5 text-zinc-500">Progress: <span className="text-accent">{progressPct}%</span></p>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-zinc-950/90 px-3 sm:px-5 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div className="hidden md:flex items-center gap-3 text-xs text-zinc-400">
            <span className="rounded border border-white/10 px-2 py-1 text-zinc-300">A / ←</span>
            <span className="rounded border border-white/10 px-2 py-1 text-zinc-300">D / →</span>
            <span>move</span>
            <span className="rounded border border-white/10 px-2 py-1 text-zinc-300">Shift</span>
            <span>run</span>
            <span className="rounded border border-white/10 px-2 py-1 text-zinc-300">E / Enter</span>
            <span>open</span>
            <span className="rounded border border-white/10 px-2 py-1 text-zinc-300">Esc</span>
            <span>close</span>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              {...bindHold("left")}
              className="h-14 w-14 rounded-2xl border border-white/15 bg-white/5 text-white active:bg-accent/20 active:border-accent touch-none"
              aria-label="Move left"
            >
              <ChevronLeft className="mx-auto h-6 w-6" />
            </button>
            <button
              {...bindHold("right")}
              className="h-14 w-14 rounded-2xl border border-white/15 bg-white/5 text-white active:bg-accent/20 active:border-accent touch-none"
              aria-label="Move right"
            >
              <ChevronRight className="mx-auto h-6 w-6" />
            </button>
            <button
              {...bindHold("run")}
              className="h-14 px-4 rounded-2xl border border-white/15 bg-white/5 text-xs font-semibold text-white active:bg-accent/20 active:border-accent touch-none"
              aria-label="Hold to run"
            >
              RUN
            </button>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={openNear}
              disabled={!nearStop || !!activeStopId}
              className="h-14 md:h-10 px-5 rounded-2xl md:rounded-lg bg-accent text-zinc-950 font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-accent/90"
            >
              {nearStop ? `Open ${nearStop.kind === "project" ? (nearStop.shortLabel || "Project") : nearStop.label}` : "Get closer"}
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {activeStop && (
        <Modal title={activeStop.kind === "project" ? activeStop.label : activeStop.label} onClose={closeModal}>
          <StopContent stop={activeStop} loadedVideos={loadedVideos} onLoadVideo={handleLoadVideo} />
        </Modal>
      )}
    </div>
  );
}
