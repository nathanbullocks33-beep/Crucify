import { useEffect, useRef, useState } from "react";

const SONGS = [
  {
    id: 1,
    title: "Sticks & Stones",
    artist: "NLE Choppa",
    spotifyId: "2umdwsJRuFHBRw8TCQmYbq",
  },
  {
    id: 2,
    title: "Murder On My Mind",
    artist: "YNW Melly",
    spotifyId: "2cEnKRR4dYBB2VA1mjlb1z",
  },
  {
    id: 3,
    title: "Outside",
    artist: "Polo G",
    spotifyId: "07kVdrvjxzNaqkKhKEWnqp",
  },
];

const NAV_BUTTONS = [
  { label: "Csint", link: "https://discord.gg/Z7vnbJRhV3" },
  { label: "Add Me", link: "https://discord.gg/HXVmY8j5" },
  { label: "Fias Script", link: "https://discord.gg/Gr2dE3B7Bw" },
];

function DiscordIcon({ size = 18 }: { size?: number }) {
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
        r: Math.random() * 2.5 + 0.3,
        d: Math.random() * 60,
        speed: Math.random() * 1.2 + 0.3,
        opacity: Math.random() * 0.65 + 0.15,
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
        f.x += Math.sin(angle + f.d) * 0.4;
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

export default function Home() {
  const [activeSong, setActiveSong] = useState(0);

  const song = SONGS[activeSong];

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#000000",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Snow />

      {/* Subtle radial glow in center */}
      <div
        style={{
          position: "fixed",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(88,101,242,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── NAV BAR ── */}
      <nav
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          padding: "22px 24px 14px",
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
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "9px 22px",
              borderRadius: "9px",
              background: "rgba(88,101,242,0.1)",
              border: "1px solid rgba(88,101,242,0.35)",
              color: "#c9ccff",
              fontSize: "13px",
              fontWeight: "600",
              textDecoration: "none",
              letterSpacing: "0.25px",
              transition: "all 0.2s ease",
              backdropFilter: "blur(10px)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "rgba(88,101,242,0.22)";
              el.style.borderColor = "rgba(88,101,242,0.65)";
              el.style.transform = "translateY(-2px)";
              el.style.boxShadow = "0 6px 24px rgba(88,101,242,0.22)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "rgba(88,101,242,0.1)";
              el.style.borderColor = "rgba(88,101,242,0.35)";
              el.style.transform = "translateY(0)";
              el.style.boxShadow = "none";
            }}
          >
            <DiscordIcon size={15} />
            {btn.label}
          </a>
        ))}
      </nav>

      {/* ── PROFILE CARD ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 10,
          padding: "16px 20px",
        }}
      >
        <div
          style={{
            background: "linear-gradient(160deg, #0d0d0d 0%, #080808 100%)",
            border: "1px solid rgba(88,101,242,0.22)",
            borderRadius: "22px",
            padding: "38px 40px 34px",
            width: "100%",
            maxWidth: "390px",
            textAlign: "center",
            backdropFilter: "blur(30px)",
            boxShadow:
              "0 0 60px rgba(88,101,242,0.1), 0 24px 80px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.04)",
          }}
        >
          {/* Avatar */}
          <div style={{ position: "relative", display: "inline-block", marginBottom: "22px" }}>
            <div
              style={{
                width: "118px",
                height: "118px",
                borderRadius: "50%",
                padding: "3px",
                background: "linear-gradient(135deg, #5865F2 0%, #7289DA 50%, #3a4bc4 100%)",
                display: "inline-block",
                boxShadow: "0 0 30px rgba(88,101,242,0.35)",
              }}
            >
              <img
                src="https://media.discordapp.net/attachments/1481491303920566436/1485474722304229557/IMG_2420.jpg?ex=69c745a4&is=69c5f424&hm=0e5bb19e88706bb3f4b7cf749801db9865843956678e36811c614b1315b0025d&=&format=webp&width=578&height=605"
                alt="Crucify"
                style={{
                  width: "112px",
                  height: "112px",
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
                bottom: "5px",
                right: "5px",
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                background: "#23a55a",
                border: "3px solid #080808",
                boxShadow: "0 0 8px rgba(35,165,90,0.6)",
              }}
              className="status-pulse"
            />
          </div>

          {/* Name */}
          <h1
            style={{
              fontSize: "23px",
              fontWeight: "800",
              color: "#ffffff",
              marginBottom: "4px",
              letterSpacing: "-0.4px",
              textShadow: "0 0 24px rgba(88,101,242,0.45)",
            }}
          >
            Crucify
          </h1>
          <p
            style={{
              fontSize: "12.5px",
              color: "rgba(255,255,255,0.35)",
              marginBottom: "22px",
              fontStyle: "italic",
              letterSpacing: "0.2px",
            }}
          >
            slaughterbrokeniggas
          </p>

          {/* Divider */}
          <div
            style={{
              height: "1px",
              background: "linear-gradient(90deg, transparent, rgba(88,101,242,0.45), transparent)",
              marginBottom: "20px",
            }}
          />

          {/* Discord label */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "7px",
              background: "rgba(88,101,242,0.1)",
              border: "1px solid rgba(88,101,242,0.25)",
              borderRadius: "20px",
              padding: "5px 14px",
              marginBottom: "18px",
            }}
          >
            <span style={{ color: "#7289DA" }}><DiscordIcon size={14} /></span>
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.55)", fontWeight: "500" }}>
              Discord Profile
            </span>
          </div>

          {/* Badges */}
          <div style={{ display: "flex", gap: "7px", justifyContent: "center", flexWrap: "wrap" }}>
            {["Nitro", "Early Supporter", "Hypesquad"].map((badge) => (
              <span
                key={badge}
                style={{
                  fontSize: "10.5px",
                  padding: "3px 11px",
                  borderRadius: "20px",
                  background: "rgba(88,101,242,0.12)",
                  border: "1px solid rgba(88,101,242,0.28)",
                  color: "#8fa3ff",
                  fontWeight: "600",
                  letterSpacing: "0.25px",
                }}
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── MUSIC SECTION ── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          padding: "0 20px 28px",
        }}
      >
        <div
          style={{
            maxWidth: "560px",
            margin: "0 auto",
          }}
        >
          {/* Song selector tabs */}
          <div
            style={{
              display: "flex",
              gap: "6px",
              marginBottom: "10px",
              background: "rgba(0,0,0,0.6)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "12px",
              padding: "6px",
              backdropFilter: "blur(10px)",
            }}
          >
            {SONGS.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setActiveSong(i)}
                style={{
                  flex: 1,
                  padding: "8px 6px",
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "11.5px",
                  fontWeight: "600",
                  transition: "all 0.2s ease",
                  background: i === activeSong ? "rgba(88,101,242,0.25)" : "transparent",
                  color: i === activeSong ? "#c9ccff" : "rgba(255,255,255,0.35)",
                  borderBottom: i === activeSong ? "2px solid #5865F2" : "2px solid transparent",
                  lineHeight: "1.3",
                  letterSpacing: "0.1px",
                }}
              >
                <div style={{ fontSize: "11px", marginBottom: "1px" }}>{s.title}</div>
                <div
                  style={{
                    fontSize: "10px",
                    color: i === activeSong ? "rgba(180,185,255,0.7)" : "rgba(255,255,255,0.2)",
                    fontWeight: "400",
                  }}
                >
                  {s.artist}
                </div>
              </button>
            ))}
          </div>

          {/* Spotify Embed */}
          <div
            style={{
              borderRadius: "14px",
              overflow: "hidden",
              border: "1px solid rgba(88,101,242,0.18)",
              boxShadow: "0 8px 40px rgba(0,0,0,0.6), 0 0 30px rgba(88,101,242,0.07)",
            }}
          >
            <iframe
              key={song.spotifyId}
              src={`https://open.spotify.com/embed/track/${song.spotifyId}?utm_source=generator&theme=0`}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              style={{ display: "block", background: "#000" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
