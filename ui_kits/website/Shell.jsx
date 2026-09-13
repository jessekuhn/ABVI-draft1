const NS = window.ABVInnsbruckDesignSystem_9c791c;
const { Logo, Icon, Button, IconButton } = NS;

const NAV = [
  { label: "Home", key: "home" },
  { label: "Über uns", key: "about", children: ["Der Verein", "Vorstand", "Beirat"] },
  { label: "Events", key: "events", children: ["Veranstaltungen", "Börsenführerschein", "How To Pitch", "Trading Competition"] },
  { label: "Netzwerk & Partner", key: "partners" },
  { label: "Mitgliedschaft", key: "join", children: ["Informationen", "Mitglied werden", "Zeitschriften"] }
];

function SiteHeader({ route, onNavigate }) {
  const [open, setOpen] = React.useState(null);
  return (
    <header className="on-dark" style={{ background: "var(--oxford-blue)", position: "sticky", top: 0, zIndex: 30 }}>
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--space-6)", height: 84, display: "flex", alignItems: "center", gap: "var(--space-8)" }}>
        <Logo variant="wordmark" tone="light" height={40} assetBase="../../assets" onClick={() => onNavigate("home")} style={{ cursor: "pointer" }} />
        <nav style={{ display: "flex", gap: "var(--space-6)", marginLeft: "auto" }}>
          {NAV.map((item) => (
            <div key={item.key} style={{ position: "relative" }} onMouseEnter={() => setOpen(item.key)} onMouseLeave={() => setOpen(null)}>
              <button
                type="button"
                onClick={() => onNavigate(item.key)}
                style={{
                  background: "none", border: 0, cursor: "pointer", font: "inherit",
                  fontSize: "var(--text-sm)", fontWeight: "var(--weight-semibold)", letterSpacing: "var(--tracking-wide)",
                  color: route === item.key ? "var(--tan)" : "rgba(255,255,255,.86)",
                  padding: "8px 0", display: "flex", alignItems: "center", gap: 6
                }}
              >
                {item.label}
                {item.children ? <Icon name="chevron-down" size={14} /> : null}
              </button>
              {item.children && open === item.key ? (
                <div style={{ position: "absolute", top: "100%", left: -12, background: "var(--white)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-sm)", boxShadow: "var(--shadow-raised)", padding: "var(--space-2)", minWidth: 210 }}>
                  {item.children.map((c) => (
                    <button key={c} type="button" onClick={() => onNavigate(item.key)}
                      style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: 0, cursor: "pointer", font: "inherit", fontSize: "var(--text-sm)", color: "var(--text-body)", padding: "8px var(--space-3)", borderRadius: "var(--radius-xs)" }}>
                      {c}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>
        <IconButton icon={<Icon name="search" size={18} />} label="Suche" variant="ghost" />
        <Button variant="inverse" size="sm" onClick={() => onNavigate("join")}>Mitglied werden</Button>
      </div>
    </header>
  );
}

function SiteFooter({ onNavigate }) {
  return (
    <footer className="on-dark" style={{ background: "var(--gunmetal)", paddingTop: "var(--space-16)" }}>
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--space-6)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr", gap: "var(--space-12)", paddingBottom: "var(--space-12)" }}>
          <div>
            <Logo variant="emblem" tone="light" height={130} assetBase="../../assets" />
          </div>
          <div>
            <p className="abv-eyebrow" style={{ color: "var(--tan)", marginBottom: "var(--space-4)" }}>Kontakt</p>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--white)", lineHeight: 1.8, margin: 0 }}>
              <strong>Akademischer Börsenverein Innsbruck</strong><br />
              c/o: Institut für Banken und Finanzen<br />
              Universitätsstraße 15<br />
              A-6020 Innsbruck
            </p>
            <p style={{ fontSize: "var(--text-sm)", marginTop: "var(--space-3)" }}>
              <a href="#" style={{ color: "var(--tan)" }}>info@boersenverein.at</a>
            </p>
          </div>
          <div>
            <p className="abv-eyebrow" style={{ color: "var(--tan)", marginBottom: "var(--space-4)" }}>Verein</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", fontSize: "var(--text-sm)" }}>
              {["Mitglied werden", "Statuten", "Newsletter", "Datenschutz", "Impressum"].map((l) => (
                <a key={l} href="#" onClick={(e) => { e.preventDefault(); onNavigate("join"); }} style={{ color: "rgba(255,255,255,.86)", textDecoration: "none" }}>{l}</a>
              ))}
            </div>
            <div style={{ display: "flex", gap: "var(--space-2)", marginTop: "var(--space-5)" }}>
              {[["facebook", "Facebook"], ["instagram", "Instagram"], ["linkedin", "LinkedIn"]].map(([i, l]) => (
                <IconButton key={i} icon={<Icon name={i} size={18} />} label={l} variant="outline" round />
              ))}
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid var(--border-inverse)", padding: "var(--space-6) 0", display: "flex", justifyContent: "space-between", gap: "var(--space-6)", fontSize: "var(--text-xs)", color: "var(--text-inverse-muted)" }}>
          <span>Copyright 2021-2026 © Akademischer Börsenverein Innsbruck</span>
          <span>Jegliche Informationen dienen ausschließlich zu Bildungszwecken.</span>
        </div>
      </div>
    </footer>
  );
}

function Section({ eyebrow, title, lead, children, background = "var(--surface-page)", wide = false }) {
  return (
    <section style={{ background, padding: "var(--space-24) 0" }}>
      <div style={{ maxWidth: wide ? "none" : "var(--container-max)", margin: "0 auto", padding: "0 var(--space-6)" }}>
        {eyebrow ? <p className="abv-eyebrow">{eyebrow}</p> : null}
        {title ? <><hr className="abv-rule" style={{ margin: "var(--space-3) 0 var(--space-6)" }} /><h2 style={{ fontSize: "var(--text-3xl)", maxWidth: "24ch" }}>{title}</h2></> : null}
        {lead ? <p style={{ maxWidth: "62ch", fontSize: "var(--text-md)", color: "var(--text-muted)" }}>{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}

// Stand-in for photography. The brand material contains no imagery, so every
// image slot is marked rather than filled with something off-brand.
function ImagePlaceholder({ height = 320, label = "Bildplatz", tone = "muted", corner = false }) {
  const bg = tone === "tan" ? "var(--tan)" : tone === "navy" ? "var(--navy-100)" : "var(--cultured)";
  return (
    <div style={{
      height, background: bg, display: "grid", placeItems: "center",
      borderRadius: corner ? "var(--radius-md) var(--radius-panel) var(--radius-md) var(--radius-md)" : "var(--radius-md)"
    }}>
      <span style={{ fontSize: "var(--text-xs)", letterSpacing: "var(--tracking-caps)", textTransform: "uppercase", color: "var(--ink-500)" }}>{label}</span>
    </div>
  );
}

Object.assign(window, { SiteHeader, SiteFooter, Section, ImagePlaceholder, NAV });
