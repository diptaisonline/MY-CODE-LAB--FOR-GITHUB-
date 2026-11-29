const { useState, useEffect } = React;

const SUSPECTS = [
  {
    id: "CASE-091",
    name: "VIKTOR 'GHOST' KOVALEV",
    alias: "ALIAS: THE ARCHITECT // SYNDICATE BOSS",
    threat: "EXTREME // LEVEL 5",
    bounty: "$4,500,000",
    lastSeen: "DOCKYARD SECTOR 07",
    coords: { top: "32%", left: "62%" },
    crime: "ZERO-DAY VAULT HEIST",
    cipher: "RSA-4096 BREACH",
    evidence: [
      { title: "ENCRYPTED LEDGER #A4", desc: "Recovered off-shore routing keys linking 14 shell accounts in Zurich." },
      { title: "CCTV FRAME 03:14 AM", desc: "Thermal silhouette captured exiting sub-level server vault." }
    ]
  },
  {
    id: "CASE-104",
    name: "ELENA ROSTOVA",
    alias: "ALIAS: NIGHTSHADE // CYBER OPERATIVE",
    threat: "CRITICAL // LEVEL 4",
    bounty: "$2,800,000",
    lastSeen: "METRO RAIL TUNNEL 4",
    coords: { top: "64%", left: "34%" },
    crime: "SATELLITE SIGNAL HIJACK",
    cipher: "BLACK-ICE PROTOCOL",
    evidence: [
      { title: "CUSTOM HARDWARE KEY", desc: "Modified RF transceiver left inside central relay junction." },
      { title: "VOICEPRINT MATCH 98.7%", desc: "Intercepted burst transmission routed through darknet node." }
    ]
  },
  {
    id: "CASE-118",
    name: "MARCUS VANCE",
    alias: "ALIAS: BROKER // BLACK MARKET ARMS",
    threat: "HIGH // LEVEL 4",
    bounty: "$1,950,000",
    lastSeen: "OLD PORT WAREHOUSE",
    coords: { top: "45%", left: "26%" },
    crime: "ILLICIT TECH TRAFFICKING",
    cipher: "GHOST-CARGO MANIFEST",
    evidence: [
      { title: "SHIPPING CONTAINER #88", desc: "Biometric crates traced back to unregistered freighter." },
      { title: "BURNER SIM METADATA", desc: "Pinged three cell towers along the eastern riverfront." }
    ]
  },
  {
    id: "CASE-129",
    name: "KAI 'CIPHER' TANAKA",
    alias: "ALIAS: PHANTOM // NEURAL FORGER",
    threat: "SEVERE // LEVEL 5",
    bounty: "$3,400,000",
    lastSeen: "NEON DISTRICT TOWER",
    coords: { top: "28%", left: "38%" },
    crime: "SYNTHETIC ID SYNDICATE",
    cipher: "DEEPFAKE OVERRIDE",
    evidence: [
      { title: "BIOMETRIC SPOOF MASK", desc: "3D-printed retinal bypass lens seized during raid." },
      { title: "DARKNET AUCTION LOG", desc: "Sold 400+ forged diplomatic clearances in 48 hours." }
    ]
  }
];

function CrimeBoardApp() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [capturedIds, setCapturedIds] = useState([]);
  const [clock, setClock] = useState("");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [logs, setLogs] = useState([
    { time: "21:31:04", tag: "SAT-LINK", msg: "Facial recognition sweep active across 42 street cameras." },
    { time: "21:32:19", tag: "INTERCEPT", msg: "Encrypted packet burst detected on frequency 144.80 MHz." },
    { time: "21:33:50", tag: "FORENSICS", msg: "Ballistic & fingerprint cross-match synced with Interpol DB." }
  ]);

  const current = SUSPECTS[selectedIdx];
  const isCaptured = capturedIds.includes(current.id);

  useEffect(() => {
    const timer = setInterval(() => {
      setClock(new Date().toTimeString().split(" ")[0] + " UTC+6");
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleDeploy = () => {
    if (!isCaptured) {
      setCapturedIds([...capturedIds, current.id]);
      const now = new Date().toTimeString().split(" ")[0];
      setLogs([
        { time: now, tag: "TASKFORCE", msg: `Tactical unit dispatched to ${current.lastSeen}. Target apprehended.` },
        ...logs.slice(0, 3)
      ]);
    }
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 18;
    setTilt({ x, y });
  };

  return (
    <div className="app-shell">
      {/* HEADER */}
      <header className="intel-header">
        <div className="header-left">
          <span className="classified-stamp">TOP SECRET // NOIR-NET</span>
          <h1>BLACKLIST // CRIME SYNDICATE INTELLIGENCE BOARD</h1>
        </div>
        <div className="telemetry-strip">
          <div className="stat-chip">ACTIVE CASES: <strong>04</strong></div>
          <div className="stat-chip">APPREHENDED: <strong>0{capturedIds.length}</strong></div>
          <div className="stat-chip">CLOCK: <strong>{clock || "LIVE"}</strong></div>
        </div>
      </header>

      {/* WAR ROOM GRID */}
      <main className="war-room">
        {/* LEFT: SUSPECT DOSSIER CARD */}
        <section className="panel">
          <div className="panel-bar">
            <span>DOSSIER FILE // {current.id}</span>
            <span className="danger-label">{isCaptured ? "CUSTODY SECURED" : current.threat}</span>
          </div>

          <div
            className={`dossier-card ${isCaptured ? "captured" : ""}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            style={{ transform: `perspective(850px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}
          >
            <div className="scan-beam"></div>
            <div className="mugshot-header">
              <span>DEPT. OF CRIMINAL INTEL</span>
              <span>{isCaptured ? "[CAPTURED]" : "[AT LARGE]"}</span>
            </div>

            <div className="mugshot-frame">
              <svg viewBox="0 0 160 160" width="130" height="130">
                <circle cx="80" cy="54" r="24" fill="#cbd5e1" />
                <path d="M35 150 C35 100, 125 100, 125 150 Z" fill="#1e293b" />
                <rect x="58" y="47" width="44" height="9" fill="#ef4444" />
              </svg>
              <div className="height-ruler">
                <span>6'2"</span>
                <span>6'0"</span>
                <span>5'10"</span>
                <span>5'8"</span>
              </div>
            </div>

            <div className="suspect-title">{current.name}</div>
            <div className="suspect-alias">{current.alias}</div>

            <div className="dossier-grid">
              <div><span>PRIMARY CHARGE</span>{current.crime}</div>
              <div><span>SIGNATURE</span>{current.cipher}</div>
              <div><span>LAST PING</span>{current.lastSeen}</div>
              <div><span>BOUNTY</span>{current.bounty}</div>
            </div>
          </div>

          <div className="suspect-switcher">
            {SUSPECTS.map((s, idx) => (
              <button
                key={s.id}
                className={`switch-btn ${selectedIdx === idx ? "active" : ""}`}
                onClick={() => setSelectedIdx(idx)}
              >
                {s.id} // {s.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </section>

        {/* CENTER: SATELLITE RADAR & EVIDENCE */}
        <section className="panel">
          <div className="panel-bar">
            <span>LIVE SATELLITE GEOLOCATION RADAR</span>
            <span>SECTOR: {current.lastSeen}</span>
          </div>

          <div className="radar-viewport">
            <div className="radar-ring r1"></div>
            <div className="radar-ring r2"></div>
            <div className="radar-ring r3"></div>
            <div className="radar-sweep"></div>
            <div className="target-ping" style={{ top: current.coords.top, left: current.coords.left }}>
              ● TARGET: {current.id}
            </div>
          </div>

          <div className="evidence-grid">
            {current.evidence.map((ev, i) => (
              <div className="evidence-card" key={i}>
                <h4>EVIDENCE #{i + 1}: {ev.title}</h4>
                <p>{ev.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* RIGHT: WIRE INTERCEPTS & TACTICAL DISPATCH */}
        <aside className="panel wire-panel">
          <div className="panel-bar">
            <span>LIVE SIGNAL INTERCEPTS</span>
            <span className="danger-label">● REC</span>
          </div>

          <div className="log-feed">
            {logs.map((item, idx) => (
              <div className="log-entry" key={idx}>
                <div className="log-meta">
                  <span>[{item.tag}]</span>
                  <span>{item.time}</span>
                </div>
                <p>{item.msg}</p>
              </div>
            ))}
          </div>

          <div className="action-box">
            <div className="bounty-line">
              <span>AUTHORIZED BOUNTY</span>
              <strong>{current.bounty}</strong>
            </div>
            <button
              className={`deploy-btn ${isCaptured ? "done" : ""}`}
              onClick={handleDeploy}
            >
              {isCaptured ? "✓ SUSPECT IN FEDERAL CUSTODY" : "DEPLOY TACTICAL INTERCEPT UNIT"}
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<CrimeBoardApp />);