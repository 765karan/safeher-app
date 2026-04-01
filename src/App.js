import { useState, useEffect, useRef } from "react";

// ─── Google Font ───────────────────────────────────────────────────────────────
const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #fdf2f8; }
    ::-webkit-scrollbar { width: 0; }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes pulse {
      0%   { box-shadow: 0 0 0 0 rgba(219,112,147,0.6); }
      70%  { box-shadow: 0 0 0 28px rgba(219,112,147,0); }
      100% { box-shadow: 0 0 0 0 rgba(219,112,147,0); }
    }
    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position:  200% center; }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50%       { transform: translateY(-6px); }
    }
    .fade-up { animation: fadeUp 0.5s ease forwards; }
  `}</style>
);

const C = {
  rose:    "#c9184a",
  pink:    "#db7093",
  blush:   "#ffb3c6",
  cream:   "#fff0f5",
  soft:    "#fdf2f8",
  lavender:"#f8e1f4",
  white:   "#ffffff",
  text:    "#3d1a2e",
  muted:   "#9d7a8a",
  border:  "#f4c2d4",
  success: "#2d7a5a",
  gold:    "#c8902a",
};

const initialUsers = [
  { id: 1, name: "Priya Sharma", phone: "9876543210", password: "priya123",
    bloodGroup: "B+", address: "Sector 15, Ghaziabad",
    contacts: [
      { id: 1, name: "Mom", phone: "+91-9001234567", relation: "Mother", avatar: "👩" },
      { id: 2, name: "Sister Riya", phone: "+91-9112345678", relation: "Sister", avatar: "👧" },
    ]
  },
];

// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [users, setUsers]         = useState(initialUsers);
  const [currentUser, setCurrentUser] = useState(null);
  const [authScreen, setAuthScreen]   = useState("login"); // login | signup

  if (!currentUser) {
    return (
      <>
        <FontLink />
        {authScreen === "login"
          ? <LoginScreen users={users} onLogin={setCurrentUser} goSignup={() => setAuthScreen("signup")} />
          : <SignupScreen users={users} setUsers={setUsers} onLogin={setCurrentUser} goLogin={() => setAuthScreen("login")} />
        }
      </>
    );
  }

  return (
    <>
      <FontLink />
      <MainApp user={currentUser} setUser={setCurrentUser} users={users} setUsers={setUsers} onLogout={() => setCurrentUser(null)} />
    </>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// AUTH SCREENS
// ══════════════════════════════════════════════════════════════════════════════
function LoginScreen({ users, onLogin, goSignup }) {
  const [phone, setPhone]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [show, setShow]         = useState(false);

  const handleLogin = () => {
    const user = users.find(u => u.phone === phone && u.password === password);
    if (user) { onLogin(user); }
    else { setError("Incorrect phone or password. Try again."); }
  };

  return (
    <div style={as.wrap}>
      <div style={as.card}>
        <div style={as.logoArea}>
          <div style={as.logoCircle}>🌸</div>
          <h1 style={as.brand}>SafeHer</h1>
          <p style={as.tagline}>Your safety, always with you</p>
        </div>

        <h2 style={as.heading}>Welcome Back</h2>

        <label style={as.label}>Phone Number</label>
        <input style={as.input} placeholder="Enter your phone number"
          value={phone} onChange={e => { setPhone(e.target.value); setError(""); }} />

        <label style={as.label}>Password</label>
        <div style={{ position: "relative" }}>
          <input style={as.input} placeholder="Enter your password"
            type={show ? "text" : "password"}
            value={password} onChange={e => { setPassword(e.target.value); setError(""); }} />
          <button style={as.eyeBtn} onClick={() => setShow(s => !s)}>{show ? "🙈" : "👁️"}</button>
        </div>

        {error && <div style={as.error}>{error}</div>}

        <button style={as.primaryBtn} onClick={handleLogin}>Login →</button>

        <div style={as.switchRow}>
          <span style={as.switchText}>New here? </span>
          <button style={as.linkBtn} onClick={goSignup}>Create Account</button>
        </div>

        <div style={as.sdgPill}>🌍 SDG 5 — Gender Equality</div>
      </div>
    </div>
  );
}

function SignupScreen({ users, setUsers, onLogin, goLogin }) {
  const [form, setForm] = useState({ name: "", phone: "", password: "", confirm: "", bloodGroup: "", address: "" });
  const [error, setError]   = useState("");
  const [step, setStep]     = useState(1);

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setError(""); };

  const nextStep = () => {
    if (!form.name || !form.phone || !form.password || !form.confirm) { setError("Please fill all fields."); return; }
    if (form.phone.length < 10) { setError("Enter a valid 10-digit phone number."); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    if (users.find(u => u.phone === form.phone)) { setError("Phone number already registered."); return; }
    setStep(2);
  };

  const handleSignup = () => {
    if (!form.bloodGroup || !form.address) { setError("Please fill all fields."); return; }
    const newUser = {
      id: Date.now(), name: form.name, phone: form.phone, password: form.password,
      bloodGroup: form.bloodGroup, address: form.address, contacts: [],
    };
    setUsers(u => [...u, newUser]);
    onLogin(newUser);
  };

  return (
    <div style={as.wrap}>
      <div style={as.card}>
        <div style={as.logoArea}>
          <div style={as.logoCircle}>🌸</div>
          <h1 style={as.brand}>SafeHer</h1>
        </div>

        <div style={as.stepRow}>
          {[1,2].map(s => (
            <div key={s} style={{ ...as.stepDot, background: step >= s ? C.rose : C.border }} />
          ))}
        </div>
        <h2 style={as.heading}>{step === 1 ? "Create Account" : "Your Details"}</h2>

        {step === 1 ? <>
          <label style={as.label}>Full Name</label>
          <input style={as.input} placeholder="e.g. Priya Sharma" value={form.name} onChange={e => set("name", e.target.value)} />
          <label style={as.label}>Phone Number</label>
          <input style={as.input} placeholder="10-digit phone number" value={form.phone} onChange={e => set("phone", e.target.value)} />
          <label style={as.label}>Password</label>
          <input style={as.input} type="password" placeholder="Min 6 characters" value={form.password} onChange={e => set("password", e.target.value)} />
          <label style={as.label}>Confirm Password</label>
          <input style={as.input} type="password" placeholder="Repeat password" value={form.confirm} onChange={e => set("confirm", e.target.value)} />
          {error && <div style={as.error}>{error}</div>}
          <button style={as.primaryBtn} onClick={nextStep}>Next →</button>
        </> : <>
          <label style={as.label}>Blood Group</label>
          <select style={as.input} value={form.bloodGroup} onChange={e => set("bloodGroup", e.target.value)}>
            <option value="">Select blood group</option>
            {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(b => <option key={b}>{b}</option>)}
          </select>
          <label style={as.label}>Home Address</label>
          <input style={as.input} placeholder="e.g. Sector 15, Ghaziabad" value={form.address} onChange={e => set("address", e.target.value)} />
          {error && <div style={as.error}>{error}</div>}
          <button style={as.primaryBtn} onClick={handleSignup}>Create Account 🌸</button>
          <button style={as.ghostBtn} onClick={() => setStep(1)}>← Back</button>
        </>}

        <div style={as.switchRow}>
          <span style={as.switchText}>Already have an account? </span>
          <button style={as.linkBtn} onClick={goLogin}>Login</button>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════════════════════════════════════
const tips = [
  "Share your live location with trusted contacts when traveling alone.",
  "Keep emergency contacts updated and easily accessible.",
  "Trust your instincts — if something feels wrong, act immediately.",
  "Inform someone before visiting unfamiliar places.",
  "Keep your phone charged when going out alone at night.",
];

function MainApp({ user, setUser, users, setUsers, onLogout }) {
  const [screen, setScreen]         = useState("home");
  const [sosActive, setSosActive]   = useState(false);
  const [sosCountdown, setSosCountdown] = useState(null);
  const [alertSent, setAlertSent]   = useState(false);
  const [location, setLocation]     = useState("Fetching GPS location...");
  const [tipIndex, setTipIndex]     = useState(0);
  const [shakeDetected, setShakeDetected] = useState(false);
  const intervalRef = useRef(null);

  const [coords, setCoords] = useState({ lat: 28.6692, lng: 77.4538 });

useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCoords({ lat: latitude, lng: longitude });
          setLocation(`${user.address} · ${latitude.toFixed(4)}° N, ${longitude.toFixed(4)}° E`);
        },
        () => {
          setLocation(`${user.address} · 28.6692° N, 77.4538° E`);
        }
      );
    }
  }, [user]);

  useEffect(() => {
    const t = setInterval(() => setTipIndex(i => (i + 1) % tips.length), 5000);
    return () => clearInterval(t);
  }, []);

  const updateUser = (updated) => {
    setUser(updated);
    setUsers(us => us.map(u => u.id === updated.id ? updated : u));
  };

  const triggerSOS = async () => {
    if (sosActive) {
      clearInterval(intervalRef.current);
      setSosActive(false); setSosCountdown(null); setAlertSent(false); return;
    }
    setSosActive(true);
    let count = 5; setSosCountdown(count);
    intervalRef.current = setInterval(() => {
      count -= 1;
      if (count <= 0) {
        clearInterval(intervalRef.current);
        setSosCountdown(0);
        setAlertSent(true);
        // Send real SMS
        fetch("https://safeher-backend-425k.onrender.com/send-sos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
          contacts: user.contacts,
          userName: user.name,
          location: location,
          mapsLink: `https://maps.google.com/?q=${coords.lat},${coords.lng}`,
        }),
        })
        .then(res => res.json())
        .then(data => console.log("SMS sent!", data))
        .catch(err => console.log("SMS error:", err));
      }
      else setSosCountdown(count);
    }, 1000);
  };

  const fakeShake = () => {
    setShakeDetected(true);
    setTimeout(() => { setShakeDetected(false); triggerSOS(); }, 1200);
  };

  const screens = {
    home:     <HomeScreen user={user} location={location} tipIndex={tipIndex} sosActive={sosActive} sosCountdown={sosCountdown} alertSent={alertSent} shakeDetected={shakeDetected} onSOS={triggerSOS} onShake={fakeShake} setScreen={setScreen} />,
    contacts: <ContactsScreen user={user} updateUser={updateUser} setScreen={setScreen} />,
    map:      <MapScreen user={user} location={location} setScreen={setScreen} />,
    zones:    <SafeZonesScreen setScreen={setScreen} />,
    profile:  <ProfileScreen user={user} updateUser={updateUser} onLogout={onLogout} setScreen={setScreen} />,
  };

  return (
    <div style={ms.phoneWrapper}>
      <div style={ms.phone}>
        <div style={ms.statusBar}>
          <span style={ms.statusTime}>9:41</span>
          <div style={ms.statusRight}><span>📶</span><span>🔋</span></div>
        </div>
        <div style={ms.screenContent}>{screens[screen]}</div>
        <BottomNav screen={screen} setScreen={setScreen} />
      </div>
    </div>
  );
}

// ─── Home ─────────────────────────────────────────────────────────────────────
function HomeScreen({ user, location, tipIndex, sosActive, sosCountdown, alertSent, shakeDetected, onSOS, onShake, setScreen }) {
  return (
    <div style={hs.screen}>
      {/* Header */}
      <div style={hs.header}>
        <div style={hs.headerBg} />
        <div style={hs.headerContent}>
          <div>
            <div style={hs.greeting}>Good Evening 🌸</div>
            <div style={hs.userName}>{user.name.split(" ")[0]}</div>
          </div>
          <div style={hs.avatar} onClick={() => setScreen("profile")}>
            {user.name.split(" ").map(n => n[0]).join("").slice(0,2).toUpperCase()}
          </div>
        </div>
        <div style={hs.locationBar}>
          <span>📍</span>
          <span style={hs.locationText}>{location}</span>
        </div>
      </div>

      {/* SOS */}
      <div style={hs.sosSection}>
        {shakeDetected && <div style={hs.badge} className="fade-up">⚡ Shake Detected!</div>}
        {alertSent     && <div style={{...hs.badge, background: "#d1fae5", color: C.success}} className="fade-up">✅ Alert sent to {user.contacts.length || "all"} contacts</div>}

        <div style={{ ...hs.sosRing, animation: sosActive ? "pulse 1s infinite" : "none" }}>
          <button style={{ ...hs.sosBtn, background: sosActive ? `linear-gradient(135deg, #a01040, ${C.rose})` : `linear-gradient(135deg, ${C.rose}, ${C.pink})` }} onClick={onSOS}>
            <span style={hs.sosBtnText}>{sosActive ? (sosCountdown === 0 ? "✓ SENT" : `${sosCountdown}`) : "SOS"}</span>
            <span style={hs.sosBtnSub}>{sosActive && sosCountdown > 0 ? "tap to cancel" : sosActive ? "Help coming" : "tap for emergency"}</span>
          </button>
        </div>
        <p style={hs.sosHint}>Sends location + alert to all emergency contacts</p>
      </div>

      {/* Quick Actions */}
      <div style={hs.section}>
        <div style={hs.sectionTitle}>Quick Actions</div>
        <div style={hs.quickGrid}>
          {[
            { icon: "🗺️", label: "Share Location", action: () => setScreen("map") },
            { icon: "📞", label: "Call Contact",    action: () => setScreen("contacts") },
            { icon: "📱", label: "Fake Call",       action: () => alert("📞 Fake call initiated!") },
            { icon: "📳", label: "Shake Alert",     action: onShake },
          ].map((q, i) => (
            <button key={i} style={hs.quickBtn} onClick={q.action}>
              <span style={hs.quickIcon}>{q.icon}</span>
              <span style={hs.quickLabel}>{q.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tip */}
      <div style={hs.tipCard}>
        <div style={hs.tipTitle}>💡 Safety Tip</div>
        <div style={hs.tipText}>{tips[tipIndex]}</div>
      </div>
    </div>
  );
}

// ─── Contacts ────────────────────────────────────────────────────────────────
function ContactsScreen({ user, updateUser, setScreen }) {
  const [form, setForm] = useState({ name: "", phone: "", relation: "" });
  const [adding, setAdding] = useState(false);
  const [error, setError]   = useState("");

  const addContact = () => {
    if (!form.name || !form.phone || !form.relation) { setError("Fill all fields."); return; }
    const updated = { ...user, contacts: [...user.contacts, { id: Date.now(), avatar: "👤", ...form }] };
    updateUser(updated);
    setForm({ name: "", phone: "", relation: "" });
    setAdding(false); setError("");
  };

  const removeContact = (id) => {
    updateUser({ ...user, contacts: user.contacts.filter(c => c.id !== id) });
  };

  return (
    <div style={pg.screen}>
      <PageHeader title="Emergency Contacts" onBack={() => setScreen("home")} right={
        <button style={pg.addBtn} onClick={() => setAdding(a => !a)}>{adding ? "✕" : "+ Add"}</button>
      } />

      {adding && (
        <div style={cs.addForm} className="fade-up">
          <input style={as.input} placeholder="Contact Name" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} />
          <input style={as.input} placeholder="Phone Number" value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} />
          <input style={as.input} placeholder="Relation (e.g. Mother)" value={form.relation} onChange={e => setForm(f => ({...f, relation: e.target.value}))} />
          {error && <div style={as.error}>{error}</div>}
          <button style={as.primaryBtn} onClick={addContact}>Save Contact</button>
        </div>
      )}

      {user.contacts.length === 0 && !adding && (
        <div style={cs.empty}>
          <div style={cs.emptyIcon}>👥</div>
          <div style={cs.emptyText}>No emergency contacts yet</div>
          <div style={cs.emptyHint}>Add contacts so we can alert them during SOS</div>
        </div>
      )}

      <div style={cs.list}>
        {user.contacts.map(c => (
          <div key={c.id} style={cs.card}>
            <div style={cs.avatar}>{c.avatar}</div>
            <div style={cs.info}>
              <div style={cs.name}>{c.name}</div>
              <div style={cs.relation}>{c.relation}</div>
              <div style={cs.phone}>{c.phone}</div>
            </div>
            <div style={cs.actions}>
              <button style={cs.callBtn}>📞</button>
              <button style={cs.delBtn} onClick={() => removeContact(c.id)}>🗑️</button>
            </div>
          </div>
        ))}
      </div>
      <div style={cs.note}>During SOS, all contacts receive your live location via SMS.</div>
    </div>
  );
}

// ─── Map ──────────────────────────────────────────────────────────────────────
function MapScreen({ user, location, setScreen }) {
  const [sharing, setSharing] = useState(false);
  return (
    <div style={pg.screen}>
      <PageHeader title="Live Location" onBack={() => setScreen("home")} />
      <div style={map.fakeMap}>
        <div style={map.grid} />
        <div style={map.roads} />
        <div style={map.pin}>📍</div>
        {sharing && <div style={map.pulse} />}
        <div style={map.label}>You are here</div>
      </div>
      <div style={map.detail}>
        <div style={map.detailTitle}>Current Location</div>
        <div style={map.detailAddr}>{location}</div>
      </div>
      <button style={{ ...map.shareBtn, background: sharing ? C.success : C.rose }} onClick={() => setSharing(s => !s)}>
        {sharing ? "✅ Sharing Live Location" : "📡 Share Live Location"}
      </button>
      {sharing && <div style={map.sharingWith}>Sharing with: {user.contacts.map(c => c.name).join(", ") || "No contacts added"}</div>}
    </div>
  );
}

// ─── Safe Zones ───────────────────────────────────────────────────────────────
const defaultZones = [
  { id: 1, name: "Home",    address: "Sector 15, Ghaziabad", active: true  },
  { id: 2, name: "Office",  address: "Noida Sector 62",      active: true  },
  { id: 3, name: "College", address: "Vasundhara, Ghaziabad",active: false },
];
function SafeZonesScreen({ setScreen }) {
  const [zones, setZones] = useState(defaultZones);
  const toggle = id => setZones(z => z.map(x => x.id === id ? { ...x, active: !x.active } : x));
  return (
    <div style={pg.screen}>
      <PageHeader title="Safe Zones" onBack={() => setScreen("home")} />
      <p style={zs.desc}>You'll be notified when leaving a Safe Zone.</p>
      {zones.map(z => (
        <div key={z.id} style={zs.card}>
          <div style={zs.icon}>{z.active ? "🛡️" : "⭕"}</div>
          <div style={zs.info}>
            <div style={zs.name}>{z.name}</div>
            <div style={zs.addr}>{z.address}</div>
          </div>
          <button style={{ ...zs.toggle, background: z.active ? C.rose : C.border, color: z.active ? "#fff" : C.muted }} onClick={() => toggle(z.id)}>
            {z.active ? "ON" : "OFF"}
          </button>
        </div>
      ))}
    </div>
  );
}

// ─── Profile ─────────────────────────────────────────────────────────────────
function ProfileScreen({ user, updateUser, onLogout, setScreen }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user.name, address: user.address, bloodGroup: user.bloodGroup });

  const save = () => {
    updateUser({ ...user, ...form });
    setEditing(false);
  };

  return (
    <div style={pg.screen}>
      <PageHeader title="My Profile" onBack={() => setScreen("home")} right={
        <button style={pg.addBtn} onClick={() => setEditing(e => !e)}>{editing ? "Cancel" : "Edit"}</button>
      } />
      <div style={pf.top}>
        <div style={pf.avatarLg}>{user.name.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase()}</div>
        {editing ? <>
          <input style={{...as.input, margin:"8px 0 4px", textAlign:"center"}} value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
        </> : <>
          <div style={pf.name}>{user.name}</div>
          <div style={pf.phone}>+91-{user.phone}</div>
        </>}
      </div>

      {[
        { label: "Blood Group",   key: "bloodGroup", type: "select", options: ["A+","A-","B+","B-","AB+","AB-","O+","O-"] },
        { label: "Home Address",  key: "address",    type: "text" },
      ].map(item => (
        <div key={item.key} style={pf.row}>
          <span style={pf.label}>{item.label}</span>
          {editing
            ? item.type === "select"
              ? <select style={pf.editInput} value={form[item.key]} onChange={e=>setForm(f=>({...f,[item.key]:e.target.value}))}>
                  {item.options.map(o=><option key={o}>{o}</option>)}
                </select>
              : <input style={pf.editInput} value={form[item.key]} onChange={e=>setForm(f=>({...f,[item.key]:e.target.value}))} />
            : <span style={pf.value}>{user[item.key]}</span>
          }
        </div>
      ))}
      <div style={pf.row}><span style={pf.label}>Emergency Contacts</span><span style={pf.value}>{user.contacts.length} saved</span></div>

      {editing && <button style={{...as.primaryBtn, margin:"12px 16px 0"}} onClick={save}>Save Changes</button>}

      <div style={pf.sdg}>🌍 SDG 5 — Gender Equality</div>

      <button style={pf.logoutBtn} onClick={onLogout}>🚪 Logout</button>
    </div>
  );
}

// ─── Shared Components ────────────────────────────────────────────────────────
function PageHeader({ title, onBack, right }) {
  return (
    <div style={pg.header}>
      <button style={pg.backBtn} onClick={onBack}>←</button>
      <span style={pg.title}>{title}</span>
      <div style={{ minWidth: 60, display:"flex", justifyContent:"flex-end" }}>{right || <span />}</div>
    </div>
  );
}

function BottomNav({ screen, setScreen }) {
  const items = [
    { id:"home",     icon:"🏠", label:"Home"      },
    { id:"contacts", icon:"👥", label:"Contacts"  },
    { id:"map",      icon:"🗺️", label:"Location"  },
    { id:"zones",    icon:"🛡️", label:"Safe Zones"},
    { id:"profile",  icon:"👤", label:"Profile"   },
  ];
  return (
    <div style={bn.nav}>
      {items.map(item => (
        <button key={item.id} style={{ ...bn.item, color: screen === item.id ? C.rose : C.muted }} onClick={() => setScreen(item.id)}>
          <span style={bn.icon}>{item.icon}</span>
          <span style={bn.label}>{item.label}</span>
          {screen === item.id && <div style={bn.dot} />}
        </button>
      ))}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// STYLES
// ══════════════════════════════════════════════════════════════════════════════
const ff = "'DM Sans', sans-serif";
const fd = "'Playfair Display', serif";

// Auth styles
const as = {
  wrap: { minHeight:"100vh", background:`linear-gradient(160deg, #fdf2f8 0%, #fff0f5 50%, #fce4ec 100%)`, display:"flex", alignItems:"center", justifyContent:"center", padding:20, fontFamily:ff },
  card: { width:"100%", maxWidth:380, background:C.white, borderRadius:28, padding:"32px 28px", boxShadow:"0 20px 60px rgba(201,24,74,0.12)", display:"flex", flexDirection:"column", gap:0 },
  logoArea: { display:"flex", flexDirection:"column", alignItems:"center", marginBottom:24 },
  logoCircle: { width:64, height:64, borderRadius:32, background:`linear-gradient(135deg, ${C.rose}, ${C.pink})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, marginBottom:8, boxShadow:`0 8px 24px rgba(201,24,74,0.3)`, animation:"float 3s ease-in-out infinite" },
  brand: { fontFamily:fd, fontSize:28, fontWeight:700, color:C.rose, letterSpacing:1 },
  tagline: { fontSize:13, color:C.muted, marginTop:2 },
  heading: { fontFamily:fd, fontSize:22, fontWeight:600, color:C.text, marginBottom:20 },
  label: { fontSize:12, fontWeight:600, color:C.muted, letterSpacing:0.5, display:"block", marginBottom:6, marginTop:14 },
  input: { width:"100%", padding:"12px 14px", borderRadius:12, border:`1.5px solid ${C.border}`, fontSize:14, fontFamily:ff, color:C.text, background:C.cream, outline:"none" },
  eyeBtn: { position:"absolute", right:12, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", fontSize:16 },
  error: { background:"#fce4ec", color:C.rose, fontSize:12, padding:"8px 12px", borderRadius:8, marginTop:8 },
  primaryBtn: { marginTop:20, width:"100%", padding:"14px", borderRadius:14, border:"none", background:`linear-gradient(135deg, ${C.rose}, ${C.pink})`, color:C.white, fontSize:15, fontWeight:600, fontFamily:ff, cursor:"pointer", boxShadow:`0 6px 20px rgba(201,24,74,0.3)` },
  ghostBtn: { marginTop:8, width:"100%", padding:"12px", borderRadius:14, border:`1.5px solid ${C.border}`, background:"transparent", color:C.muted, fontSize:14, fontFamily:ff, cursor:"pointer" },
  switchRow: { display:"flex", justifyContent:"center", alignItems:"center", gap:4, marginTop:16 },
  switchText: { fontSize:13, color:C.muted },
  linkBtn: { background:"none", border:"none", color:C.rose, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:ff },
  sdgPill: { marginTop:20, background:C.lavender, borderRadius:20, padding:"8px 14px", textAlign:"center", fontSize:11, fontWeight:600, color:C.rose },
  stepRow: { display:"flex", gap:6, justifyContent:"center", marginBottom:16 },
  stepDot: { width:32, height:4, borderRadius:2, transition:"background 0.3s" },
};

// Main app styles
const ms = {
  phoneWrapper: { minHeight:"100vh", background:`linear-gradient(160deg, #fdf2f8, #fce4ec)`, display:"flex", alignItems:"center", justifyContent:"center", padding:20, fontFamily:ff },
  phone: { width:390, minHeight:790, background:C.white, borderRadius:44, boxShadow:"0 30px 80px rgba(201,24,74,0.18), inset 0 0 0 1.5px #f4c2d4", overflow:"hidden", display:"flex", flexDirection:"column" },
  statusBar: { display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 20px 4px", background:`linear-gradient(90deg, ${C.rose}, ${C.pink})`, color:C.white, fontSize:13, fontWeight:600 },
  statusTime: { fontSize:15, fontWeight:700 },
  statusRight: { display:"flex", gap:6, fontSize:14 },
  screenContent: { flex:1, overflowY:"auto" },
};

// Home screen styles
const hs = {
  screen: { display:"flex", flexDirection:"column", minHeight:"100%", paddingBottom:8 },
  header: { position:"relative", overflow:"hidden", paddingBottom:12 },
  headerBg: { position:"absolute", inset:0, background:`linear-gradient(135deg, ${C.rose} 0%, ${C.pink} 100%)` },
  headerContent: { position:"relative", display:"flex", justifyContent:"space-between", alignItems:"center", padding:"16px 20px 10px" },
  greeting: { color:"rgba(255,255,255,0.8)", fontSize:13 },
  userName: { color:C.white, fontFamily:fd, fontSize:22, fontWeight:700 },
  avatar: { width:42, height:42, borderRadius:21, background:"rgba(255,255,255,0.25)", border:"2px solid rgba(255,255,255,0.5)", display:"flex", alignItems:"center", justifyContent:"center", color:C.white, fontWeight:700, fontSize:14, cursor:"pointer" },
  locationBar: { position:"relative", display:"flex", alignItems:"center", gap:6, background:"rgba(255,255,255,0.15)", margin:"0 16px", borderRadius:12, padding:"8px 12px" },
  locationText: { fontSize:11, color:"rgba(255,255,255,0.9)", flex:1 },
  sosSection: { display:"flex", flexDirection:"column", alignItems:"center", padding:"24px 20px 12px", gap:10 },
  badge: { background:"#fef3c7", color:"#92400e", padding:"6px 16px", borderRadius:20, fontSize:12, fontWeight:600 },
  sosRing: { borderRadius:"50%", padding:8, background:`radial-gradient(circle, rgba(201,24,74,0.08), transparent)` },
  sosBtn: { width:155, height:155, borderRadius:"50%", border:"none", cursor:"pointer", color:C.white, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", boxShadow:`0 10px 36px rgba(201,24,74,0.4)`, transition:"all 0.3s" },
  sosBtnText: { fontFamily:fd, fontSize:32, fontWeight:700, letterSpacing:2 },
  sosBtnSub: { fontSize:10, opacity:0.85, marginTop:4, fontFamily:ff },
  sosHint: { fontSize:11, color:C.muted, textAlign:"center" },
  section: { padding:"0 16px 12px" },
  sectionTitle: { fontSize:12, fontWeight:600, color:C.muted, letterSpacing:0.5, marginBottom:10, textTransform:"uppercase" },
  quickGrid: { display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 },
  quickBtn: { background:C.cream, border:`1px solid ${C.border}`, borderRadius:16, padding:"14px 10px", display:"flex", flexDirection:"column", alignItems:"center", gap:6, cursor:"pointer" },
  quickIcon: { fontSize:22 },
  quickLabel: { fontSize:11, color:C.text, fontWeight:600, fontFamily:ff },
  tipCard: { margin:"4px 16px 0", background:`linear-gradient(135deg, ${C.rose}, ${C.pink})`, borderRadius:18, padding:"14px 16px" },
  tipTitle: { fontSize:11, fontWeight:700, color:"rgba(255,255,255,0.8)", marginBottom:6, letterSpacing:0.5 },
  tipText: { fontSize:13, color:C.white, lineHeight:1.55, fontFamily:ff },
};

// Page header
const pg = {
  screen: { display:"flex", flexDirection:"column", minHeight:"100%", fontFamily:ff },
  header: { display:"flex", alignItems:"center", justifyContent:"space-between", padding:"16px 20px", background:`linear-gradient(135deg, ${C.rose}, ${C.pink})` },
  backBtn: { background:"rgba(255,255,255,0.2)", border:"none", color:C.white, borderRadius:10, width:32, height:32, fontSize:16, cursor:"pointer", fontFamily:ff },
  title: { fontFamily:fd, fontSize:18, fontWeight:600, color:C.white },
  addBtn: { background:"rgba(255,255,255,0.2)", border:"none", color:C.white, borderRadius:10, padding:"6px 12px", fontSize:13, cursor:"pointer", fontFamily:ff },
};

// Contacts
const cs = {
  addForm: { margin:"12px 16px", background:C.cream, borderRadius:16, padding:"16px", display:"flex", flexDirection:"column", gap:6, border:`1px solid ${C.border}` },
  list: { display:"flex", flexDirection:"column" },
  card: { display:"flex", alignItems:"center", gap:12, padding:"14px 20px", borderBottom:`1px solid ${C.cream}` },
  avatar: { fontSize:26, width:44, height:44, background:C.lavender, borderRadius:22, display:"flex", alignItems:"center", justifyContent:"center" },
  info: { flex:1 },
  name: { fontSize:15, fontWeight:600, color:C.text, fontFamily:fd },
  relation: { fontSize:12, color:C.muted, marginTop:1 },
  phone: { fontSize:12, color:C.rose, marginTop:2 },
  actions: { display:"flex", gap:8 },
  callBtn: { background:C.cream, border:"none", borderRadius:10, padding:8, fontSize:16, cursor:"pointer" },
  delBtn: { background:"#fce4ec", border:"none", borderRadius:10, padding:8, fontSize:16, cursor:"pointer" },
  empty: { display:"flex", flexDirection:"column", alignItems:"center", padding:"40px 20px", gap:10 },
  emptyIcon: { fontSize:48 },
  emptyText: { fontFamily:fd, fontSize:18, color:C.text },
  emptyHint: { fontSize:13, color:C.muted, textAlign:"center" },
  note: { fontSize:12, color:C.muted, padding:"12px 20px", textAlign:"center", borderTop:`1px solid ${C.cream}`, marginTop:8, lineHeight:1.6 },
};

// Map
const map = {
  fakeMap: { margin:16, borderRadius:20, height:200, background:"#e8f5e9", position:"relative", overflow:"hidden", border:`1px solid #c8e6c9`, display:"flex", alignItems:"center", justifyContent:"center" },
  grid: { position:"absolute", inset:0, backgroundImage:"linear-gradient(#a5d6a7 1px, transparent 1px), linear-gradient(90deg, #a5d6a7 1px, transparent 1px)", backgroundSize:"30px 30px" },
  roads: { position:"absolute", inset:0, backgroundImage:`linear-gradient(to right, rgba(255,255,255,0.6) 2px, transparent 2px), linear-gradient(to bottom, rgba(255,255,255,0.6) 2px, transparent 2px)`, backgroundSize:"90px 60px" },
  pin: { fontSize:40, zIndex:2, filter:"drop-shadow(0 2px 4px rgba(0,0,0,0.2))", animation:"float 2s ease-in-out infinite" },
  pulse: { position:"absolute", width:60, height:60, borderRadius:30, background:"rgba(201,24,74,0.2)", animation:"pulse 1.5s infinite", zIndex:1 },
  label: { position:"absolute", bottom:12, background:"rgba(0,0,0,0.6)", color:"#fff", padding:"4px 12px", borderRadius:20, fontSize:12, zIndex:3 },
  detail: { padding:"0 16px 12px" },
  detailTitle: { fontSize:13, fontWeight:700, color:C.text, marginBottom:4, fontFamily:fd },
  detailAddr: { fontSize:12, color:C.muted },
  shareBtn: { margin:"0 16px", border:"none", borderRadius:14, padding:14, color:C.white, fontSize:15, fontWeight:600, cursor:"pointer", fontFamily:ff, transition:"background 0.3s" },
  sharingWith: { textAlign:"center", fontSize:12, color:C.success, marginTop:10, padding:"0 16px" },
};

// Safe Zones
const zs = {
  desc: { fontSize:13, color:C.muted, padding:"12px 20px 4px" },
  card: { display:"flex", alignItems:"center", gap:12, padding:"16px 20px", borderBottom:`1px solid ${C.cream}` },
  icon: { fontSize:26 },
  info: { flex:1 },
  name: { fontSize:15, fontWeight:600, color:C.text, fontFamily:fd },
  addr: { fontSize:12, color:C.muted, marginTop:2 },
  toggle: { border:"none", borderRadius:20, padding:"6px 14px", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:ff, transition:"all 0.2s" },
};

// Profile
const pf = {
  top: { display:"flex", flexDirection:"column", alignItems:"center", padding:"24px 20px 16px", borderBottom:`1px solid ${C.cream}` },
  avatarLg: { width:80, height:80, borderRadius:40, background:`linear-gradient(135deg, ${C.rose}, ${C.pink})`, color:C.white, fontSize:26, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:12, boxShadow:`0 6px 20px rgba(201,24,74,0.3)`, fontFamily:fd },
  name: { fontFamily:fd, fontSize:20, fontWeight:700, color:C.text },
  phone: { fontSize:13, color:C.muted, marginTop:4 },
  row: { display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 20px", borderBottom:`1px solid ${C.cream}` },
  label: { fontSize:13, color:C.muted, fontFamily:ff },
  value: { fontSize:13, fontWeight:600, color:C.text, fontFamily:ff },
  editInput: { border:`1.5px solid ${C.border}`, borderRadius:8, padding:"6px 10px", fontSize:13, fontFamily:ff, background:C.cream, color:C.text, outline:"none" },
  sdg: { margin:16, background:C.lavender, borderRadius:14, padding:"12px 16px", textAlign:"center", fontSize:13, fontWeight:700, color:C.rose, fontFamily:ff },
  logoutBtn: { margin:"0 16px 16px", border:`1.5px solid ${C.border}`, background:"transparent", borderRadius:14, padding:"12px", color:C.muted, fontSize:14, cursor:"pointer", fontFamily:ff, width:"calc(100% - 32px)" },
};

// Bottom nav
const bn = {
  nav: { display:"flex", borderTop:`1px solid ${C.cream}`, background:C.white, paddingBottom:6 },
  item: { flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3, padding:"8px 0 4px", background:"none", border:"none", cursor:"pointer", position:"relative", fontFamily:ff },
  icon: { fontSize:20 },
  label: { fontSize:9, fontWeight:600, letterSpacing:0.3 },
  dot: { width:4, height:4, borderRadius:2, background:C.rose, marginTop:2 },
};
