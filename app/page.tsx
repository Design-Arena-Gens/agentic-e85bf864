export default function Page() {
  return (
    <main className="container">
      <div className="grid">
        <section className="card">
          <span className="badge">Newest 5? pick</span>
          <h1>Steigenberger Ras Soma ? Best Beach + Live Reef Access</h1>
          <p className="lede">
            Opened in 2020 near Soma Bay (Hurghada area), this modern 5-star blends a
            sweeping, powder-sand beach with access to vibrant live coral via nearby jetties
            on the Abu Soma reef system. It offers spacious contemporary rooms, refined dining,
            and a tranquil, upscale vibe.
          </p>

          <div className="section">
            <div className="section-title">Why it wins</div>
            <ul>
              <li><strong>New and luxurious</strong>: among the newest true 5? resorts in the Hurghada area (2020).</li>
              <li><strong>Beach quality</strong>: wide, swimmable lagoon-style shoreline with clear, calm water.</li>
              <li><strong>Live reef access</strong>: snorkeling from nearby jetties brings you over healthy coral gardens and fish life.</li>
              <li><strong>Peaceful ambience</strong>: polished service and quiet, design-forward public spaces.</li>
            </ul>
          </div>

          <div className="section">
            <div className="section-title">Good to know</div>
            <ul>
              <li>House reefs in the wider Hurghada coast vary; the Soma/Makadi/Sahl Hasheesh bays generally offer the best coral access.</li>
              <li>For peak visibility and marine life, go early morning; use reef-safe sunscreen and respect no-touch marine rules.</li>
            </ul>
          </div>
        </section>

        <aside className="card">
          <div className="section-title">Strong runners?up</div>
          <ul>
            <li>
              <strong>Rixos Premium Magawish (2021)</strong> ? ultra-wide sandy beach and luxe suites; snorkeling is lighter vs. bay reefs.
            </li>
            <li>
              <strong>Baron Palace Sahl Hasheesh (2014)</strong> ? spectacular bay setting; jetty access to living coral patches.
            </li>
            <li>
              <strong>Fort Arabesque, Makadi Bay</strong> ? older, but famed easy-access house reef with vibrant coral and fish.
            </li>
            <li>
              <strong>Steigenberger Pure Lifestyle (2018)</strong> ? chic adults-only; best for beach vibe, not dedicated reef.
            </li>
          </ul>

          <div className="section-title">Quick pick logic</div>
          <ul>
            <li><strong>Newest 5?</strong> weighted heavily (2019+ favored).</li>
            <li><strong>Beach quality</strong> scored for width, sand, and swimmability.</li>
            <li><strong>Live reef</strong> scored for practical snorkel access from shore or jetty.</li>
          </ul>
        </aside>
      </div>

      <p className="footer">
        Tip: Conditions change with winds and tides; check local dive/snorkel reports upon arrival.
      </p>
    </main>
  );
}
