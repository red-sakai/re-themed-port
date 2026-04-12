export default function Home() {
  const hotspots = [
    { city: "Raccoon City", level: "Critical", spread: "96%" },
    { city: "Arklay Mountains", level: "Severe", spread: "74%" },
    { city: "Stone-Ville", level: "Elevated", spread: "43%" },
  ];

  const directives = [
    "Seal access points and avoid enclosed ventilation routes.",
    "Use high-lumen light to disorient infected in close quarters.",
    "Keep comms on channel 7.5 and report bio-sign anomalies.",
    "Never approach unresponsive bodies without perimeter cover.",
  ];

  return (
    <main className="site-shell">
      <div className="fog" aria-hidden="true" />
      <div className="scanline" aria-hidden="true" />

      <section className="hero reveal">
        <p className="kicker">Umbrella Incident Archive 04.12.2026</p>
        <h1>
          Resident Evil
          <span>Containment Protocol</span>
        </h1>
        <p className="hero-copy">
          A classified portal tracking urban biohazard spread, survivor
          operations, and active quarantine zones across the region.
        </p>
        <div className="hero-cta">
          <a href="#status">View Outbreak Status</a>
          <a href="#directive" className="secondary">
            Mission Directive
          </a>
        </div>
      </section>

      <section id="status" className="panel reveal stagger-1">
        <header>
          <h2>Outbreak Heat Map</h2>
          <p>Live telemetry from field teams and satellite sweeps.</p>
        </header>

        <div className="grid-cards">
          {hotspots.map((zone) => (
            <article key={zone.city} className="status-card">
              <h3>{zone.city}</h3>
              <p className="level">Threat: {zone.level}</p>
              <p className="spread">Infection Spread {zone.spread}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="split reveal stagger-2">
        <article className="panel timeline">
          <h2>Incident Timeline</h2>
          <ul>
            <li>
              <span>20:40</span> Unidentified carrier enters downtown transit
              terminal.
            </li>
            <li>
              <span>21:15</span> Local hospital reports first cluster of violent
              neurological episodes.
            </li>
            <li>
              <span>22:07</span> Quarantine perimeter activated; all outbound
              roads sealed.
            </li>
            <li>
              <span>23:32</span> S.T.A.R.S. response units deployed to sectors B
              and D.
            </li>
          </ul>
        </article>

        <article id="directive" className="panel checklist">
          <h2>Survival Directive</h2>
          <ol>
            {directives.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ol>
        </article>
      </section>
    </main>
  );
}
