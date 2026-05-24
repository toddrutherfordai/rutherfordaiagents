import { useState, useEffect, useRef } from "react";

const PURPLE = "#7c3aed";
const PURPLE_MID = "#9d5cf6";
const PURPLE_LT = "#c4a0ff";
const BG = "#0b0812";
const SURFACE = "#120f1e";
const SURFACE2 = "#1a1528";
const SURFACE3 = "#211c33";
const TEXT = "#e8e2f5";
const MUTED = "rgba(232,226,245,0.52)";
const BORDER = "rgba(124,58,237,0.22)";

// ─── tiny helpers ───────────────────────────────────────────────
const px = (n) => `${n}px`;

const StatusBar = () => (
  <div style={{
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "14px 24px 6px",
    background: BG,
    fontFamily: "'SF Pro Display', -apple-system, sans-serif",
    fontSize: 13, fontWeight: 600, color: TEXT,
    letterSpacing: "0.01em",
    flexShrink: 0,
  }}>
    <span>9:41</span>
    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
      {/* signal */}
      <svg width="17" height="12" viewBox="0 0 17 12" fill={TEXT}>
        <rect x="0" y="6" width="3" height="6" rx="1"/>
        <rect x="4.5" y="4" width="3" height="8" rx="1"/>
        <rect x="9" y="2" width="3" height="10" rx="1"/>
        <rect x="13.5" y="0" width="3" height="12" rx="1"/>
      </svg>
      {/* wifi */}
      <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
        <path d="M8 10.5a1 1 0 110-2 1 1 0 010 2z" fill={TEXT}/>
        <path d="M4.5 7.5C5.6 6.4 6.7 5.8 8 5.8s2.4.6 3.5 1.7" stroke={TEXT} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
        <path d="M1.5 4.5C3.2 2.8 5.5 1.8 8 1.8s4.8 1 6.5 2.7" stroke={TEXT} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      </svg>
      {/* battery */}
      <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
        <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke={TEXT} strokeOpacity="0.35"/>
        <rect x="2" y="2" width="16" height="8" rx="2" fill={TEXT}/>
        <path d="M23 4v4a2 2 0 000-4z" fill={TEXT} fillOpacity="0.4"/>
      </svg>
    </div>
  </div>
);

const TabBar = ({ active, onChange }) => {
  const tabs = [
    { id: "home",    icon: HomeIcon,    label: "Home" },
    { id: "services",icon: GridIcon,    label: "Services" },
    { id: "domains", icon: LayersIcon,  label: "Domains" },
    { id: "contact", icon: MailIcon,    label: "Contact" },
  ];
  return (
    <div style={{
      display: "flex", justifyContent: "space-around",
      background: "rgba(18,15,30,0.96)",
      borderTop: `1px solid ${BORDER}`,
      backdropFilter: "blur(20px)",
      padding: "8px 0 20px",
      flexShrink: 0,
    }}>
      {tabs.map(({ id, icon: Icon, label }) => {
        const isActive = active === id;
        return (
          <button key={id} onClick={() => onChange(id)} style={{
            background: "none", border: "none", cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center",
            gap: 4, padding: "4px 16px",
            transition: "transform 0.15s ease",
            transform: isActive ? "scale(1.05)" : "scale(1)",
          }}>
            <div style={{
              width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center",
              background: isActive ? `rgba(124,58,237,0.2)` : "transparent",
              borderRadius: 8,
              transition: "background 0.2s",
            }}>
              <Icon size={18} color={isActive ? PURPLE_LT : "rgba(232,226,245,0.4)"}/>
            </div>
            <span style={{
              fontFamily: "'SF Pro Text', -apple-system, sans-serif",
              fontSize: 10, fontWeight: isActive ? 600 : 400,
              color: isActive ? PURPLE_LT : "rgba(232,226,245,0.4)",
              letterSpacing: "0.01em",
            }}>{label}</span>
          </button>
        );
      })}
    </div>
  );
};

// ─── SVG icon components ────────────────────────────────────────
const HomeIcon = ({ size = 20, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);
const GridIcon = ({ size = 20, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
  </svg>
);
const LayersIcon = ({ size = 20, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2"/>
    <polyline points="2 17 12 22 22 17"/>
    <polyline points="2 12 12 17 22 12"/>
  </svg>
);
const MailIcon = ({ size = 20, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);
const ChevronRight = ({ size = 16, color = MUTED }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);
const CheckIcon = ({ size = 14, color = PURPLE_LT }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

// ─── ATOM SVG ───────────────────────────────────────────────────
const AtomSVG = ({ size = 120, opacity = 0.25 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" fill="none" style={{ opacity }}>
    <ellipse cx="100" cy="100" rx="90" ry="35" stroke={PURPLE_MID} strokeWidth="1.2"/>
    <ellipse cx="100" cy="100" rx="90" ry="35" stroke={PURPLE_MID} strokeWidth="1.2" transform="rotate(60 100 100)"/>
    <ellipse cx="100" cy="100" rx="90" ry="35" stroke={PURPLE_MID} strokeWidth="1.2" transform="rotate(120 100 100)"/>
    <circle cx="100" cy="100" r="7" fill={PURPLE_MID}/>
  </svg>
);

// ─── SCREENS ────────────────────────────────────────────────────

const HomeScreen = ({ onNavigate }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 60); }, []);

  const metrics = [
    { label: "Domains", value: "6" },
    { label: "Services", value: "6" },
    { label: "Response", value: "1d" },
  ];

  return (
    <div style={{ overflowY: "auto", flex: 1, background: BG, position: "relative" }}>
      {/* Hero */}
      <div style={{
        background: BG, padding: "32px 24px 28px", position: "relative", overflow: "hidden",
      }}>
        {/* glow blob */}
        <div style={{
          position: "absolute", top: -40, right: -40,
          width: 220, height: 220,
          background: "radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)",
          pointerEvents: "none",
        }}/>
        <div style={{
          position: "absolute", bottom: -20, left: -20, width: 160, height: 160,
          background: "radial-gradient(circle, rgba(76,29,149,0.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }}/>

        <div style={{
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(16px)",
          transition: "all 0.6s ease",
        }}>
          <div style={{
            fontFamily: "'SF Pro Text', -apple-system, sans-serif",
            fontSize: 11, fontWeight: 500, letterSpacing: "0.18em",
            textTransform: "uppercase", color: PURPLE_LT, marginBottom: 12,
          }}>Rutherford AI Agents</div>

          <h1 style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: 30, fontWeight: 300, lineHeight: 1.2,
            color: TEXT, marginBottom: 14,
          }}>
            Intelligent<br/><em style={{ fontStyle: "italic", color: PURPLE_LT }}>Workflows</em><br/>for the Enterprise
          </h1>

          <p style={{
            fontFamily: "'SF Pro Text', -apple-system, sans-serif",
            fontSize: 14, fontWeight: 300, color: MUTED,
            lineHeight: 1.6, marginBottom: 24, maxWidth: 280,
          }}>
            Specialist consulting in AI agent design, deployment, and orchestration — across every layer of your business.
          </p>

          <button onClick={() => onNavigate("contact")} style={{
            background: PURPLE, border: "none", borderRadius: 12,
            color: TEXT, fontFamily: "'SF Pro Text', -apple-system, sans-serif",
            fontSize: 14, fontWeight: 600, padding: "13px 24px",
            cursor: "pointer", letterSpacing: "0.02em",
            boxShadow: "0 4px 24px rgba(124,58,237,0.45)",
            transition: "transform 0.15s, box-shadow 0.15s",
          }}>Request Advisory Session</button>
        </div>
      </div>

      {/* Metrics strip */}
      <div style={{
        display: "flex", gap: 1, margin: "0 16px 20px",
        background: BORDER, borderRadius: 16, overflow: "hidden",
        opacity: visible ? 1 : 0, transition: "opacity 0.6s 0.2s ease",
      }}>
        {metrics.map(({ label, value }) => (
          <div key={label} style={{
            flex: 1, background: SURFACE2, padding: "16px 12px", textAlign: "center",
          }}>
            <div style={{
              fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 300,
              color: PURPLE_LT, lineHeight: 1,
            }}>{value}</div>
            <div style={{
              fontFamily: "'SF Pro Text', -apple-system, sans-serif",
              fontSize: 10, fontWeight: 500, letterSpacing: "0.12em",
              textTransform: "uppercase", color: MUTED, marginTop: 4,
            }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Quick nav cards */}
      <div style={{ padding: "0 16px 12px" }}>
        <div style={{
          fontFamily: "'SF Pro Text', -apple-system, sans-serif",
          fontSize: 11, fontWeight: 600, letterSpacing: "0.1em",
          textTransform: "uppercase", color: MUTED, marginBottom: 12, paddingLeft: 4,
        }}>Explore</div>
        {[
          { id: "services", title: "Our Services", sub: "6 consulting offerings", icon: "◈" },
          { id: "domains", title: "Practice Domains", sub: "Email, E-Commerce, MR & more", icon: "⬡" },
          { id: "contact", title: "Start a Conversation", sub: "Request an advisory session", icon: "✉" },
        ].map(({ id, title, sub, icon }) => (
          <button key={id} onClick={() => onNavigate(id)} style={{
            display: "flex", alignItems: "center", gap: 14,
            width: "100%", background: SURFACE, border: `1px solid ${BORDER}`,
            borderRadius: 16, padding: "16px 16px", marginBottom: 10,
            cursor: "pointer", transition: "background 0.2s",
            textAlign: "left",
          }}
          onMouseDown={e => e.currentTarget.style.background = SURFACE2}
          onMouseUp={e => e.currentTarget.style.background = SURFACE}
          onTouchStart={e => e.currentTarget.style.background = SURFACE2}
          onTouchEnd={e => e.currentTarget.style.background = SURFACE}
          >
            <div style={{
              width: 42, height: 42, borderRadius: 12,
              background: `rgba(124,58,237,0.18)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, color: PURPLE_LT, flexShrink: 0,
            }}>{icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: "'SF Pro Text', -apple-system, sans-serif",
                fontSize: 15, fontWeight: 600, color: TEXT, marginBottom: 2,
              }}>{title}</div>
              <div style={{
                fontFamily: "'SF Pro Text', -apple-system, sans-serif",
                fontSize: 12, fontWeight: 400, color: MUTED,
              }}>{sub}</div>
            </div>
            <ChevronRight/>
          </button>
        ))}
      </div>

      {/* Method steps */}
      <div style={{ padding: "8px 16px 32px" }}>
        <div style={{
          fontFamily: "'SF Pro Text', -apple-system, sans-serif",
          fontSize: 11, fontWeight: 600, letterSpacing: "0.1em",
          textTransform: "uppercase", color: MUTED, marginBottom: 12, paddingLeft: 4,
        }}>Our Method</div>
        <div style={{
          background: SURFACE, border: `1px solid ${BORDER}`,
          borderRadius: 16, overflow: "hidden",
        }}>
          {["Discover", "Design", "Prototype", "Deploy", "Evolve"].map((step, i, arr) => (
            <div key={step} style={{
              display: "flex", alignItems: "center", gap: 14,
              padding: "14px 16px",
              borderBottom: i < arr.length - 1 ? `1px solid ${BORDER}` : "none",
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: `rgba(124,58,237,0.15)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "Georgia, serif", fontSize: 11, color: PURPLE_LT, fontWeight: 300,
                flexShrink: 0,
              }}>{String(i + 1).padStart(2, "0")}</div>
              <span style={{
                fontFamily: "'SF Pro Text', -apple-system, sans-serif",
                fontSize: 15, fontWeight: 500, color: TEXT,
              }}>{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────
const ServicesScreen = () => {
  const services = [
    { icon: "◈", title: "AI Workflow Strategy & Roadmapping", body: "Assess operations, identify automation opportunities, and deliver a phased AI agent roadmap aligned to your business objectives." },
    { icon: "◈", title: "Multi-Agent Architecture Design", body: "Orchestration frameworks where specialized agents collaborate — routing tasks, resolving ambiguity, and escalating intelligently." },
    { icon: "◈", title: "Systems Integration & Deployment", body: "Integrate AI agents with CRMs, ERPs, e-commerce platforms, data warehouses, and IoT infrastructure with minimal disruption." },
    { icon: "◈", title: "Team Enablement & Training", body: "Upskill your teams to own and evolve AI workflows — building genuine internal capability rather than permanent dependency." },
    { icon: "◈", title: "Governance, Risk & Compliance", body: "Guardrails for responsible AI deployment — data privacy, model auditability, human-in-the-loop checkpoints, and regulatory alignment." },
    { icon: "◈", title: "Ongoing Optimization & Advisory", body: "Retainer advisory service that monitors performance, adapts agents to evolving business needs, and keeps you ahead of the curve." },
  ];

  return (
    <div style={{ overflowY: "auto", flex: 1, background: BG }}>
      <div style={{ padding: "24px 20px 12px" }}>
        <div style={{
          fontFamily: "'SF Pro Text', -apple-system, sans-serif",
          fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase",
          color: PURPLE_MID, marginBottom: 6,
        }}>Core Services</div>
        <h2 style={{
          fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 300,
          color: TEXT, lineHeight: 1.2, marginBottom: 20,
        }}>What We Do</h2>
      </div>

      <div style={{ padding: "0 16px 32px", display: "flex", flexDirection: "column", gap: 12 }}>
        {services.map(({ icon, title, body }, i) => (
          <ServiceCard key={i} icon={icon} title={title} body={body}/>
        ))}
      </div>
    </div>
  );
};

const ServiceCard = ({ icon, title, body }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      background: SURFACE, border: `1px solid ${BORDER}`,
      borderRadius: 16, overflow: "hidden",
      transition: "border-color 0.2s",
      borderColor: open ? PURPLE : BORDER,
    }}>
      <button onClick={() => setOpen(o => !o)} style={{
        display: "flex", alignItems: "center", gap: 14,
        width: "100%", background: "none", border: "none",
        padding: "16px 16px", cursor: "pointer", textAlign: "left",
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: 10,
          background: open ? `rgba(124,58,237,0.28)` : `rgba(124,58,237,0.14)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 16, color: PURPLE_LT, flexShrink: 0,
          transition: "background 0.2s",
        }}>{icon}</div>
        <span style={{
          flex: 1, fontFamily: "'SF Pro Text', -apple-system, sans-serif",
          fontSize: 14, fontWeight: 600, color: TEXT, lineHeight: 1.3,
        }}>{title}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke={PURPLE_MID} strokeWidth="2" strokeLinecap="round"
          style={{ flexShrink: 0, transform: open ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.25s" }}>
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </button>
      {open && (
        <div style={{
          padding: "0 16px 16px 68px",
          fontFamily: "'SF Pro Text', -apple-system, sans-serif",
          fontSize: 13, fontWeight: 400, color: MUTED, lineHeight: 1.65,
        }}>{body}</div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────
const DomainsScreen = () => {
  const domains = [
    { icon: "✉", title: "Email & Communications", color: "#a78bfa",
      body: "AI agents that triage, draft, route, and respond to high-volume email — integrating with CRM and ticketing systems to deliver intelligent, context-aware communication at scale." },
    { icon: "⬡", title: "E-Commerce OmniChannel", color: "#818cf8",
      body: "Unified AI agent layers across web, mobile, marketplace, and in-store channels — personalizing product discovery, automating order workflows, and synchronizing inventory in real time." },
    { icon: "⬚", title: "Document Intelligence", color: "#c084fc",
      body: "Agents that read, extract, classify, and act on structured and unstructured documents — contracts, invoices, compliance filings — enabling instant, audit-ready decisions." },
    { icon: "◉", title: "Analytics & Business Intelligence", color: "#a78bfa",
      body: "Conversational AI agents that query your data infrastructure, surface anomalies, generate narrative reports, and recommend actions — accessible to every decision-maker." },
    { icon: "⚙", title: "Manufacturing & Industrial", color: "#818cf8",
      body: "AI agents integrated with SCADA, MES, and IoT sensor networks to optimize production scheduling, predict equipment failures, and manage quality control workflows." },
    { icon: "◭", title: "Mixed Reality Environments", color: "#c084fc",
      body: "AI agents embedded within AR and VR applications — delivering real-time contextual guidance, powering immersive training simulations, and enabling hands-free operational control." },
  ];

  return (
    <div style={{ overflowY: "auto", flex: 1, background: BG }}>
      <div style={{ padding: "24px 20px 12px" }}>
        <div style={{
          fontFamily: "'SF Pro Text', -apple-system, sans-serif",
          fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase",
          color: PURPLE_MID, marginBottom: 6,
        }}>Practice Domains</div>
        <h2 style={{
          fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 300,
          color: TEXT, lineHeight: 1.2, marginBottom: 20,
        }}>Where We Work</h2>
      </div>
      <div style={{ padding: "0 16px 32px", display: "flex", flexDirection: "column", gap: 12 }}>
        {domains.map(({ icon, title, body, color }, i) => (
          <DomainCard key={i} icon={icon} title={title} body={body} color={color}/>
        ))}
      </div>
    </div>
  );
};

const DomainCard = ({ icon, title, body, color }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      background: SURFACE2, border: `1px solid ${open ? color + "55" : BORDER}`,
      borderRadius: 16, overflow: "hidden", transition: "border-color 0.25s",
    }}>
      <button onClick={() => setOpen(o => !o)} style={{
        display: "flex", alignItems: "center", gap: 14,
        width: "100%", background: "none", border: "none",
        padding: "16px 16px", cursor: "pointer", textAlign: "left",
      }}>
        <div style={{
          width: 42, height: 42, borderRadius: 12, flexShrink: 0,
          background: `${color}22`, display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: 18, color: color,
        }}>{icon}</div>
        <span style={{
          flex: 1, fontFamily: "'SF Pro Text', -apple-system, sans-serif",
          fontSize: 15, fontWeight: 600, color: TEXT,
        }}>{title}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke={color} strokeWidth="2" strokeLinecap="round"
          style={{ flexShrink: 0, transform: open ? "rotate(90deg)" : "rotate(0)", transition: "transform 0.25s" }}>
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </button>
      {open && (
        <div style={{
          padding: "0 16px 16px 72px",
          fontFamily: "'SF Pro Text', -apple-system, sans-serif",
          fontSize: 13, fontWeight: 400, color: MUTED, lineHeight: 1.65,
        }}>{body}</div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────
const ContactScreen = () => {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", company: "",
    role: "", message: "", domains: [],
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(null);

  const roles = [
    "C-Suite / Executive", "VP / Director", "Head of Product / Tech",
    "Operations Lead", "Engineering Manager", "Consultant / Advisor", "Other",
  ];
  const domainOptions = [
    "Email & Comms", "E-Commerce", "Documents", "Analytics", "Manufacturing", "Mixed Reality",
  ];
  const engagementTypes = [
    "Strategic Advisory", "Architecture Design", "Proof-of-Concept",
    "Full Deployment", "Managed Advisory", "Team Training", "Exploring Options",
  ];

  const set = (key) => (e) => {
    setForm(f => ({ ...f, [key]: e.target.value }));
    setErrors(er => ({ ...er, [key]: false }));
  };

  const toggleDomain = (d) => {
    setForm(f => ({
      ...f,
      domains: f.domains.includes(d) ? f.domains.filter(x => x !== d) : [...f.domains, d],
    }));
  };

  const submit = () => {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = true;
    if (!form.email.trim()) errs.email = true;
    if (!form.message.trim()) errs.message = true;
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
  };

  const inputStyle = (key) => ({
    width: "100%", background: SURFACE3,
    border: `1px solid ${errors[key] ? "#e05c7a" : focused === key ? PURPLE : BORDER}`,
    borderRadius: 10, padding: "12px 14px",
    fontFamily: "'SF Pro Text', -apple-system, sans-serif",
    fontSize: 15, color: TEXT, outline: "none",
    boxShadow: focused === key ? `0 0 0 3px rgba(124,58,237,0.15)` : "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  });

  const labelStyle = {
    fontFamily: "'SF Pro Text', -apple-system, sans-serif",
    fontSize: 11, fontWeight: 600, letterSpacing: "0.1em",
    textTransform: "uppercase", color: PURPLE_LT,
    display: "block", marginBottom: 6,
  };

  if (submitted) return (
    <div style={{
      flex: 1, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: BG, padding: 32, textAlign: "center",
    }}>
      <div style={{
        width: 72, height: 72, borderRadius: 20,
        background: "rgba(124,58,237,0.2)", border: `1px solid ${BORDER}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: 24, fontSize: 28,
      }}>✓</div>
      <h3 style={{
        fontFamily: "Georgia, serif", fontSize: 24, fontWeight: 300,
        color: TEXT, marginBottom: 12, lineHeight: 1.3,
      }}>Request Received</h3>
      <p style={{
        fontFamily: "'SF Pro Text', -apple-system, sans-serif",
        fontSize: 14, color: MUTED, lineHeight: 1.65, maxWidth: 260,
        marginBottom: 32,
      }}>
        A member of the Rutherford team will be in touch within one business day to schedule your advisory session.
      </p>
      <button onClick={() => setSubmitted(false)} style={{
        background: "none", border: `1px solid ${BORDER}`, borderRadius: 12,
        color: PURPLE_LT, fontFamily: "'SF Pro Text', -apple-system, sans-serif",
        fontSize: 14, fontWeight: 600, padding: "12px 28px", cursor: "pointer",
      }}>Send Another Request</button>
    </div>
  );

  return (
    <div style={{ overflowY: "auto", flex: 1, background: BG }}>
      <div style={{ padding: "24px 20px 4px" }}>
        <div style={{
          fontFamily: "'SF Pro Text', -apple-system, sans-serif",
          fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase",
          color: PURPLE_MID, marginBottom: 6,
        }}>Get in Touch</div>
        <h2 style={{
          fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 300,
          color: TEXT, lineHeight: 1.2, marginBottom: 6,
        }}>Advisory Session</h2>
        <p style={{
          fontFamily: "'SF Pro Text', -apple-system, sans-serif",
          fontSize: 13, color: MUTED, lineHeight: 1.55, marginBottom: 20,
        }}>We respond within 1 business day. First session is complimentary.</p>
      </div>

      <div style={{ padding: "0 16px 40px", display: "flex", flexDirection: "column", gap: 16 }}>

        {/* Name row */}
        <div style={{ display: "flex", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>First Name *</label>
            <input value={form.firstName} onChange={set("firstName")}
              onFocus={() => setFocused("firstName")} onBlur={() => setFocused(null)}
              placeholder="Jane" style={inputStyle("firstName")}/>
          </div>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Last Name</label>
            <input value={form.lastName} onChange={set("lastName")}
              onFocus={() => setFocused("lastName")} onBlur={() => setFocused(null)}
              placeholder="Smith" style={inputStyle("lastName")}/>
          </div>
        </div>

        {/* Email */}
        <div>
          <label style={labelStyle}>Work Email *</label>
          <input type="email" value={form.email} onChange={set("email")}
            onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
            placeholder="jane@company.com" style={inputStyle("email")}/>
        </div>

        {/* Company */}
        <div>
          <label style={labelStyle}>Company</label>
          <input value={form.company} onChange={set("company")}
            onFocus={() => setFocused("company")} onBlur={() => setFocused(null)}
            placeholder="Acme Corp" style={inputStyle("company")}/>
        </div>

        {/* Role */}
        <div>
          <label style={labelStyle}>Your Role</label>
          <div style={{ position: "relative" }}>
            <select value={form.role} onChange={set("role")} style={{
              ...inputStyle("role"), appearance: "none", paddingRight: 36,
            }}>
              <option value="">Select role…</option>
              {roles.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
              <ChevronRight size={14} color={MUTED}/>
            </div>
          </div>
        </div>

        {/* Domains */}
        <div>
          <label style={labelStyle}>Domains of Interest</label>
          <div style={{
            background: SURFACE, border: `1px solid ${BORDER}`,
            borderRadius: 12, overflow: "hidden",
          }}>
            {domainOptions.map((d, i) => (
              <button key={d} onClick={() => toggleDomain(d)} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                width: "100%", background: "none", border: "none",
                borderBottom: i < domainOptions.length - 1 ? `1px solid ${BORDER}` : "none",
                padding: "13px 16px", cursor: "pointer",
              }}>
                <span style={{
                  fontFamily: "'SF Pro Text', -apple-system, sans-serif",
                  fontSize: 14, fontWeight: 400, color: form.domains.includes(d) ? TEXT : MUTED,
                }}>{d}</span>
                <div style={{
                  width: 22, height: 22, borderRadius: 6,
                  background: form.domains.includes(d) ? PURPLE : "transparent",
                  border: `1.5px solid ${form.domains.includes(d) ? PURPLE : BORDER}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.18s",
                }}>
                  {form.domains.includes(d) && <CheckIcon size={12} color="#fff"/>}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Engagement type */}
        <div>
          <label style={labelStyle}>Engagement Type</label>
          <div style={{ position: "relative" }}>
            <select value={form.engagement} onChange={set("engagement")} style={{
              ...inputStyle("engagement"), appearance: "none", paddingRight: 36,
            }}>
              <option value="">What are you looking for?</option>
              {engagementTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
              <ChevronRight size={14} color={MUTED}/>
            </div>
          </div>
        </div>

        {/* Message */}
        <div>
          <label style={labelStyle}>Your Challenge *</label>
          <textarea value={form.message} onChange={set("message")}
            onFocus={() => setFocused("message")} onBlur={() => setFocused(null)}
            placeholder="Describe what you're trying to solve…"
            rows={5} style={{ ...inputStyle("message"), resize: "none", lineHeight: 1.6 }}/>
        </div>

        {/* Contact info */}
        <div style={{
          background: SURFACE2, border: `1px solid ${BORDER}`,
          borderRadius: 12, padding: "14px 16px",
          display: "flex", flexDirection: "column", gap: 10,
        }}>
          {[
            { icon: "✉", text: "advisory@rutherfordai.com" },
            { icon: "◈", text: "Response within 1 business day" },
            { icon: "⚙", text: "NDA available upon request" },
          ].map(({ icon, text }) => (
            <div key={text} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ color: PURPLE_MID, fontSize: 14 }}>{icon}</span>
              <span style={{
                fontFamily: "'SF Pro Text', -apple-system, sans-serif",
                fontSize: 12, color: MUTED,
              }}>{text}</span>
            </div>
          ))}
        </div>

        {/* Submit */}
        <button onClick={submit} style={{
          background: PURPLE, border: "none", borderRadius: 14,
          color: TEXT, fontFamily: "'SF Pro Text', -apple-system, sans-serif",
          fontSize: 16, fontWeight: 700, padding: "16px",
          cursor: "pointer", width: "100%",
          boxShadow: "0 6px 28px rgba(124,58,237,0.45)",
          letterSpacing: "0.01em",
          transition: "transform 0.15s, box-shadow 0.15s",
        }}
        onMouseDown={e => { e.currentTarget.style.transform = "scale(0.98)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(124,58,237,0.3)"; }}
        onMouseUp={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 6px 28px rgba(124,58,237,0.45)"; }}
        >
          Submit Request
        </button>

        <p style={{
          fontFamily: "'SF Pro Text', -apple-system, sans-serif",
          fontSize: 11, color: "rgba(196,160,255,0.35)", textAlign: "center",
          letterSpacing: "0.08em",
        }}>YOUR INFORMATION IS KEPT STRICTLY CONFIDENTIAL</p>
      </div>
    </div>
  );
};

// ─── PHONE SHELL ────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("home");

  const screens = { home: HomeScreen, services: ServicesScreen, domains: DomainsScreen, contact: ContactScreen };
  const Screen = screens[tab];

  return (
    <div style={{
      minHeight: "100vh", background: "#050408",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "24px 16px",
      fontFamily: "'SF Pro Text', -apple-system, sans-serif",
    }}>
      {/* Phone frame */}
      <div style={{
        width: 390, height: 844,
        background: BG,
        borderRadius: 54,
        overflow: "hidden",
        boxShadow: `
          0 0 0 1px rgba(124,58,237,0.25),
          0 0 0 10px #1a1528,
          0 0 0 11px rgba(124,58,237,0.15),
          0 40px 80px rgba(0,0,0,0.8),
          0 0 60px rgba(124,58,237,0.12)
        `,
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}>
        {/* Notch */}
        <div style={{
          position: "absolute", top: 0, left: "50%",
          transform: "translateX(-50%)",
          width: 126, height: 34,
          background: "#050408",
          borderRadius: "0 0 20px 20px",
          zIndex: 10,
        }}/>

        <StatusBar/>

        {/* Screen content */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", paddingTop: 4 }}>
          <Screen onNavigate={setTab}/>
        </div>

        <TabBar active={tab} onChange={setTab}/>

        {/* Home indicator */}
        <div style={{
          height: 5, width: 134,
          background: "rgba(232,226,245,0.3)",
          borderRadius: 3, margin: "0 auto 8px",
          flexShrink: 0,
        }}/>
      </div>
    </div>
  );
}
