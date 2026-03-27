import { useEffect, useRef, useState, useCallback } from "react";

const SONGS = [
  {
    id: 1,
    title: "Sticks & Stones",
    artist: "NLE Choppa",
    spotifyId: "2umdwsJRuFHBRw8TCQmYbq",
    duration: 147,
    color: "#1a0a2e",
    accent: "#7c3aed",
    emoji: "🎵",
  },
  {
    id: 2,
    title: "Murder On My Mind",
    artist: "YNW Melly",
    spotifyId: "2cEnKRR4dYBB2VA1mjlb1z",
    duration: 186,
    color: "#1a0a0a",
    accent: "#dc2626",
    emoji: "🎶",
  },
  {
    id: 3,
    title: "Outside",
    artist: "Polo G",
    spotifyId: "07kVdrvjxzNaqkKhKEWnqp",
    duration: 198,
    color: "#0a1a0a",
    accent: "#16a34a",
    emoji: "🎤",
  },
];

const NAV_BUTTONS = [
  {
    label: "Csint",
    link: "https://discord.gg/Z7vnbJRhV3",
    color: "#5865F2",
  },
  {
    label: "Add Me",
    link: "https://discord.gg/HXVmY8j5",
    color: "#5865F2",
  },
  {
    label: "Fias Script",
    link: "https://discord.gg/Gr2dE3B7Bw",
    color: "#5865F2",
  },
];

function DiscordIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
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
    const flakes: {
      x: number;
      y: number;
      r: number;
      d: number;
      speed: number;
      opacity: number;
    }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 180; i++) {
      flakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3 + 0.5,
        d: Math.random() * 50,
        speed: Math.random() * 1.5 + 0.3,
        opacity: Math.random() * 0.7 + 0.2,
      });
    }

    let angle = 0;

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      angle += 0.005;

      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
        ctx.fill();

        f.y += f.speed;
        f.x += Math.sin(angle + f.d) * 0.5;

        if (f.y > canvas.height) {
          f.y = -5;
          f.x = Math.random() * canvas.width;
        }
        if (f.x > canvas.width) f.x = 0;
        if (f.x < 0) f.x = canvas.width;
      }

      animId = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function Home() {
  const [currentSongIdx, setCurrentSongIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const song = SONGS[currentSongIdx];

  const clearTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    clearTimer();
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setElapsed((prev) => {
          if (prev >= song.duration) {
            const next = (currentSongIdx + 1) % SONGS.length;
            setCurrentSongIdx(next);
            setElapsed(0);
            setProgress(0);
            return 0;
          }
          setProgress(((prev + 1) / song.duration) * 100);
          return prev + 1;
        });
      }, 1000);
    }
    return clearTimer;
  }, [isPlaying, currentSongIdx, song.duration, clearTimer]);

  const handlePrev = () => {
    setCurrentSongIdx((prev) => (prev - 1 + SONGS.length) % SONGS.length);
    setElapsed(0);
    setProgress(0);
  };

  const handleNext = () => {
    setCurrentSongIdx((prev) => (prev + 1) % SONGS.length);
    setElapsed(0);
    setProgress(0);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    const newElapsed = Math.floor(pct * song.duration);
    setElapsed(newElapsed);
    setProgress(pct * 100);
  };

  return (
    <div
      className="relative min-h-screen flex flex-col"
      style={{
        background:
          "linear-gradient(135deg, #0a0a0f 0%, #0d0d1a 40%, #080810 100%)",
      }}
    >
      <Snow />

      {/* Nav Bar */}
      <nav
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          padding: "20px 24px 16px",
          flexWrap: "wrap",
        }}
      >
        {NAV_BUTTONS.map((btn) => (
          <a
            key={btn.label}
            href={btn.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "9px 20px",
              borderRadius: "8px",
              background: "rgba(88, 101, 242, 0.15)",
              border: "1px solid rgba(88, 101, 242, 0.4)",
              color: "#e0e3ff",
              fontSize: "13px",
              fontWeight: "600",
              textDecoration: "none",
              letterSpacing: "0.3px",
              transition: "all 0.2s ease",
              backdropFilter: "blur(8px)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "rgba(88, 101, 242, 0.3)";
              el.style.borderColor = "rgba(88, 101, 242, 0.7)";
              el.style.transform = "translateY(-1px)";
              el.style.boxShadow = "0 4px 20px rgba(88, 101, 242, 0.25)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "rgba(88, 101, 242, 0.15)";
              el.style.borderColor = "rgba(88, 101, 242, 0.4)";
              el.style.transform = "translateY(0)";
              el.style.boxShadow = "none";
            }}
          >
            <DiscordIcon size={16} />
            {btn.label}
          </a>
        ))}
      </nav>

      {/* Main Content */}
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
        <div
          style={{
            background:
              "linear-gradient(145deg, rgba(20,20,35,0.95) 0%, rgba(12,12,22,0.98) 100%)",
            border: "1px solid rgba(88, 101, 242, 0.25)",
            borderRadius: "20px",
            padding: "40px",
            width: "100%",
            maxWidth: "400px",
            textAlign: "center",
            backdropFilter: "blur(20px)",
            boxShadow:
              "0 0 40px rgba(88, 101, 242, 0.15), 0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)",
          }}
          className="profile-glow"
        >
          {/* Avatar */}
          <div style={{ position: "relative", display: "inline-block", marginBottom: "20px" }}>
            <div
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                padding: "3px",
                background: "linear-gradient(135deg, #5865F2, #7289DA, #99aab5)",
                display: "inline-block",
              }}
            >
              <img
                src="https://media.discordapp.net/attachments/1481491303920566436/1485474722304229557/IMG_2420.jpg?ex=69c745a4&is=69c5f424&hm=0e5bb19e88706bb3f4b7cf749801db9865843956678e36811c614b1315b0025d&=&format=webp&width=578&height=605"
                alt="Crucify"
                style={{
                  width: "114px",
                  height: "114px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  display: "block",
                }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://cdn.discordapp.com/embed/avatars/0.png";
                }}
              />
            </div>
            {/* Online indicator */}
            <div
              style={{
                position: "absolute",
                bottom: "6px",
                right: "6px",
                width: "18px",
                height: "18px",
                borderRadius: "50%",
                background: "#23a55a",
                border: "3px solid #0d0d1a",
              }}
              className="status-pulse"
            />
          </div>

          {/* Name */}
          <h1
            style={{
              fontSize: "22px",
              fontWeight: "800",
              color: "#ffffff",
              marginBottom: "6px",
              letterSpacing: "-0.3px",
              textShadow: "0 0 20px rgba(88,101,242,0.4)",
            }}
          >
            Crucify
          </h1>
          <p
            style={{
              fontSize: "13px",
              color: "rgba(255,255,255,0.4)",
              marginBottom: "20px",
              fontStyle: "italic",
            }}
          >
            slaughterbrokeniggas
          </p>

          {/* Divider */}
          <div
            style={{
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, rgba(88,101,242,0.4), transparent)",
              marginBottom: "20px",
            }}
          />

          {/* Discord Tag */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              marginBottom: "16px",
            }}
          >
            <span style={{ color: "#5865F2" }}>
              <DiscordIcon size={18} />
            </span>
            <span
              style={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.6)",
                fontWeight: "500",
              }}
            >
              Discord Profile
            </span>
          </div>

          {/* Badges row */}
          <div
            style={{
              display: "flex",
              gap: "8px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {["Nitro", "Early Supporter", "Hypesquad"].map((badge) => (
              <span
                key={badge}
                style={{
                  fontSize: "11px",
                  padding: "3px 10px",
                  borderRadius: "20px",
                  background: "rgba(88,101,242,0.15)",
                  border: "1px solid rgba(88,101,242,0.3)",
                  color: "#a5aeff",
                  fontWeight: "600",
                  letterSpacing: "0.3px",
                }}
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Music Player */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          background:
            "linear-gradient(180deg, transparent 0%, rgba(5,5,12,0.97) 30%)",
          padding: "16px 24px 24px",
        }}
      >
        <div
          style={{
            maxWidth: "680px",
            margin: "0 auto",
            background: "rgba(15,15,25,0.9)",
            border: "1px solid rgba(88,101,242,0.2)",
            borderRadius: "16px",
            padding: "16px 20px",
            backdropFilter: "blur(20px)",
            boxShadow: "0 -8px 40px rgba(0,0,0,0.3)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            {/* Album Art */}
            <div style={{ position: "relative", flexShrink: 0 }}>
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "10px",
                  background: `linear-gradient(135deg, ${song.color}, ${song.accent}33)`,
                  border: `1px solid ${song.accent}55`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "22px",
                  boxShadow: `0 0 12px ${song.accent}44`,
                }}
                className={isPlaying ? "spinning" : ""}
              >
                {song.emoji}
              </div>
            </div>

            {/* Song Info + Controls */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "4px",
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <p
                    style={{
                      fontSize: "14px",
                      fontWeight: "700",
                      color: "#fff",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {song.title}
                  </p>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "rgba(255,255,255,0.5)",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {song.artist}
                  </p>
                </div>

                {/* Spotify link */}
                <a
                  href={`https://open.spotify.com/track/${song.spotifyId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open in Spotify"
                  style={{
                    color: "#1DB954",
                    flexShrink: 0,
                    marginLeft: "12px",
                    transition: "transform 0.2s",
                    display: "flex",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.transform =
                      "scale(1.15)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.transform =
                      "scale(1)")
                  }
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#1DB954">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                  </svg>
                </a>
              </div>

              {/* Progress bar */}
              <div
                onClick={handleProgressClick}
                style={{
                  height: "4px",
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: "2px",
                  cursor: "pointer",
                  marginBottom: "6px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${progress}%`,
                    background:
                      "linear-gradient(90deg, #5865F2, #7289DA)",
                    borderRadius: "2px",
                    transition: "width 0.5s linear",
                  }}
                />
              </div>

              {/* Time + Controls */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)" }}
                >
                  {formatTime(elapsed)} / {formatTime(song.duration)}
                </span>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                  }}
                >
                  {/* Prev */}
                  <button
                    onClick={handlePrev}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "rgba(255,255,255,0.6)",
                      padding: "2px",
                      display: "flex",
                      transition: "color 0.15s",
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLButtonElement).style.color =
                        "#fff")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLButtonElement).style.color =
                        "rgba(255,255,255,0.6)")
                    }
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
                    </svg>
                  </button>

                  {/* Play/Pause */}
                  <button
                    onClick={() => setIsPlaying((p) => !p)}
                    style={{
                      background: "#5865F2",
                      border: "none",
                      borderRadius: "50%",
                      width: "36px",
                      height: "36px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      boxShadow: "0 0 12px rgba(88,101,242,0.5)",
                      transition: "transform 0.15s, box-shadow 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.transform =
                        "scale(1.1)";
                      (
                        e.currentTarget as HTMLButtonElement
                      ).style.boxShadow =
                        "0 0 20px rgba(88,101,242,0.7)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.transform =
                        "scale(1)";
                      (
                        e.currentTarget as HTMLButtonElement
                      ).style.boxShadow =
                        "0 0 12px rgba(88,101,242,0.5)";
                    }}
                  >
                    {isPlaying ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </button>

                  {/* Next */}
                  <button
                    onClick={handleNext}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "rgba(255,255,255,0.6)",
                      padding: "2px",
                      display: "flex",
                      transition: "color 0.15s",
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLButtonElement).style.color =
                        "#fff")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLButtonElement).style.color =
                        "rgba(255,255,255,0.6)")
                    }
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6 18l8.5-6L6 6v12zm2.5-6 6-4.3v8.5L8.5 12zM16 6h2v12h-2z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Song list indicators */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "6px",
              marginTop: "12px",
            }}
          >
            {SONGS.map((s, i) => (
              <button
                key={s.id}
                onClick={() => {
                  setCurrentSongIdx(i);
                  setElapsed(0);
                  setProgress(0);
                }}
                title={`${s.title} — ${s.artist}`}
                style={{
                  width: i === currentSongIdx ? "24px" : "6px",
                  height: "6px",
                  borderRadius: "3px",
                  background:
                    i === currentSongIdx
                      ? "#5865F2"
                      : "rgba(255,255,255,0.2)",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  transition: "all 0.25s ease",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
