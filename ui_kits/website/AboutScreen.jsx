const { Card, Badge, Tabs, Button, Icon } = window.ABVInnsbruckDesignSystem_9c791c;

const TEAMS = ["Team Events", "Team Trading", "Team Private Finance", "Team Legal", "Team Marketing", "Team Partner"];

function AboutScreen() {
  const [tab, setTab] = React.useState("verein");
  return (
    <main>
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--space-16) var(--space-6) var(--space-24)" }}>
        <p className="abv-eyebrow">Über uns</p>
        <hr className="abv-rule" style={{ margin: "var(--space-3) 0 var(--space-6)" }} />
        <h1 style={{ fontSize: "var(--text-4xl)", maxWidth: "20ch" }}>Der Verein</h1>

        <Tabs value={tab} onChange={setTab} items={[{ value: "verein", label: "Der Verein" }, { value: "vorstand", label: "Vorstand" }, { value: "beirat", label: "Beirat" }]} />

        {tab === "verein" ? (
          <div style={{ display: "grid", gridTemplateColumns: "1.05fr .95fr", gap: "var(--space-16)", marginTop: "var(--space-10)", alignItems: "start" }}>
            <div>
              <p style={{ fontSize: "var(--text-md)" }}>
                Als Verein haben wir es uns zum Ziel gesetzt, die Allgemeinheit im Bereich des Wertpapier-, Banken- und Börsenwesens zu bilden und aufzuklären. Dies möchten wir durch ein vielfältiges Angebot an Fachvorträgen und Exkursionen erreichen.
              </p>
              <p style={{ color: "var(--text-muted)" }}>
                Studierende der Universität Innsbruck haben im Wintersemester 2019/2020 die Gründung des Akademischen Börsenvereins Innsbruck vorbereitet. Am 6. März 2020 fand die offizielle Gründungsversammlung statt, womit der Verein final ins Leben gerufen wurde. Der Verein ist an der Universität Innsbruck, Institut für Banken und Finanzen, angesiedelt.
              </p>
              <p style={{ color: "var(--text-muted)" }}>
                Unsere Mitglieder haben durch die Mitarbeit im Verein die Möglichkeit, neue praktische Kompetenzen zu erlangen und durch die Schnittstelle zwischen Theorie und Praxis zu profitieren.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)", marginTop: "var(--space-6)" }}>
                {TEAMS.map((t) => <Badge key={t} tone="neutral" variant="outline" size="md">{t}</Badge>)}
              </div>
            </div>
            <ImagePlaceholder height={380} label="Vereinsfoto" tone="tan" corner />
          </div>
        ) : (
          <div style={{ marginTop: "var(--space-10)" }}>
            <p style={{ color: "var(--text-muted)", maxWidth: "62ch" }}>
              Die aktuellen Namen und Fotos des {tab === "vorstand" ? "Vorstands" : "Beirats"} liegen dem Design-System nicht bei. Die Karten zeigen die Struktur der Seite; Inhalte werden aus dem Vereinsverzeichnis eingesetzt.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "var(--space-6)", marginTop: "var(--space-6)" }}>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <Card key={i} padding="none" media={<ImagePlaceholder height={200} label="Porträt" />}>
                  <div style={{ padding: "var(--space-4)" }}>
                    <p className="abv-eyebrow" style={{ margin: "0 0 4px" }}>{tab === "vorstand" ? "Vorstand" : "Beirat"}</p>
                    <p style={{ margin: 0, fontWeight: "var(--weight-semibold)", color: "var(--text-heading)" }}>Name</p>
                    <p style={{ margin: "2px 0 0", fontSize: "var(--text-xs)", color: "var(--text-subtle)" }}>Ressort</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

Object.assign(window, { AboutScreen });
