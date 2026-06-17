'use client';

import { useEffect, useRef, useState } from 'react';

type Slide = { img: string; title: string; subtitle: string };

const FALLBACK_SLIDES: Slide[] = [
  {
    img: '/hero1.jpg',
    title: 'Preserving the<br/>documented history<br/>of Kashmir',
    subtitle:
      'A permanent digital archive of books, newspapers, academic papers, magazines, and cultural records — freely accessible to all.',
  },
  {
    img: '/hero2.jpg',
    title: 'A history that<br/>refuses to<br/>be forgotten',
    subtitle:
      'Decades of journalism, scholarship, and testimony — digitised, archived, and protected from erasure.',
  },
  {
    img: '/hero3.jpg',
    title: 'Every document<br/>is an act of<br/>witness',
    subtitle:
      'Over 967 books, 300+ academic papers, newspapers, and cultural records. All freely available.',
  },
  {
    img: '/hero4.jpg',
    title: 'The record of<br/>a people<br/>and their land',
    subtitle:
      "From the 1947 Partition to the present — Kashmir's story, in its own words and images.",
  },
  {
    img: '/hero5.jpg',
    title: 'Beyond the reach<br/>of censorship<br/>and erasure',
    subtitle:
      'Hosted outside Indian jurisdiction. Free, open, and permanent. This archive belongs to everyone.',
  },
];

export default function HeroSlideshow({ slides = FALLBACK_SLIDES }: { slides?: Slide[] }) {
  const [index, setIndex] = useState(0);
  const activeLayer = useRef<1 | 2>(1);
  const layer1 = useRef<HTMLDivElement | null>(null);
  const layer2 = useRef<HTMLDivElement | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (layer1.current) {
      layer1.current.style.backgroundImage = `url('${slides[0].img}')`;
    }
  }, [slides]);

  useEffect(() => {
    if (index === 0 && activeLayer.current === 1) return; // skip initial mount
    const incoming = activeLayer.current === 1 ? layer2.current : layer1.current;
    const outgoing = activeLayer.current === 1 ? layer1.current : layer2.current;
    if (!incoming || !outgoing) return;

    incoming.style.backgroundImage = `url('${slides[index].img}')`;
    void incoming.getBoundingClientRect();
    incoming.classList.remove('fade-out');
    incoming.classList.add('fade-in');
    outgoing.classList.remove('fade-in');
    outgoing.classList.add('fade-out');

    activeLayer.current = activeLayer.current === 1 ? 2 : 1;
  }, [index, slides]);

  useEffect(() => {
    timer.current = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [slides.length]);

  const go = (i: number) => {
    setIndex(((i % slides.length) + slides.length) % slides.length);
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
  };

  const current = slides[index];

  return (
    <section className="hero" id="heroSection">
      <div ref={layer1} className="hero-img-layer fade-in" id="heroLayer1" />
      <div ref={layer2} className="hero-img-layer fade-out" id="heroLayer2" />

      <div className="hero-counter">
        {index + 1} / {slides.length}
      </div>

      <div className="hero-inner">
        <h1 className="hero-title" dangerouslySetInnerHTML={{ __html: current.title }} />
        <p className="hero-subtitle">{current.subtitle}</p>

        <div className="hero-controls">
          <div className="hero-dots">
            {slides.map((_, i) => (
              <div
                key={i}
                className={'hero-dot' + (i === index ? ' active' : '')}
                onClick={() => go(i)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && go(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="hero-bottom-fade" />
    </section>
  );
}
