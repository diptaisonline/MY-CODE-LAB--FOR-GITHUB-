const { useState, useEffect, useRef } = React;

const HEROES = [
  {
    id: "UNIT-01",
    name: "RYUJIN KAZE",
    title: "CRIMSON DRAGON SLAYER // RANK SSS",
    kanji: "炎龍",
    theme: "flame",
    color: "#ff2a6d",
    domain: "DOMAIN: SOLAR INFERNO REALM",
    technique: "BLAZING KATANA SLASH",
    powerLevel: "98,400",
    atk: 98, spd: 94, reiatsu: 99
  },
  {
    id: "UNIT-02",
    name: "KAGEKURO",
    title: "ABYSSAL PHANTOM ASSASSIN // RANK SSS",
    kanji: "影刃",
    theme: "shadow",
    color: "#a855f7",
    domain: "DOMAIN: INFINITE ECLIPSE VOID",
    technique: "ZERO-STEP SHADOW CLONE",
    powerLevel: "95,200",
    atk: 92, spd: 99, reiatsu: 96
  },
  {
    id: "UNIT-03",
    name: "YUKIHIME",
    title: "ABSOLUTE ZERO EMPRESS // RANK SS+",
    kanji: "氷結",
    theme: "cryo",
    color: "#05d9e8",
    domain: "DOMAIN: GLACIAL MIRROR SANCTUARY",
    technique: "CRYSTAL LOTUS FREEZE",
    powerLevel: "91,850",
    atk: 89, spd: 93, reiatsu: 97
  },
  {
    id: "UNIT-04",
    name: "RAIJIN VOLT",
    title: "THUNDER GOD VANGUARD // RANK SSS",
    kanji: "雷神",
    theme: "volt",
    color: "#facc15",
    domain: "DOMAIN: CELESTIAL RAILGUN CITADEL",
    technique: "GIGAVOLT FLASH STEP",
    powerLevel: "96,700",
    atk: 96, spd: 98, reiatsu: 94
  }
];

function AnimeOverdriveApp() {
  const [idx, setIdx] = useState(0);
  const [overdrive, setOverdrive] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [logs, setLogs] = useState([
    { time: "00:01:12", tag: "REIATSU", msg: "Spirit pressure stabilized at 99.4% synchronization." },
    { time: "00:02:45", tag: "ARCHIVE", msg: "Kagura visual telemetry linked to tactical HUD." },
    { time: "00:04:10", tag: "SYSTEM", msg: "Ready for Domain Expansion sequence." }
  ]);

  const canvasRef = useRef(null);
  const hero = HEROES[idx];

  // LIVE SPIRIT WAVEFORM CANVAS ANIMATION
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let frameId;
    let phase = 0;

    const renderWave = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const w = canvas.width;
      const h = canvas.height;

      ctx.fillStyle = "rgba(6, 6, 12, 0.25)";
      ctx.fillRect(0, 0, w, h);

      const waves = overdrive ? 5 : 3;
      const speed = overdrive ? 0.14 : 0.05;
      const ampBase = overdrive ? 58 : 32;

      for (let j = 0; j < waves; j++) {
        ctx.beginPath();
        ctx.lineWidth = j === 0 ? 2.5 : 1.2;
        ctx.strokeStyle = j % 2 === 0 ? hero.color : "#05d9e8";

        for (let x = 0; x < w; x += 4) {
          const y =
            h / 2 +
            Math.sin(x * 0.018 + phase + j) * ampBase * Math.sin(phase * 0.4 + j) +
            Math.cos(x * 0.04 - phase * 1.5) * 10;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      phase += speed;
      frameId = requestAnimationFrame(renderWave);
    };

    renderWave();
    return () => cancelAnimationFrame(frameId);
  }, [hero, overdrive]);

  const triggerOverdrive = () => {
    const nextState = !overdrive;
    setOverdrive(nextState);
    const now = new Date().toTimeString().split(" ")[0];
    setLogs([
      {
        time: now,
        tag: nextState ? "OVERDRIVE" : "STANDBY",
        msg: nextState
          ? `${hero.name} activated ${hero.technique}! Output surged +300%.`
          : `Spirit output returned to baseline containment.`
      },
      ...logs.slice(0, 3)
    ]);
  };

  const handleTilt = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 20;
    setTilt({ x, y });
  };

  return (
    <div className="anime-shell">
      {/* HEADER */}
      <header className="hud-header">
        <div className="hud-brand">
          <span className="jp-badge">覚醒 // SHONEN</span>
          <h1>KAGURA // ANIME SPIRIT & OVERDRIVE HUD</h1>
        </div>
        <div className="hud-metrics">
          <div className="metric-box">SYNC RATE: <strong>{overdrive ? "400.0%" : "99.8%"}</strong></div>
          <div className="metric-box">POWER LEVEL: <strong>{hero.powerLevel}</strong></div>
          <div className="metric-box">ENGINE: <strong>REACT + CANVAS</strong></div>
        </div>
      </header>

      {/* MAIN 3-COLUMN ARENA */}
      <main className="battle-grid">
        {/* LEFT: CHARACTER HOLO CARD */}
        <section className="panel">
          <div className="panel-head">
            <span>SOUL VESSEL // {hero.id}</span>
            <span className="rank-tag">{overdrive ? "LIMIT BREAKER" : "AWAKENED"}</span>
          </div>

          <div
            className={`char-card ${hero.theme}`}
            onMouseMove={handleTilt}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            style={{ transform: `perspective(850px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}
          >
            <div className="aura-sweep"></div>
            <div className="kanji-watermark">{hero.kanji}</div>

            <div className="card-meta-top">
              <span>CLASS // VANGUARD</span>
              <span>{hero.kanji}</span>
            </div>

            <div className="avatar-stage">
              <div className="magic-circle"></div>
              <svg viewBox="0 0 160 160" width="130" height="130">
                <polygon points="80,18 112,72 48,72" fill={hero.color} opacity="0.85" />
                <circle cx="80" cy="64" r="22" fill="#f8fafc" />
                <path d="M38 148 L80 92 L122 148 Z" fill="#1e293b" stroke={hero.color} strokeWidth="2.5" />
                <line x1="25" y1="130" x2="135" y2="35" stroke="#05d9e8" strokeWidth="3" />
              </svg>
            </div>

            <div className="char-name">{hero.name}</div>
            <div className="char-title">{hero.title}</div>

            <div className="power-grid">
              <div><span>SIGNATURE ART</span>{hero.technique}</div>
              <div><span>SPIRIT OUTPUT</span>{hero.powerLevel} BP</div>
            </div>
          </div>

          <div className="roster-grid">
            {HEROES.map((h, i) => (
              <button
                key={h.id}
                className={`roster-btn ${idx === i ? "active" : ""}`}
                onClick={() => setIdx(i)}
              >
                {h.kanji} {h.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </section>

        {/* CENTER: DOMAIN EXPANSION & POWER TELEMETRY */}
        <section className="panel">
          <div className="panel-head">
            <span>REIATSU WAVEFORM // DOMAIN VISUALIZER</span>
            <span>{overdrive ? "MAX RESONANCE" : "STABLE"}</span>
          </div>

          <div className="domain-box">
            <canvas ref={canvasRef} id="spiritCanvas"></canvas>
            <div className="domain-overlay">
              <span>{hero.domain}</span>
              <span>FPS: 60</span>
            </div>
          </div>

          <div className="stat-bars">
            <div className="stat-line">
              <span>STRIKE POWER</span>
              <div className="track"><div className="fill" style={{ width: `${hero.atk}%` }}></div></div>
              <strong>{hero.atk}</strong>
            </div>
            <div className="stat-line">
              <span>FLASH VELOCITY</span>
              <div className="track"><div className="fill" style={{ width: `${hero.spd}%` }}></div></div>
              <strong>{hero.spd}</strong>
            </div>
            <div className="stat-line">
              <span>SPIRIT DENSITY</span>
              <div className="track"><div className="fill" style={{ width: `${hero.reiatsu}%` }}></div></div>
              <strong>{hero.reiatsu}</strong>
            </div>
          </div>
        </section>

        {/* RIGHT: COMBAT TELEMETRY & OVERDRIVE TRIGGER */}
        <aside className="panel log-panel">
          <div className="panel-head">
            <span>BATTLE TELEMETRY LOG</span>
            <span style={{ color: "#ff2a6d" }}>● LIVE</span>
          </div>

          <div className="combat-feed">
            {logs.map((item, i) => (
              <div className="combat-card" key={i}>
                <div className="combat-top">
                  <span>[{item.tag}]</span>
                  <span>{item.time}</span>
                </div>
                <p>{item.msg}</p>
              </div>
            ))}
          </div>

          <div className="overdrive-box">
            <div className="sync-row">
              <span>ULTIMATE TECHNIQUE</span>
              <strong>{hero.kanji} MODE</strong>
            </div>
            <button
              className={`overdrive-btn ${overdrive ? "active-od" : ""}`}
              onClick={triggerOverdrive}
            >
              {overdrive ? "⚡ OVERDRIVE ACTIVE (CLICK TO SEAL)" : "🔥 UNLEASH DOMAIN OVERDRIVE"}
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AnimeOverdriveApp />);