import { directus } from '@/lib/directus';
import { FALLBACK_CULTURE } from '@/lib/archive-data';

export const revalidate = 60;

export default async function CulturePage() {
  let items = await directus.cultureArts().catch(() => []);
  if (items.length === 0) items = FALLBACK_CULTURE;

  return (
    <>
      <div className="page-header" style={{ backgroundImage: "url('/hero3.jpg')" }}>
        <h1>Culture &amp; Arts</h1>
      </div>

      <section className="page-intro">
        <div className="page-intro-inner">
          <p>
            Welcome to <strong>The Kashmir Archive — Culture &amp; Arts Collection</strong> — a
            curated visual and editorial archive of Kashmir&apos;s living heritage: its crafts,
            music, architecture, cuisine, and the everyday cultural practices that sustain
            identity through generations of change.
          </p>
        </div>
      </section>

      <div className="culture-page">
        <div className="culture-intro">
          <p>
            From the Sufi traditions that shaped the Valley&apos;s spiritual life to the
            intricate handicrafts that define its artistry, this collection documents the cultural
            fabric of Kashmir — past and present. Each entry combines visual documentation with
            editorial context.
          </p>
        </div>

        <div className="culture-grid">
          {items.map((item) => (
            <div key={item.id} className="culture-card">
              {item.cover_url && (
                 
                <img
                  src={item.cover_url}
                  alt={item.title}
                  className="culture-card-img"
                />
              )}
              <div className="culture-card-body">
                <span className="culture-card-tag">
                  {item.year ? `Culture · ${item.year}` : 'Culture'}
                </span>
                <h3 className="culture-card-title">{item.title}</h3>
                <p className="culture-card-excerpt">{item.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="disclaimer">
        <span className="disclaimer-label">Note</span>
        <p>
          Cultural materials are documented and shared for educational and preservation purposes.
          If you have archival material — photographs, recordings, or documents — related to
          Kashmiri culture, please consider submitting it to the archive.
        </p>
      </div>
    </>
  );
}
