import { useEffect, useRef, useState } from "react";

const SONGS = [
  {
    id: 1,
    title: "I Came Thru",
    spotifyId: "2umdwsJRuFHBRw8TCQmYbq",
    duration: 152,
  },
  {
    id: 2,
    title: "Nevada",
    spotifyId: "2cEnKRR4dYBB2VA1mjlb1z",
    duration: 183,
  },
  {
    id: 3,
    title: "Paper Bag",
    spotifyId: "07kVdrvjxzNaqkKhKEWnqp",
    duration: 200,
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
        r: Math.random() * 2.2 + 0.3,
        d: Math.random() * 60,
        speed: Math.random() * 1.1 + 0.25,
        opacity: Math.random() * 0.6 + 0.12,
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

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}
    />
  );
}

/* Corner music widget — autoplays, no interaction, auto-advances in order */
function CornerPlayer() {
  const [songIdx, setSongIdx] = useState(0);
  const song = SONGS[songIdx];

  useEffect(() => {
    const timer = setTimeout(() => {
      setSongIdx((i) => (i + 1) % SONGS.length);
    }, song.duration * 1000);
    return () => clearTimeout(timer);
  }, [songIdx, song.duration]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "14px",
        right: "14px",
        zIndex: 50,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "4px",
      }}
    >
      {/* Tiny label */}
      <div
        style={{
          background: "rgba(0,0,0,0.8)",
          border: "1px solid rgba(88,101,242,0.2)",
          borderRadius: "6px",
          padding: "3px 8px",
          fontSize: "9px",
          color: "rgba(255,255,255,0.4)",
          backdropFilter: "blur(10px)",
          display: "flex",
          alignItems: "center",
          gap: "5px",
          letterSpacing: "0.2px",
        }}
      >
        <span style={{ color: "#5865F2", fontSize: "7px" }}>●</span>
        {song.title}
        <span style={{ color: "rgba(255,255,255,0.2)" }}>{songIdx + 1}/{SONGS.length}</span>
      </div>

      {/* iframe with blocking overlay so user can't interact */}
      <div
        style={{
          position: "relative",
          width: "220px",
          borderRadius: "10px",
          overflow: "hidden",
          border: "1px solid rgba(88,101,242,0.18)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.7)",
        }}
      >
        <iframe
          key={song.spotifyId}
          src={`https://open.spotify.com/embed/track/${song.spotifyId}?utm_source=generator&theme=0&autoplay=1`}
          width="220"
          height="80"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          style={{ display: "block", background: "#000" }}
        />
        {/* Transparent click-blocker overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 10,
            cursor: "default",
          }}
        />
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
              background: "rgba(88,101,242,0.08)",
              border: "1px solid rgba(88,101,242,0.3)",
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
              el.style.background = "rgba(88,101,242,0.2)";
              el.style.borderColor = "rgba(88,101,242,0.6)";
              el.style.transform = "translateY(-2px)";
              el.style.boxShadow = "0 6px 24px rgba(88,101,242,0.2)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "rgba(88,101,242,0.08)";
              el.style.borderColor = "rgba(88,101,242,0.3)";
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
            background: "linear-gradient(160deg, #070707 0%, #040404 100%)",
            border: "1px solid rgba(88,101,242,0.15)",
            borderRadius: "16px",
            padding: "22px 28px 18px",
            width: "100%",
            maxWidth: "300px",
            textAlign: "center",
            backdropFilter: "blur(30px)",
            boxShadow:
              "0 0 40px rgba(88,101,242,0.06), 0 16px 60px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.025)",
          }}
        >
          {/* Avatar */}
          <div style={{ position: "relative", display: "inline-block", marginBottom: "12px" }}>
            <div
              style={{
                width: "76px",
                height: "76px",
                borderRadius: "50%",
                padding: "2px",
                background: "linear-gradient(135deg, #5865F2 0%, #7289DA 50%, #3a4bc4 100%)",
                display: "inline-block",
                boxShadow: "0 0 18px rgba(88,101,242,0.28)",
              }}
            >
              <img
                src="https://media.discordapp.net/attachments/1481491303920566436/1485474722304229557/IMG_2420.jpg?ex=69c745a4&is=69c5f424&hm=0e5bb19e88706bb3f4b7cf749801db9865843956678e36811c614b1315b0025d&=&format=webp&width=578&height=605"
                alt="Crucify"
                style={{
                  width: "72px",
                  height: "72px",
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
            <div
              style={{
                position: "absolute",
                bottom: "2px",
                right: "2px",
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: "#23a55a",
                border: "2px solid #040404",
                boxShadow: "0 0 6px rgba(35,165,90,0.6)",
              }}
              className="status-pulse"
            />
          </div>

          {/* Name */}
          <h1
            style={{
              fontSize: "17px",
              fontWeight: "800",
              color: "#ffffff",
              marginBottom: "2px",
              letterSpacing: "-0.3px",
              textShadow: "0 0 16px rgba(88,101,242,0.3)",
            }}
          >
            Crucify
          </h1>
          <p
            style={{
              fontSize: "11px",
              color: "rgba(255,255,255,0.28)",
              marginBottom: "14px",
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
                "linear-gradient(90deg, transparent, rgba(88,101,242,0.35), transparent)",
              marginBottom: "12px",
            }}
          />

          {/* Discord label */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              background: "rgba(88,101,242,0.07)",
              border: "1px solid rgba(88,101,242,0.18)",
              borderRadius: "20px",
              padding: "3px 10px",
              marginBottom: "12px",
            }}
          >
            <span style={{ color: "#7289DA" }}>
              <DiscordIcon size={11} />
            </span>
            <span
              style={{
                fontSize: "10px",
                color: "rgba(255,255,255,0.38)",
                fontWeight: "500",
              }}
            >
              Discord Profile
            </span>
          </div>

          {/* Badges */}
          <div
            style={{
              display: "flex",
              gap: "5px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {["Nitro", "Early Supporter", "Hypesquad"].map((badge) => (
              <span
                key={badge}
                style={{
                  fontSize: "9.5px",
                  padding: "2px 8px",
                  borderRadius: "20px",
                  background: "rgba(88,101,242,0.09)",
                  border: "1px solid rgba(88,101,242,0.18)",
                  color: "#8fa3ff",
                  fontWeight: "600",
                  letterSpacing: "0.15px",
                }}
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── CORNER MUSIC PLAYER ── */}
      <CornerPlayer />
    </div>
  );
}
