import type { FragranceNote } from '../../types';

interface NotesBreakdownProps {
  notes: FragranceNote[];
  notesDescription: string;
  productName: string;
  /** Shown while the video buffers — it is a large remote file. */
  posterImage: string;
}

/* Static, editorial note cards: stage title and caption split by a rule,
   ingredient cutout centred, note list beneath. No motion. */
export function NotesBreakdown({ notes, notesDescription, productName, posterImage }: NotesBreakdownProps) {
  return (
    <section className="scent-section">
      {/* Cinematic full-bleed break between the buy area and the notes */}
      <div className="scent-video-band">
        <video autoPlay muted loop playsInline poster={posterImage} aria-label={`${productName} in wear`}>
          <source src="https://framerusercontent.com/assets/iQQRxOYG80S159pyzSMm8zDSMeE.mp4" type="video/mp4" />
        </video>
      </div>

      {notes.length > 0 && (
        <div className="scent-body">
          <p className="scent-character-label">SCENT CHARACTER</p>
          <p className="scent-intro">{notesDescription}</p>

          <ol className="scent-grid">
            {notes.map((note) => (
              <li key={note.title} className="scent-note">
                <header className="scent-note-head">
                  <h3 className="scent-note-title">{note.title}</h3>
                  <p className="scent-note-caption">{note.caption}</p>
                </header>

                <figure className="scent-note-figure">
                  <img src={note.image} alt="" loading="lazy" draggable={false} />
                </figure>

                <div className="scent-note-body">
                  <p className="scent-note-label">Notes</p>
                  <p className="scent-note-detail">{note.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
