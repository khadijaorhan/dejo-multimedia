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

  function openInEditor() {
    sessionStorage.setItem('dejo-selected-image', artwork.image);
    navigate('/editor');
  }

  return (
    <div className="art-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="art-modal" role="dialog" aria-modal="true" aria-label={artwork.title}>
        <button className="art-modal-close" type="button" onClick={onClose} aria-label="Close artwork details">×</button>
        <div className="art-modal-visual"><img src={artwork.image} alt={artwork.title} /></div>
        <div className="art-modal-info">
          <span className="art-eyebrow">DEJO ART COLLECTION</span>
          <h2>{artwork.title}</h2><p className="art-modal-artist">{artwork.artist}</p>
          <dl className="art-facts">
            <div><dt>Year</dt><dd>{artwork.year}</dd></div>
            <div><dt>Medium</dt><dd>{artwork.medium}</dd></div>
            <div><dt>Movement</dt><dd>{artwork.movement}</dd></div>
            <div><dt>Current location</dt><dd>{artwork.location}</dd></div>
          </dl>
          <h3>Description</h3><p>{artwork.description}</p>
          <h3>The Story Behind It</h3><p>{artwork.story}</p>
          <h3>Historical Notes</h3>
          {artwork.notes.map((note, i) => <p key={i} className="art-note"><strong>{note.label}:</strong> {note.text}</p>)}
          <h3>References</h3>
          {artwork.sources.length ? <div className="art-sources">{artwork.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a>)}</div> : <p>Sources pending verification.</p>}
          <button className="art-primary" type="button" onClick={openInEditor}>Open in Editor →</button>
        </div>
      </section>
    </div>
  );
}
