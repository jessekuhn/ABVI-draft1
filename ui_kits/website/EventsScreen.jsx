const { Button, Card, Badge, Tag, Tabs, Icon, Input, Dialog, Toast, ToastStack, Switch, Tooltip } = window.ABVInnsbruckDesignSystem_9c791c;

const EVENTS = [
  { id: "e1", cat: "Fortbildung", title: "Börsenführerschein – Vortrag 4", when: "26.11., 18:30 – 21:00", where: "SoWi – Seminarraum 4", members: true, open: true,
    body: "Auch dieses Semester bietet der ABVI allen Mitgliedern die Möglichkeit den Börsenführerschein zu absolvieren. Dieser Kurs wird in Zusammenarbeit mit dem Dachverband BHI angeboten." },
  { id: "e2", cat: "Fachvortrag", title: "Live Q&A mit CIL", when: "20.11., 18:00", where: "Online via Microsoft Teams", members: true, open: true,
    body: "In dieser Session von CIL Management and Consultants erwarten euch spannende Einblicke in die Welt des Mergers & Acquisitions." },
  { id: "e3", cat: "Get-Together", title: "Get-Together", when: "12.11., 20:00", where: "Pfiff-Bar", members: false, open: true,
    body: "Reguläres Get-Together des ABVI." },
  { id: "e4", cat: "Fachvortrag", title: "The anatomy of the low-risk anomaly", when: "13.12., 18:30", where: "SoWi, Hörsaal 1", members: true, open: false,
    body: "Wir freuen uns BSc, MSc Felix Kunz, vom Institut für Banken und Finanzen der Universität Innsbruck, wieder als Vortragenden bei uns begrüßen zu können." },
  { id: "e5", cat: "Exkursion", title: "Exkursion: „Klang der Kapitalmärkte“", when: "25.05., 20:00", where: "Haus der Musik", members: true, open: true,
    body: "Der ABVI lädt seine Mitglieder auf einen Konzertbesuch im Haus der Musik ein. Dresscode: Elegant." },
  { id: "e6", cat: "Get-Together", title: "Christkindlmarkt", when: "13.12., 18:30", where: "Christkindlmarkt Altstadt", members: false, open: true,
    body: "Liebe Mitglieder, wir freuen uns am Christkindlmarkt in der Altstadt mit euch die bevorstehenden Weihnachtsferien einzuläuten!" }
];

const FILTERS = ["Alle", "Fachvortrag", "Fortbildung", "Get-Together", "Exkursion"];

function EventsScreen() {
  const [tab, setTab] = React.useState("next");
  const [filter, setFilter] = React.useState("Alle");
  const [membersOnly, setMembersOnly] = React.useState(false);
  const [active, setActive] = React.useState(null);
  const [toast, setToast] = React.useState(null);

  const list = EVENTS.filter((e) => (filter === "Alle" || e.cat === filter) && (!membersOnly || e.members));

  return (
    <main>
      <section className="on-dark" style={{ position: "relative", background: "var(--navy-600)" }}>
        <div style={{ position: "absolute", inset: 0, background: "var(--scrim-bottom)" }} />
        <div style={{ position: "relative", maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--space-24) var(--space-6) var(--space-16)" }}>
          <p className="abv-eyebrow" style={{ color: "var(--tan)" }}>Veranstaltungen</p>
          <h1 style={{ color: "var(--white)", fontSize: "var(--text-4xl)", margin: "var(--space-4) 0 var(--space-4)" }}>Events</h1>
          <p style={{ color: "var(--white)", fontSize: "var(--text-lg)", maxWidth: "40ch", margin: 0 }}>
            Unsere Fachvorträge, Exkursionen, Trading Competition, Börsenführerschein-Seminare und Stammtischtreffen.
          </p>
        </div>
      </section>

      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--space-12) var(--space-6) var(--space-24)" }}>
        <Tabs value={tab} onChange={setTab} items={[{ value: "next", label: "Bevorstehende Events", count: list.length }, { value: "past", label: "Vergangene Events", count: 64 }]} />

        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", margin: "var(--space-6) 0 var(--space-8)", flexWrap: "wrap" }}>
          {FILTERS.map((f) => (
            <Tag key={f} selected={filter === f} onClick={() => setFilter(f)}>{f}</Tag>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
            <Switch label="Nur Mitglieder-Events" checked={membersOnly} onChange={(e) => setMembersOnly(e.target.checked)} />
            <Tooltip content="Kalender abonnieren (ICS)" side="left">
              <Button variant="ghost" size="sm" iconLeft={<Icon name="calendar-plus" size={16} />}>Kalender</Button>
            </Tooltip>
          </div>
        </div>

        {tab === "next" ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "var(--space-6)" }}>
            {list.map((e) => (
              <Card key={e.id} interactive eyebrow={e.cat} title={e.title} onClick={() => setActive(e)}
                footer={<>
                  {e.members ? <Badge tone="attention">Nur für Mitglieder</Badge> : <Badge tone="neutral">Offen für alle</Badge>}
                  {e.open ? <Badge tone="positive" variant="outline">Anmeldung offen</Badge> : <Badge tone="critical" variant="soft">Ausgebucht</Badge>}
                </>}>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>
                  <span style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="calendar-days" size={16} />{e.when}</span>
                  <span style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="map-pin" size={16} />{e.where}</span>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div>
            <p className="abv-eyebrow" style={{ marginBottom: "var(--space-4)" }}>Events 2024</p>
            <div style={{ borderTop: "1px solid var(--border-subtle)" }}>
              {EVENTS.map((e) => (
                <div key={e.id} style={{ display: "grid", gridTemplateColumns: "160px 1fr auto", gap: "var(--space-6)", alignItems: "center", padding: "var(--space-4) 0", borderBottom: "1px solid var(--border-subtle)" }}>
                  <span style={{ fontSize: "var(--text-sm)", color: "var(--text-subtle)", fontVariantNumeric: "tabular-nums" }}>{e.when}</span>
                  <span style={{ fontWeight: "var(--weight-semibold)", color: "var(--text-heading)" }}>{e.title}</span>
                  <Badge tone="neutral" variant="outline">{e.cat}</Badge>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Dialog open={Boolean(active)} eyebrow={active ? active.cat : ""} title={active ? active.title : ""} onClose={() => setActive(null)}
        footer={<>
          <Button variant="ghost" onClick={() => setActive(null)}>Schließen</Button>
          <Button disabled={active ? !active.open : false} onClick={() => { setActive(null); setToast("Anmeldung erhalten"); }}>
            {active && active.open ? "Anmelden" : "Ausgebucht"}
          </Button>
        </>}>
        {active ? (
          <>
            <div style={{ display: "flex", gap: "var(--space-6)", fontSize: "var(--text-sm)", color: "var(--text-muted)", marginBottom: "var(--space-4)" }}>
              <span style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="calendar-days" size={16} />{active.when}</span>
              <span style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="map-pin" size={16} />{active.where}</span>
            </div>
            <p style={{ margin: 0 }}>{active.body}</p>
          </>
        ) : null}
      </Dialog>

      {toast ? (
        <ToastStack>
          <Toast tone="positive" title={toast} onDismiss={() => setToast(null)}>Du bekommst die Bestätigung per E-Mail.</Toast>
        </ToastStack>
      ) : null}
    </main>
  );
}

Object.assign(window, { EventsScreen });
