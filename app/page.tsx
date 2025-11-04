"use client";
import { useEffect, useMemo, useRef, useState } from 'react';

type Scene = {
  id: string;
  title: string;
  subtitle?: string;
  durationMs: number;
};

const SCENES: Scene[] = [
  {
    id: 's1',
    title: '|| ???? ?????? ??? ||',
    subtitle:
      '????????? ?????? ????????? ???????\n?????????? ???? ?? ??? ???????????? ???????',
    durationMs: 5000,
  },
  {
    id: 's2',
    title:
      'Mr. Bharatbhai Patel and Mrs. Bhavanaben Patel',
    subtitle: 'cordially invite you to the wedding of their beloved daughter',
    durationMs: 5000,
  },
  {
    id: 's3',
    title: 'Save the Date!',
    subtitle: 'Dhruva Patel weds Prakhar Patel',
    durationMs: 5000,
  },
  {
    id: 's4',
    title: 'Vibrant Haldi Ceremony',
    subtitle: 'Saturday, 29th November 2025',
    durationMs: 5000,
  },
  {
    id: 's5',
    title: 'The Wedding Ceremony',
    subtitle: 'Sunday, 30th November 2025',
    durationMs: 5000,
  },
  {
    id: 's6',
    title: 'Venue',
    subtitle:
      'Nr. Shyam Vihar Society, Sander Dabhadi Road, Sander, Patan',
    durationMs: 6000,
  },
  {
    id: 's7',
    title: 'With Best Compliments',
    subtitle: 'We await your presence!'
      ,
    durationMs: 5000,
  },
];

function useTicker(isPlaying: boolean, currentIndex: number) {
  const [progress, setProgress] = useState(0);
  const raf = useRef<number | null>(null);
  const startAt = useRef<number>(0);

  useEffect(() => {
    if (!isPlaying) {
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = null;
      return;
    }
    const sceneDuration = SCENES[currentIndex]?.durationMs ?? 5000;
    startAt.current = performance.now();

    const loop = () => {
      const now = performance.now();
      const elapsed = now - startAt.current;
      const pct = Math.min(1, elapsed / sceneDuration);
      setProgress(pct);
      if (pct < 1) {
        raf.current = requestAnimationFrame(loop);
      }
    };
    raf.current = requestAnimationFrame(loop);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = null;
    };
  }, [isPlaying, currentIndex]);

  return progress;
}

export default function Page() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [loopAll, setLoopAll] = useState(true);
  const totalDuration = useMemo(() => SCENES.reduce((a, s) => a + s.durationMs, 0), []);

  const progress = useTicker(isPlaying, current);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => {
      const next = current + 1;
      if (next < SCENES.length) {
        setCurrent(next);
      } else if (loopAll) {
        setCurrent(0);
      } else {
        setIsPlaying(false);
      }
    }, SCENES[current]?.durationMs ?? 5000);
    return () => clearTimeout(timer);
  }, [current, isPlaying, loopAll]);

  const goPrev = () => setCurrent((c) => Math.max(0, c - 1));
  const goNext = () => setCurrent((c) => Math.min(SCENES.length - 1, c + 1));

  return (
    <>
      <header className="header">
        <div className="brand">Dhruva ? Prakhar</div>
        <div className="controls">
          <button className="button" onClick={() => setIsPlaying((p) => !p)}>
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button className="button" onClick={goPrev}>Previous</button>
          <button className="button" onClick={goNext}>Next</button>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input type="checkbox" checked={loopAll} onChange={(e) => setLoopAll(e.target.checked)} /> Loop
          </label>
        </div>
      </header>

      <main className="main">
        <section className="stage">
          <div className="backdrop" />
          <ParticleField />
          {SCENES.map((scene, idx) => (
            <div key={scene.id} className={`scene ${idx === current ? 'active' : ''}`}>
              <h1 className="title" style={{ fontSize: 'clamp(28px, 5vw, 58px)' }}>
                <span className="em">{scene.title}</span>
              </h1>
              {scene.subtitle && (
                <p className="subtitle" style={{ whiteSpace: 'pre-line', fontSize: 'clamp(14px, 2.2vw, 22px)' }}>
                  {scene.subtitle}
                </p>
              )}
            </div>
          ))}
          <div className="progress">
            <div className="bar" style={{ width: `${progress * 100}%` }} />
          </div>
        </section>
        <aside className="panel">
          <h3>Script</h3>
          <div className="sceneList">
            {SCENES.map((s, i) => (
              <div key={s.id} className="sceneItem" style={{ outline: i === current ? '2px solid rgba(212,175,55,0.5)' : 'none' }}>
                <div className="label">Scene {i + 1}</div>
                <div className="content">
                  <strong>{s.title}</strong>
                  {s.subtitle ? <div style={{ color: 'var(--muted)', marginTop: 4 }}>{s.subtitle}</div> : null}
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, fontSize: 12, color: 'var(--muted)' }}>
            Style: Cinematic, high-quality, elegant 3D-inspired animation.
          </div>
        </aside>
      </main>

      <footer className="footer">
        <div>Total duration: {(totalDuration / 1000).toFixed(0)}s</div>
        <div>Made with Next.js</div>
      </footer>
    </>
  );
}

function ParticleField() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const count = 80;
    const nodes: HTMLDivElement[] = [];
    for (let i = 0; i < count; i++) {
      const d = document.createElement('div');
      d.className = 'spark';
      const size = Math.random() * 2 + 1;
      d.style.width = `${size}px`;
      d.style.height = `${size}px`;
      d.style.left = `${Math.random() * 100}%`;
      d.style.bottom = `${Math.random() * 60}%`;
      d.style.animationDuration = `${8 + Math.random() * 10}s`;
      d.style.animationDelay = `${Math.random() * 6}s`;
      d.style.opacity = `${0.4 + Math.random() * 0.6}`;
      nodes.push(d);
      el.appendChild(d);
    }
    return () => {
      nodes.forEach((n) => n.remove());
    };
  }, []);
  return <div className="particles" ref={containerRef} />;
}
