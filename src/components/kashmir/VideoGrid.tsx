import Link from 'next/link';
import type { Video } from '@/lib/directus';
import { FALLBACK_VIDEOS } from '@/lib/archive-data';

export default function VideoGrid({ videos = FALLBACK_VIDEOS }: { videos?: Video[] }) {
  const display = videos.length > 0 ? videos : FALLBACK_VIDEOS;

  return (
    <section className="video-section">
      <h2 className="video-section-heading">VIDEOS</h2>

      <div className="video-grid">
        {display.slice(0, 3).map((v, i) => (
          <a
            key={v.id || i}
            href={v.external_url}
            target="_blank"
            rel="noopener noreferrer"
            className="video-card"
            style={{ textDecoration: 'none' }}
          >
            <div className="video-thumb">
              <div className="play-icon" />
              <div className="video-source">
                {v.source.split(' ')[0]} · {v.duration_min} min
              </div>
            </div>
            <div className="video-body">
              <div className="video-title">{v.title}</div>
              <div className="video-meta">
                {v.source} · {v.year}
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="video-cta">
        <Link className="btn-explore-videos" href="/videos">
          Explore all videos &rarr;
        </Link>
      </div>
    </section>
  );
}
