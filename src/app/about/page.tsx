export default function AboutPage() {
  return (
    <>
      <div className="page-header" style={{ backgroundImage: "url('/hero4.jpg')" }}>
        <h1>About Us</h1>
      </div>

      <div className="about-page">
        <div className="about-eyebrow">The Kashmir Archive</div>
        <h1 className="about-title">Preserving History Beyond Borders</h1>
        <p className="about-lead">
          The Kashmir Archive was established by a journalist and researcher committed to
          ensuring that Kashmir&apos;s documented history remains freely accessible — beyond the
          reach of censorship, political pressure, or institutional erasure.
        </p>

        <div className="about-stats">
          <div className="about-stat">
            <div className="about-stat-num">967+</div>
            <div className="about-stat-label">Books Archived</div>
          </div>
          <div className="about-stat">
            <div className="about-stat-num">300+</div>
            <div className="about-stat-label">Academic Papers</div>
          </div>
          <div className="about-stat">
            <div className="about-stat-num">50K+</div>
            <div className="about-stat-label">Newspaper Editions</div>
          </div>
          <div className="about-stat">
            <div className="about-stat-num">100%</div>
            <div className="about-stat-label">Free &amp; Open</div>
          </div>
        </div>

        <div className="about-body">
          <h3>Our Mission</h3>
          <p>
            The Kashmir Archive is a digital repository dedicated to the documentation and
            preservation of historical, cultural, and political materials related to Kashmir.
            We bring together primary and secondary sources — texts, images, books, documentaries,
            films, academic papers, and records — to support research, critical inquiry, and
            informed public engagement.
          </p>
          <p>
            Guided by principles of accuracy, context, and accessibility, The Kashmir Archive
            aims to provide a long-term resource for scholars, students, journalists, and anyone
            seeking to understand Kashmir&apos;s complex histories and lived realities. All
            content is preserved for educational and historical purposes.
          </p>

          <h3>Why This Archive Exists</h3>
          <p>
            Kashmir&apos;s documented history has been subject to erasure — through censorship,
            political pressure, and the systematic disappearance of records. Archives have been
            closed, books banned, and reporters silenced. The Kashmir Archive exists to ensure
            that the record of Kashmir — in all its complexity — remains available to anyone who
            seeks it.
          </p>
          <p>
            Hosted outside vulnerable jurisdictions, the archive is designed to be permanent.
            It belongs to everyone: researchers tracing a thread through decades of scholarship,
            journalists verifying a fact, students encountering the region&apos;s history for the
            first time, or families seeking to understand their own past.
          </p>

          <h3>Our Principles</h3>
          <div className="about-principles">
            <div className="about-principle">
              <div className="about-principle-icon">📚</div>
              <h4>Accuracy</h4>
              <p>
                Every document is sourced, catalogued, and contextualised. We preserve the
                original record without alteration.
              </p>
            </div>
            <div className="about-principle">
              <div className="about-principle-icon">🔓</div>
              <h4>Accessibility</h4>
              <p>
                All materials are freely accessible to everyone. No paywalls, no subscriptions,
                no restrictions.
              </p>
            </div>
            <div className="about-principle">
              <div className="about-principle-icon">🛡️</div>
              <h4>Permanence</h4>
              <p>
                Hosted outside vulnerable jurisdictions with redundant backups, the archive is
                built to last.
              </p>
            </div>
          </div>

          <h3>How You Can Help</h3>
          <p>
            The Kashmir Archive is a living project. If you have books, newspapers, photographs,
            or documents related to Kashmir that you would like to see preserved, please consider
            submitting them. If you value this work, consider making a donation — every
            contribution goes directly to server costs, digitisation, and keeping the archive
            permanently free.
          </p>
          <p>
            Together, we can ensure that Kashmir&apos;s story — in its own words, images, and
            records — is never lost.
          </p>
        </div>
      </div>
    </>
  );
}
