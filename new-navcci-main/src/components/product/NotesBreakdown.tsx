interface Note {
  title: string;
  description: string;
}

interface NotesBreakdownProps {
  notes: Note[];
  productImage: string;
}

export function NotesBreakdown({ notes, productImage }: NotesBreakdownProps) {
  return (
    <div
      style={{
        height: 'min-content',
        flexFlow: 'column',
        flex: '1 0 0',
        gap: 16,
        width: '100%',
        padding: 0,
        display: 'flex',
        position: 'relative',
      }}
    >
      {/* Notes Description */}
      <div
        style={{
          height: 'min-content',
          flexFlow: 'column',
          gap: 16,
          width: '100%',
          padding: '8px 16px',
          display: 'flex',
          position: 'relative',
        }}
      >
        <div
          style={{
            height: 'min-content',
            flexFlow: 'row',
            gap: 6,
            width: '100%',
            display: 'flex',
            position: 'relative',
          }}
        >
          <p
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 14,
              letterSpacing: '0.07em',
              color: '#655e53',
              margin: 0,
              width: '100%',
              lineHeight: '1.6em',
            }}
          >
            {`Cozy Fox is built around contrast — the freshness of its opening meeting the warmth and earthiness of its dry down.`}
          </p>
        </div>
      </div>

      {/* Notes Image */}
      <div
        style={{
          height: 'min-content',
          display: 'flex',
          position: 'relative',
          padding: '0 16px',
        }}
      >
        <div
          style={{
            height: 378,
            borderRadius: 32,
            overflow: 'clip',
            width: '100%',
            position: 'relative',
          }}
        >
          <img
            src={productImage}
            alt="Product notes"
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              objectPosition: 'center',
              objectFit: 'cover',
            }}
            loading="lazy"
          />
        </div>
      </div>

      {/* Fragrance Notes Breakdown */}
      <div
        style={{
          flexFlow: 'row',
          gap: 0,
          width: '100%',
          display: 'flex',
          position: 'relative',
          padding: '0 16px',
        }}
      >
        {notes.map((note) => (
          <div
            key={note.title}
            style={{
              flexFlow: 'column',
              flex: '1 0 0',
              gap: 4,
              alignItems: 'center',
              display: 'flex',
              position: 'relative',
            }}
          >
            <p
              style={{
                fontFamily: '"Instrument Serif", serif',
                letterSpacing: '0.07em',
                textAlign: 'center',
                color: '#171713',
                margin: 0,
              }}
            >
              {note.title}
            </p>
            <p
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 14,
                letterSpacing: '0.07em',
                textAlign: 'center',
                color: '#655e53',
                margin: 0,
                lineHeight: '1.5em',
              }}
            >
              {note.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
