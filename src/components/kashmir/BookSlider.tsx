'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export type SliderBook = {
  title: string;
  author: string;
  coverSrc: string;
  pdfHref: string;
  placeholder?: string;
};

const FALLBACK_BOOKS: SliderBook[] = [
  { title: 'Architect of Kashmir in the Aftermath of Partition', author: 'Shah Alam', coverSrc: '/book1.jpg', pdfHref: '#', placeholder: 'Architect of Kashmir in the Aftermath of Partition' },
  { title: 'Kashmiri Conflict: India, Pakistan and the Unending War', author: 'Victoria Schofield', coverSrc: '/book2.jpg', pdfHref: '#', placeholder: 'Kashmiri Conflict: India, Pakistan & the Unending War' },
  { title: 'Kashmir: The Untrodden History', author: 'Christopher Snedden', coverSrc: '/book3.jpg', pdfHref: '#', placeholder: 'Kashmir: The Untrodden History' },
  { title: 'Resist the Disappeared: Military Occupation in Jammu & Kashmir', author: 'Activism and Discontent', coverSrc: '/book4.jpg', pdfHref: '#', placeholder: 'Resist the Disappeared: Military Occupation in J&K' },
  { title: 'Poor Growth: A Book of Critical Studies', author: 'Ed. Various', coverSrc: '/book5.jpg', pdfHref: '#', placeholder: 'Poor Growth: A Book of Critical Studies' },
  { title: 'Colonizing Kashmir: Street Building and Indian Occupation', author: 'Hafsa Kanjwal', coverSrc: '/book6.jpg', pdfHref: '#', placeholder: 'Colonizing Kashmir: Street Building and Indian Occupation' },
  { title: 'Belgrave Handbook of New Directions in International Studies', author: 'Ed. Haley et al.', coverSrc: '/book7.jpg', pdfHref: '#', placeholder: 'Belgrave Handbook: New Directions in International Studies' },
  { title: 'Kashmir: Exposing the Myth Behind the Narrative', author: 'Khalif Ahmed', coverSrc: '/book8.jpg', pdfHref: '#', placeholder: 'Kashmir: Exposing the Myth Behind the Narrative' },
];

export default function BookSlider({ books = FALLBACK_BOOKS }: { books?: SliderBook[] }) {
  const [page, setPage] = useState(0);
  const [perView, setPerView] = useState(4);
  const trackRef = useRef<HTMLDivElement | null>(null);

  // Responsive: adjust cards per view based on screen width
  useEffect(() => {
    const updatePerView = () => {
      const w = window.innerWidth;
      const newPerView = w <= 480 ? 1 : w <= 768 ? 2 : w <= 1024 ? 3 : 4;
      setPerView((prev) => {
        if (prev !== newPerView) {
          // Reset track position when view count changes
          setPage(0);
          if (trackRef.current) {
            trackRef.current.style.transform = 'translateX(0px)';
          }
        }
        return newPerView;
      });
    };
    updatePerView();
    window.addEventListener('resize', updatePerView);
    return () => window.removeEventListener('resize', updatePerView);
  }, []);

  const pages = Math.max(1, Math.ceil(books.length / perView));

  const goPage = (i: number) => {
    const clamped = Math.max(0, Math.min(i, pages - 1));
    setPage(clamped);
    const track = trackRef.current;
    if (!track || !track.children[0]) return;
    const cardW = (track.children[0] as HTMLElement).offsetWidth + 20;
    track.style.transform = `translateX(-${clamped * perView * cardW}px)`;
  };

  return (
    <section className="books-section">
      <h2 className="section-heading">BOOKS ON KASHMIR</h2>

      <div className="slider-wrapper" style={{ padding: '0 28px', marginTop: 32 }}>
        <button className="slider-btn prev" onClick={() => goPage(page - 1)} aria-label="Previous">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M13 16L7 10L13 4" />
          </svg>
        </button>

        <div className="slider-track-outer">
          <div className="slider-track" ref={trackRef}>
            {books.map((b, i) => (
              <a
                key={i}
                href={b.pdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className="book-card-slide"
                style={{ textDecoration: 'none' }}
              >
                <div className="book-cover">
                  <BookCover src={b.coverSrc} alt={b.title} placeholder={b.placeholder ?? b.title} />
                </div>
                <div className="book-card-body">
                  <div className="book-card-title">{b.title}</div>
                  <div className="book-card-author">{b.author}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <button className="slider-btn next" onClick={() => goPage(page + 1)} aria-label="Next">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M7 4L13 10L7 16" />
          </svg>
        </button>
      </div>

      <div className="slider-dots">
        {Array.from({ length: pages }).map((_, i) => (
          <div
            key={i}
            className={'dot' + (i === page ? ' active' : '')}
            onClick={() => goPage(i)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && goPage(i)}
            aria-label={`Go to page ${i + 1}`}
          />
        ))}
      </div>

      <div className="centered-action" style={{ marginTop: 32 }}>
        <Link className="view-all-box" href="/books">
          View All Books &rarr;
        </Link>
      </div>
    </section>
  );
}

function BookCover({ src, alt, placeholder }: { src: string; alt: string; placeholder: string }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div className="cover-placeholder">
        <span>{placeholder}</span>
      </div>
    );
  }
  return (
     
    <img src={src} alt={alt} onError={() => setFailed(true)} />
  );
}
