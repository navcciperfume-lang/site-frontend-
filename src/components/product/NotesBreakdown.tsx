import { useRef, useState, useEffect, useCallback } from 'react';
import type { FragranceNote } from '../../types';
import { SmartVideo } from '../ui/SmartVideo';

interface NotesBreakdownProps {
  notes: FragranceNote[];
  notesDescription: string;
  productName: string;
  posterImage: string;
  navHeight: number;
  videoSrc: string;
  videoPoster?: string;
}

export function NotesBreakdown({ notes, notesDescription, productName, posterImage, videoSrc, videoPoster }: NotesBreakdownProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 809.98px)');
    const check = () => setIsMobile(mq.matches);
    check();
    mq.addEventListener('change', check);
    return () => mq.removeEventListener('change', check);
  }, []);

  const updateActiveIdx = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>('.scent-note-card'));
    if (!cards.length) return;
    const elRect = el.getBoundingClientRect();
    const scrollCenter = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    for (let i = 0; i < cards.length; i++) {
      const cardRect = cards[i].getBoundingClientRect();
      const cardCenter = el.scrollLeft + cardRect.left - elRect.left + cardRect.width / 2;
      const dist = Math.abs(scrollCenter - cardCenter);
      if (dist < minDist) { minDist = dist; closest = i; }
    }
    setActiveIdx(closest);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !isMobile) return;
    el.addEventListener('scroll', updateActiveIdx, { passive: true });
    updateActiveIdx();
    return () => el.removeEventListener('scroll', updateActiveIdx);
  }, [isMobile, updateActiveIdx]);

  const goTo = useCallback((idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>('.scent-note-card'));
    if (!cards.length) return;
    const clamped = ((idx % notes.length) + notes.length) % notes.length;
    const card = cards[clamped];
    if (card) {
      const elRect = el.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      el.scrollTo({ left: el.scrollLeft + cardRect.left - elRect.left - 16, behavior: 'smooth' });
    }
  }, [notes.length]);

  const handlePrev = useCallback(() => goTo(activeIdx - 1), [activeIdx, goTo]);
  const handleNext = useCallback(() => goTo(activeIdx + 1), [activeIdx, goTo]);

  const noteContent = (note: FragranceNote) => (
    <>
      <header className="scent-note-head">
        <h3 className="scent-note-title">{note.title}</h3>
        <p className="scent-note-caption">{note.caption}</p>
      </header>
       <figure className="scent-note-figure">
         <img src={note.image} alt="" loading="lazy" decoding="async" draggable={false} />
      </figure>
      <div className="scent-note-body">
        <p className="scent-note-label">Notes</p>
        <p className="scent-note-detail">{note.detail}</p>
      </div>
    </>
  );

  return (
    <section className="scent-section">
      <div className="scent-video-band">
        <SmartVideo
          src={videoSrc}
          poster={videoPoster || posterImage}
          preload="none"
          rootMargin="200px"
          aria-label={`${productName} in wear`}
        />
      </div>

      {notes.length > 0 && (
        <div className="scent-body scent-body--mobile-scroll">
          <div className="scent-title-anchor">
            <p className="scent-character-label">SCENT CHARACTER</p>
            <p className="scent-intro">{notesDescription}</p>
          </div>

          {/* Desktop: vertical sticky cards */}
          {!isMobile && (
            <div className="scent-cards-layer">
              <ol className="scent-grid">
                {notes.map((note) => (
                  <li key={note.title} className="scent-note scent-note--sticky-card">
                    {noteContent(note)}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Mobile: horizontal carousel */}
          {isMobile && (
            <>
              <div ref={scrollRef} className="scent-cards-layer">
                <div className="scent-scroll-track">
                  {notes.map((note) => (
                    <article key={note.title} className="scent-note-card">
                      {noteContent(note)}
                    </article>
                  ))}
                </div>
              </div>
              <div className="scent-carousel-controllers">
                <button type="button" onClick={handlePrev} className="scent-carousel-arrow" aria-label="Previous note">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fafafa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <span className="scent-carousel-count">
                  {String(activeIdx + 1).padStart(2, '0')} / {String(notes.length).padStart(2, '0')}
                </span>
                <button type="button" onClick={handleNext} className="scent-carousel-arrow" aria-label="Next note">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fafafa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}
