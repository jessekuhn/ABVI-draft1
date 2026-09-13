const { Button, Card, Badge, Input, Select, Checkbox, Radio, RadioGroup, Icon, Toast, ToastStack } = window.ABVInnsbruckDesignSystem_9c791c;

const BENEFITS = [
  "Zugang zu allen Fachvorträgen und internen Events",
  "Börsenführerschein in Zusammenarbeit mit dem Dachverband BVH e.V.",
  "Teilnahme an der Trading Competition und How To Pitch",
  "Zeitschriften und Netzwerk mit der Praxis"
];

function MembershipScreen() {
  const [sent, setSent] = React.useState(false);
  const [consent, setConsent] = React.useState(false);
  return (
    <main>
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--space-16) var(--space-6) var(--space-24)", display: "grid", gridTemplateColumns: ".95fr 1.05fr", gap: "var(--space-16)", alignItems: "start" }}>
        <div>
          <p className="abv-eyebrow">Mitgliedschaft</p>
          <hr className="abv-rule" style={{ margin: "var(--space-3) 0 var(--space-6)" }} />
          <h1 style={{ fontSize: "var(--text-4xl)", maxWidth: "18ch" }}>Mitglied werden</h1>
          <p style={{ fontSize: "var(--text-md)", color: "var(--text-muted)", maxWidth: "46ch" }}>
            Unser Verein eint die verschiedensten Fachrichtungen im gemeinsamen Interesse an finanzwirtschaftlichen Themen – diese Vielfalt sehen wir als eine unserer Stärken.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", marginTop: "var(--space-8)" }}>
            {BENEFITS.map((b) => (
              <div key={b} style={{ display: "flex", gap: "var(--space-3)", alignItems: "flex-start" }}>
                <Icon name="check" size={18} style={{ color: "var(--russian-green)", marginTop: 3 }} />
                <span style={{ fontSize: "var(--text-sm)" }}>{b}</span>
              </div>
            ))}
          </div>
          <Card variant="muted" style={{ marginTop: "var(--space-8)" }}>
            <p style={{ margin: 0, fontSize: "var(--text-xs)", color: "var(--text-muted)", lineHeight: 1.7 }}>
              <strong>Haftungsausschluss</strong> Jegliche Informationen auf dieser Webseite sind keine Empfehlungen, sie dienen ausschließlich zu Bildungszwecken. Der ABVI macht keine Anlageberatung.
            </p>
          </Card>
        </div>

        <Card padding="lg" corner>
          <p className="abv-eyebrow">Antrag</p>
          <h2 style={{ fontSize: "var(--text-xl)", margin: "var(--space-2) 0 var(--space-6)" }}>Deine Angaben</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-5)" }}>
            <Input label="Vorname" required placeholder="Vorname" />
            <Input label="Nachname" required placeholder="Nachname" />
            <Input label="E-Mail Adresse" required type="email" placeholder="name@student.uibk.ac.at" className="span2" />
            <Input label="Matrikelnummer" placeholder="12345678" />
            <Select label="Studienrichtung" placeholder="Bitte wählen" options={["Wirtschaftswissenschaften", "Rechtswissenschaften", "Technik", "Geisteswissenschaften", "Andere"]} />
          </div>
          <div style={{ marginTop: "var(--space-6)" }}>
            <RadioGroup legend="Wie hast du von uns erfahren?" direction="row">
              <Radio name="src" value="uni" label="Universität" defaultChecked />
              <Radio name="src" value="social" label="Social Media" />
              <Radio name="src" value="friends" label="Freunde" />
            </RadioGroup>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", marginTop: "var(--space-6)" }}>
            <Checkbox label="Newsletter abonnieren" description="Ein bis zwei Mal monatlich. Abmeldung jederzeit möglich." />
            <Checkbox label="Ich erkläre mich mit der Speicherung und Verarbeitung meiner Daten gemäß der Datenschutzerklärung einverstanden."
              checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", marginTop: "var(--space-8)" }}>
            <Button size="lg" disabled={!consent} onClick={() => setSent(true)}>Antrag senden</Button>
            <span style={{ fontSize: "var(--text-xs)", color: "var(--text-subtle)" }}>Mitgliedsbeitrag: siehe Statuten</span>
          </div>
        </Card>
      </div>

      {sent ? (
        <ToastStack>
          <Toast tone="positive" title="Antrag erhalten" onDismiss={() => setSent(false)}>Wir melden uns per E-Mail bei dir.</Toast>
        </ToastStack>
      ) : null}
    </main>
  );
}

Object.assign(window, { MembershipScreen });
