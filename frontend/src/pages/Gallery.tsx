import { useMemo, useState } from 'react';
import ArtworkModal from '../components/ArtworkModal';
import { artworks, type Artwork } from '../data/artworks';
import '../styles/gallery.css';

export default function Gallery() {
  const [query, setQuery] = useState('');
  const [artist, setArtist] = useState('All artists');
  const [selected, setSelected] = useState<Artwork | null>(null);
  const artists = useMemo(() => ['All artists', ...Array.from(new Set(artworks.map(a => a.artist).filter(Boolean))).sort()], []);
  const filtered = useMemo(() => artworks.filter(a => {
    const text = `${a.title} ${a.artist} ${a.movement}`.toLocaleLowerCase();
    return text.includes(query.trim().toLocaleLowerCase()) && (artist === 'All artists' || a.artist === artist);
  }), [query, artist]);

  return (
    <main className="art-gallery">
      <div className="art-gallery-inner">
        <header className="art-gallery-heading">
          <span className="art-eyebrow">EXPLORE THE COLLECTION</span>
          <h1>Art Collection<span>.</span></h1>
          <p>Explore remarkable works of art, and bring them into your creative workspace.</p>
        </header>
        <div className="art-controls">
          {artworks.some(a => a.title || a.artist || a.movement) && <label className="art-search"><span className="sr-only">Search artworks</span><input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search artworks, artists, movements..." /></label>}
          {artists.length > 1 && <label className="art-filter"><span className="sr-only">Filter by artist</span><select value={artist} onChange={e => setArtist(e.target.value)}>{artists.map(name => <option key={name} value={name}>{name}</option>)}</select></label>}
          <span className="art-count">{filtered.length} artworks</span>
        </div>
        {filtered.length ? <div className="art-grid">{filtered.map(artwork => (
          <button className="art-card" type="button" key={artwork.id} onClick={() => setSelected(artwork)}>
            <span className="art-card-image"><img src={artwork.image} alt={artwork.title || `Artwork ${artwork.id}`} loading="lazy" onError={(event) => { event.currentTarget.style.opacity = "0.25"; }} /></span>
            <span className="art-card-body">{artwork.title && <strong>{artwork.title}</strong>}{artwork.artist && <span>{artwork.artist}</span>}<small>Explore artwork →</small></span>
          </button>
        ))}</div> : <p className="art-no-results">No artworks match your search.</p>}
      </div>
      {selected && <ArtworkModal artwork={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}
