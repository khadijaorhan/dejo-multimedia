import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Artwork } from '../data/artworks';

type Props = { artwork: Artwork; onClose: () => void };

export default function ArtworkModal({ artwork, onClose }: Props) {
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.style.overflow = previous; };
  }, [onClose]);

  function openInWorkspace(path: string) {
    sessionStorage.setItem('dejo-selected-image', artwork.image);
    navigate(path);
  }

  return (
    <div className="art-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="art-modal" role="dialog" aria-modal="true" aria-label={artwork.title || `Artwork ${artwork.id}`}>
        <button className="art-modal-close" type="button" onClick={onClose} aria-label="Close artwork details">×</button>
        <div className="art-modal-visual"><img src={artwork.image} alt={artwork.title || `Artwork ${artwork.id}`} /></div>
        <div className="art-modal-info">
          <span className="art-eyebrow">DEJO ART COLLECTION</span>
          {artwork.title && <h2>{artwork.title}</h2>}{artwork.artist && <p className="art-modal-artist">{artwork.artist}</p>}
          {(artwork.year || artwork.medium || artwork.movement || artwork.location) && <dl className="art-facts">
            {artwork.year && <div><dt>Year</dt><dd>{artwork.year}</dd></div>}
            {artwork.medium && <div><dt>Medium</dt><dd>{artwork.medium}</dd></div>}
            {artwork.movement && <div><dt>Movement</dt><dd>{artwork.movement}</dd></div>}
            {artwork.location && <div><dt>Current location</dt><dd>{artwork.location}</dd></div>}
          </dl>}
          {artwork.description && <><h3>Description</h3><p>{artwork.description}</p></>}
          {artwork.story && <><h3>The Story Behind It</h3><p>{artwork.story}</p></>}
          {artwork.notes.length > 0 && <h3>Historical Notes</h3>}
          {artwork.notes.map((note, i) => <p key={i} className="art-note"><strong>{note.label}:</strong> {note.text}</p>)}
          {artwork.sources.length > 0 && <h3>References</h3>}
          {artwork.sources.length > 0 && <div className="art-sources">{artwork.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a>)}</div>}
          <button className="art-primary" type="button" onClick={() => openInWorkspace('/editor')}>Open in Image Editor →</button>
          <button className="art-primary" type="button" onClick={() => openInWorkspace('/pipeline')}>Open in Pipeline Studio →</button>
        </div>
      </section>
    </div>
  );
}
