const { Button, Card, Badge, Icon, Logo } = window.ABVInnsbruckDesignSystem_9c791c;

const STATS = [
  { value: "215", label: "Mitglieder" },
  { value: "8", label: "Vorstände, die euch immer behilflich sind" },
  { value: "6", label: "Teams, die aktiv das Vereinsleben gestalten" }
];

const FORMATS = [
  { icon: "presentation", title: "Vorträge", body: "Bei den Vorträgen geht es darum, „First hand-knowledge“ von Expert/innen zu erlangen. Vor allem in Zusammenarbeit mit der Universität Innsbruck, aber auch autonom und mit unserem Partner, der Volksbank Tirol." },
  { icon: "users", title: "Get-Togethers", body: "Die Get-Togethers sind dazu da, euch die Möglichkeit zu geben, mit Gleichgesinnten zusammenzukommen. Egal ob beim Stammtisch, bei Ausflügen oder bei Lauftreffs." },
  { icon: "graduation-cap", title: "Fortbildung", body: "Mit dem Börsenführerschein lernst du die grundlegenden Elemente des Investierens kennen. Die Trading Competition stellt das erlernte Wissen dann im fiktiven Umfeld auf die Probe." }
];

function HomeScreen({ onNavigate }) {
  return (
    <main>
      <section className="on-dark" style={{ background: "var(--oxford-blue)", position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--space-24) var(--space-6)", display: "grid", gridTemplateColumns: "1.15fr .85fr", gap: "var(--space-16)", alignItems: "center" }}>
          <div>
            <p className="abv-eyebrow" style={{ color: "var(--tan)" }}>Willkommen beim</p>
            <h1 style={{ fontSize: "var(--text-5xl)", letterSpacing: "var(--tracking-tight)", margin: "var(--space-4) 0 var(--space-6)", color: "var(--white)", maxWidth: "20ch" }}>
              Akademischen Börsenverein Innsbruck
            </h1>
            <p style={{ fontSize: "var(--text-md)", color: "var(--text-inverse-muted)", maxWidth: "52ch" }}>
              Ein studentischer Verein für den interdisziplinären Austausch rund um die Themen Börse, Finanzen und Wirtschaft.
            </p>
            <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "var(--space-8)" }}>
              <Button variant="inverse" size="lg" onClick={() => onNavigate("join")}>Mitglied werden</Button>
              <Button variant="ghost" size="lg" style={{ color: "var(--tan)" }} onClick={() => onNavigate("about")}>Vorstand werden</Button>
            </div>
          </div>
          <div style={{ display: "grid", placeItems: "center" }}>
            <Logo variant="emblem" tone="light" height={300} assetBase="../../assets" />
          </div>
        </div>
      </section>

      <Section eyebrow="Willkommen" title="beim Akademischen Börsenverein Innsbruck">
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr .9fr", gap: "var(--space-16)", alignItems: "start" }}>
          <div>
            <p style={{ fontSize: "var(--text-md)", maxWidth: "58ch" }}>
              Der Akademische Börsenverein Innsbruck ist ein studentischer Verein für den interdisziplinären Austausch rund um die Themen <strong>Börse, Finanzen und Wirtschaft</strong>. Wir verfolgen das Ziel, unsere Mitglieder im Bereich des Wertpapier-, Banken- und Börsenwesens zu bilden und aufzuklären. Darüber hinaus möchten wir Kenntnisse im Bereich der Finanz- und Kapitalmärkte steigern. Dies möchten wir durch ein vielfältiges Angebot an <strong>Events und Fachvorträge</strong>, inklusive Vernetzungen mit der Praxis, erreichen.
            </p>
            <p style={{ maxWidth: "58ch", color: "var(--text-muted)" }}>
              Tief verwurzelt mit der <strong style={{ color: "var(--text-body)" }}>Universität Innsbruck</strong>, stehen wir allen Studierenden offen, die unser Interesse teilen: Unser Verein eint die verschiedensten Fachrichtungen im gemeinsamen Interesse an finanzwirtschaftlichen Themen – diese Vielfalt sehen wir als eine unserer Stärken.
            </p>
            <Button variant="secondary" iconRight={<Icon name="arrow-right" size={16} />} onClick={() => onNavigate("about")}>Unsere Überzeugungen</Button>
          </div>
          <ImagePlaceholder height={340} label="Gruppenfoto" corner />
        </div>
      </Section>

      <section style={{ background: "var(--cultured)", padding: "var(--space-16) 0" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--space-6)", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "var(--space-8)" }}>
          {STATS.map((s) => (
            <div key={s.label}>
              <div style={{ fontSize: "var(--text-5xl)", fontWeight: "var(--weight-semibold)", color: "var(--brown)", letterSpacing: "var(--tracking-tight)", lineHeight: 1 }}>{s.value}</div>
              <p style={{ margin: "var(--space-3) 0 0", fontSize: "var(--text-sm)", color: "var(--text-muted)", maxWidth: "24ch" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <Section eyebrow="Events" title="Unsere Veranstaltungen" lead="Es soll uns nicht langweilig werden beim Börsenverein. Darum ist unser Team Events ständig daran bestrebt, frischen Wind in die Bude zu bringen.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "var(--space-6)", marginTop: "var(--space-10)" }}>
          {FORMATS.map((f) => (
            <Card key={f.title} title={f.title}>
              <Icon name={f.icon} size={28} style={{ color: "var(--brown)", marginBottom: "var(--space-4)" }} />
              <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{f.body}</p>
            </Card>
          ))}
        </div>
        <div style={{ marginTop: "var(--space-8)" }}>
          <Button onClick={() => onNavigate("events")} iconRight={<Icon name="arrow-right" size={16} />}>Zu unseren Events</Button>
        </div>
      </Section>

      <Section eyebrow="Netzwerk" title="Unsere Partner" background="var(--surface-page)">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: "var(--space-4)", marginTop: "var(--space-8)" }}>
          {["BAFIT", "BVH e.V.", "Volksbank Tirol", "Finanzfluss", "TES"].map((p) => (
            <div key={p} style={{ height: 96, border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", display: "grid", placeItems: "center", fontSize: "var(--text-xs)", letterSpacing: "var(--tracking-caps)", textTransform: "uppercase", color: "var(--ink-500)" }}>{p}</div>
          ))}
        </div>
        <p style={{ marginTop: "var(--space-4)", fontSize: "var(--text-xs)", color: "var(--text-subtle)" }}>
          Partnerlogos gehören Dritten und liegen dem Design-System nicht bei — hier stehen Platzhalter.
        </p>
      </Section>

      <section className="on-dark" style={{ background: "var(--gunmetal)", padding: "var(--space-20) 0" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--space-6)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--space-8)" }}>
          <div>
            <p className="abv-eyebrow" style={{ color: "var(--tan)" }}>Mitgliedschaft</p>
            <h2 style={{ margin: "var(--space-3) 0 0", color: "var(--white)", fontSize: "var(--text-3xl)" }}>Bist du interessiert?</h2>
          </div>
          <Button variant="inverse" size="lg" onClick={() => onNavigate("join")}>Werde Mitglied</Button>
        </div>
      </section>
    </main>
  );
}

Object.assign(window, { HomeScreen });
