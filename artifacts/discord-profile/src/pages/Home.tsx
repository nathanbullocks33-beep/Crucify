import { useEffect, useRef, useState, useCallback } from "react";

const AVATAR_URL = "/avatar.jpg";
const MUSIC_SRC = "/nevada.mp3";
const TRACK_NAME = "Nevada";
const TRACK_ARTIST = "YoungBoy Never Broke Again";
const COVER_ART = "/nevada-cover.png";

const NAV_BUTTONS = [
  { label: "Csint", link: "https://discord.gg/Z7vnbJRhV3" },
  { label: "Add Me", link: "https://discord.gg/HXVmY8j5" },
  { label: "Fias Script", link: "https://discord.gg/Gr2dE3B7Bw" },
];

function DiscordIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.102 18.08.114 18.1.131 18.11a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

function Snow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const flakes: { x: number; y: number; r: number; d: number; speed: number; opacity: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 200; i++) {
      flakes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 2 + 0.3,
        d: Math.random() * 60,
        speed: Math.random() * 1.0 + 0.2,
        opacity: Math.random() * 0.55 + 0.1,
      });
    }

    let angle = 0;
    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      angle += 0.004;
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${f.opacity})`;
        ctx.fill();
        f.y += f.speed;
        f.x += Math.sin(angle + f.d) * 0.35;
        if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
        if (f.x > canvas.width) f.x = 0;
        if (f.x < 0) f.x = canvas.width;
      }
      animId = requestAnimationFrame(draw);
    }
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }} />;
}

function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [needsClick, setNeedsClick] = useState(false);
  const bars = 28;

  const tryPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setPlaying(true);
      setNeedsClick(false);
    } catch {
      setNeedsClick(true);
    }
  }, []);

  useEffect(() => {
    tryPlay();
    const onInteract = () => { tryPlay(); document.removeEventListener("click", onInteract); };
    document.addEventListener("click", onInteract);
    return () => document.removeEventListener("click", onInteract);
  }, [tryPlay]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setProgress(audio.duration ? audio.currentTime / audio.duration : 0);
    const onLoaded = () => setDuration(audio.duration);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("ended", () => { audio.currentTime = 0; audio.play(); });
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onLoaded);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) { audio.pause(); setPlaying(false); }
    else { await audio.play(); setPlaying(true); setNeedsClick(false); }
  };

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  return (
    <div style={{
      position: "fixed", bottom: "16px", left: "50%", transform: "translateX(-50%)",
      zIndex: 50, width: "min(320px, calc(100vw - 32px))",
      background: "rgba(10,10,14,0.92)", backdropFilter: "blur(12px)",
      borderRadius: "12px", border: "1px solid rgba(255,255,255,0.07)",
      boxShadow: "0 4px 32px rgba(0,0,0,0.8)", padding: "12px 14px",
      display: "flex", flexDirection: "column", gap: "8px",
    }}>
      <audio ref={audioRef} src={MUSIC_SRC} preload="auto" loop />

      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{ position: "relative", flexShrink: 0 }}>
          <img src={COVER_ART} alt="cover" style={{
            width: "44px", height: "44px", borderRadius: "6px", objectFit: "cover",
            display: "block", boxShadow: "0 2px 10px rgba(0,0,0,0.6)",
          }} />
          {playing && (
            <div style={{
              position: "absolute", inset: 0, borderRadius: "6px",
              background: "rgba(0,0,0,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <div style={{ display: "flex", alignItems: "flex-end", gap: "2px", height: "16px" }}>
                {[1, 0.5, 0.8, 0.4, 0.9].map((h, i) => (
                  <div key={i} style={{
                    width: "2px", borderRadius: "1px", background: "#fff",
                    height: `${h * 14}px`,
                    animation: "bounce 0.8s ease-in-out infinite alternate",
                    animationDelay: `${i * 120}ms`,
                  }} />
                ))}
              </div>
            </div>
          )}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: "12px", fontWeight: "700", color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {TRACK_NAME}
          </div>
          <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.45)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginTop: "1px" }}>
            {needsClick ? "click anywhere to play" : TRACK_ARTIST}
          </div>
        </div>

        <button onClick={togglePlay} style={{
          width: "30px", height: "30px", borderRadius: "50%", border: "none",
          background: "rgba(88,101,242,0.85)", cursor: "pointer", flexShrink: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#fff", transition: "background 0.15s",
        }}>
          {playing ? (
            <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor">
              <rect x="1" y="1" width="3.5" height="10" rx="1"/><rect x="7.5" y="1" width="3.5" height="10" rx="1"/>
            </svg>
          ) : (
            <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor">
              <path d="M2 1.5l9 4.5-9 4.5z"/>
            </svg>
          )}
        </button>
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: "2px", height: "20px" }}>
        {Array.from({ length: bars }).map((_, i) => {
          const base = 0.25 + 0.75 * Math.abs(Math.sin(i * 0.7));
          const h = playing ? `${4 + base * 16}px` : "3px";
          return (
            <div key={i} style={{
              flex: 1, height: h, borderRadius: "1px",
              background: i / bars < progress ? "#5865F2" : "rgba(255,255,255,0.12)",
              transition: playing ? "height 0.5s ease" : "none",
            }} />
          );
        })}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "9px", color: "rgba(255,255,255,0.3)" }}>
        <span>{fmt(duration * progress)}</span>
        <span>{duration ? fmt(duration) : "--:--"}</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#000",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Snow />

      {/* ── NAV BAR ── */}
      <nav className="nav-bar">
        {NAV_BUTTONS.map((btn) => (
          <a
            key={btn.label}
            href={btn.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "7px",
              padding: "8px 18px",
              borderRadius: "8px",
              background: "#000",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.75)",
              fontSize: "12.5px",
              fontWeight: "600",
              textDecoration: "none",
              letterSpacing: "0.2px",
              transition: "all 0.18s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = "rgba(88,101,242,0.5)";
              el.style.color = "#fff";
              el.style.transform = "translateY(-1px)";
              el.style.boxShadow = "0 4px 16px rgba(0,0,0,0.5)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = "rgba(255,255,255,0.1)";
              el.style.color = "rgba(255,255,255,0.75)";
              el.style.transform = "translateY(0)";
              el.style.boxShadow = "none";
            }}
          >
            <DiscordIcon size={14} />
            {btn.label}
          </a>
        ))}
      </nav>

      {/* ── PROFILE CARD (horizontal / slick) ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 10,
          padding: "20px",
        }}
      >
        <div className="profile-card">
          {/* Avatar panel */}
          <div className="profile-avatar-panel">
            <div style={{ position: "relative" }}>
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  padding: "2px",
                  background: "linear-gradient(135deg, #5865F2, #7289DA)",
                  boxShadow: "0 0 16px rgba(88,101,242,0.35)",
                }}
              >
                <img
                  src={AVATAR_URL}
                  alt="Crucify"
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    display: "block",
                  }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://cdn.discordapp.com/embed/avatars/0.png";
                  }}
                />
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: "1px",
                  right: "1px",
                  width: "13px",
                  height: "13px",
                  borderRadius: "50%",
                  background: "#23a55a",
                  border: "2px solid #080808",
                  boxShadow: "0 0 6px rgba(35,165,90,0.7)",
                }}
                className="status-pulse"
              />
            </div>
          </div>

          {/* Info panel */}
          <div className="profile-info-panel">
            <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
              <span className="profile-name">Crucify</span>
              <span className="profile-tag">slaughterbrokeniggas</span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <span style={{ color: "#5865F2", opacity: 0.8 }}>
                <DiscordIcon size={11} />
              </span>
              <span style={{ fontSize: "10.5px", color: "rgba(255,255,255,0.35)", fontWeight: "500" }}>
                Discord Profile
              </span>
            </div>

            <div style={{ height: "1px", background: "rgba(255,255,255,0.05)", margin: "2px 0" }} />

            <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
              {["Nitro", "Early Supporter", "Hypesquad"].map((badge) => (
                <span
                  key={badge}
                  style={{
                    fontSize: "9px",
                    padding: "2px 7px",
                    borderRadius: "4px",
                    background: "rgba(88,101,242,0.1)",
                    border: "1px solid rgba(88,101,242,0.18)",
                    color: "#8fa3ff",
                    fontWeight: "600",
                    letterSpacing: "0.2px",
                    textTransform: "uppercase",
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <MusicPlayer />
    </div>
  );
}
