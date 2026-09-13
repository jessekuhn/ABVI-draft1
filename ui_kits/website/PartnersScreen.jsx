const { Card, Badge, Button, Icon } = window.ABVInnsbruckDesignSystem_9c791c;

const PARTNERS = [
  { name: "BAFIT", note: "Netzwerk für Banking, Accounting, Auditing, Finance & IT der Universität Innsbruck" },
  { name: "BVH e.V.", note: "Bundesverband der Börsenvereine an Deutschen Hochschulen — unser Dachverband" },
  { name: "Volksbank Tirol", note: "Partner für Fachvorträge und das Anlageforum" },
  { name: "Finanzfluss", note: "Medienpartner" },
  { name: "TES", note: "Partner" }
];

const EVENT_PARTNERS = ["Bendura Bank", "KPMG", "Deloitte", "Union Investment", "CIL Management Consultants"];

function PartnersScreen() {
  return (
    <main>
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--space-16) var(--space-6) var(--space-24)" }}>
        <p className="abv-eyebrow">Netzwerk</p>
        <hr className="abv-rule" style={{ margin: "var(--space-3) 0 var(--space-6)" }} />
        <h1 style={{ fontSize: "var(--text-4xl)", maxWidth: "22ch" }}>Netzwerk & Partner</h1>
        <p style={{ fontSize: "var(--text-md)", color: "var(--text-muted)", maxWidth: "60ch" }}>
          Vernetzung mit der Praxis ist Teil unseres Vereinsziels: Vorträge, Exkursionen und exklusive Einladungen entstehen gemeinsam mit unseren Partnern.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "var(--space-6)", marginTop: "var(--space-10)" }}>
          {PARTNERS.map((p) => (
            <Card key={p.name} title={p.name} media={<div style={{ height: 120, background: "var(--cultured)", display: "grid", placeItems: "center", fontSize: "var(--text-xs)", letterSpacing: "var(--tracking-caps)", textTransform: "uppercase", color: "var(--ink-500)" }}>Logo Platzhalter</div>}>
              <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{p.note}</p>
            </Card>
          ))}
        </div>

        <div style={{ marginTop: "var(--space-16)" }}>
          <p className="abv-eyebrow">Event Partner</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)", marginTop: "var(--space-4)" }}>
            {EVENT_PARTNERS.map((e) => <Badge key={e} tone="neutral" variant="outline" size="md">{e}</Badge>)}
          </div>
          <p style={{ marginTop: "var(--space-6)", fontSize: "var(--text-xs)", color: "var(--text-subtle)", maxWidth: "64ch" }}>
            Partner- und Eventpartner-Logos sind Eigentum Dritter und im Design-System nicht enthalten. In Layouts stehen Platzhalter, bis die Originaldateien vorliegen.
          </p>
        </div>

        <Card variant="deep" corner padding="lg" style={{ marginTop: "var(--space-16)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "var(--space-8)" }}>
          <div>
            <p className="abv-eyebrow" style={{ color: "var(--tan)" }}>Kooperation</p>
            <h2 style={{ color: "var(--white)", fontSize: "var(--text-2xl)", margin: "var(--space-2) 0 0" }}>Partner werden</h2>
          </div>
          <Button variant="inverse" iconRight={<Icon name="arrow-right" size={16} />}>Kontakt aufnehmen</Button>
        </Card>
      </div>
    </main>
  );
}

Object.assign(window, { PartnersScreen });
