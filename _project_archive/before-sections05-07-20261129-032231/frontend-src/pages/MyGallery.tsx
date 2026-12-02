import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { deleteGalleryItem, galleryImageUrl, listGallery, setGalleryPublished, type GalleryItem } from '../services/myGalleryApi';
import '../styles/my-gallery.css';

type DisplayItem = GalleryItem & { originalUrl: string; processedUrl: string };

function MyGallery() {
  const { user, token, loading } = useAuth();
  const [items, setItems] = useState<DisplayItem[]>([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<number | null>(null);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [publishing, setPublishing] = useState<number | null>(null);

  useEffect(() => {
    if (!token || !user) { setBusy(false); return; }
    let cancelled = false;
    const urls: string[] = [];
    async function load() {
      setBusy(true);
      setError('');
      try {
        const rows = await listGallery(token!);
        const loaded: DisplayItem[] = [];
        for (const row of rows) {
          if (cancelled) break;
          const [originalUrl, processedUrl] = await Promise.all([
            galleryImageUrl(token!, row.id, 'original'),
            galleryImageUrl(token!, row.id, 'processed'),
          ]);
          urls.push(originalUrl, processedUrl);
          loaded.push({ ...row, originalUrl, processedUrl });
        }
        if (!cancelled) setItems(loaded);
      } catch (caught) {
        if (!cancelled) setError(caught instanceof Error ? caught.message : 'Could not load gallery.');
      } finally {
        if (!cancelled) setBusy(false);
      }
    }
    void load();
    return () => { cancelled = true; urls.forEach((url) => URL.revokeObjectURL(url)); };
  }, [token, user?.id]);

  if (loading) return <main className="my-gallery-page"><p>Loading...</p></main>;
  if (!user || !token) return <Navigate to="/login" replace />;

  const active = items.find((item) => item.id === selected);
  const pipelineLink = (id: number, version: 'original' | 'processed' = 'processed') =>
    `/pipeline?galleryId=${id}&version=${version}`;

  async function handleDelete(id: number) {
    if (!window.confirm('Delete this image pair from My Gallery?')) return;
    setDeleting(id);
    setError('');
    try {
      await deleteGalleryItem(token! , id);
      setItems((current) => current.filter((item) => item.id !== id));
      if (selected === id) setSelected(null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not delete image.');
    } finally { setDeleting(null); }
  }

  async function handlePublish(item: DisplayItem) {
    setPublishing(item.id);
    setError('');
    try {
      await setGalleryPublished(token!, item.id, !item.published);
      setItems((current) => current.map((row) => row.id === item.id ? { ...row, published: !item.published } : row));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not update publication.');
    } finally { setPublishing(null); }
  }

  return (
    <main className="my-gallery-page">
      <div className="my-gallery-container">
        <header className="my-gallery-header">
          <div><span className="my-gallery-kicker">PERSONAL COLLECTION</span><h1>My Gallery</h1>
            <p>Your saved originals and processed images, together in one place.</p></div>
          <Link className="my-gallery-primary" to="/editor">Open Editor</Link>
        </header>
        {error && <p className="my-gallery-error" role="alert">{error}</p>}
        {busy ? <p className="my-gallery-empty">Loading your collection...</p> : items.length === 0 ? (
          <div className="my-gallery-empty"><h2>Your collection starts here.</h2>
            <p>Process an image in the Editor and select Save to My Gallery.</p>
            <Link className="my-gallery-primary" to="/editor">Start creating</Link></div>
        ) : <div className="my-gallery-grid">{items.map((item) => (
          <article className="my-gallery-card" key={item.id}>
            <button type="button" className="my-gallery-cover" onClick={() => setSelected(item.id)} aria-label={`Compare ${item.title}`}>
              <img src={item.processedUrl} alt={`Processed ${item.title}`} /></button>
            <div className="my-gallery-card-body"><h2>{item.title}</h2><p>{item.operation}</p>
              <span className="my-gallery-publish-status">{item.published ? '● Published' : '○ Private'}</span>
              <small>{new Date(item.created_at.replace(' ', 'T') + 'Z').toLocaleDateString()}</small>
              <div className="my-gallery-card-actions">
                <button type="button" disabled={publishing === item.id} onClick={() => void handlePublish(item)}>{publishing === item.id ? 'Saving...' : item.published ? 'Unpublish' : 'Publish'}</button>
                <button type="button" onClick={() => setSelected(item.id)}>Before / After</button>
                <Link to={pipelineLink(item.id)} className="my-gallery-pipeline-link">Open in Pipeline Studio →</Link>
                <button type="button" className="my-gallery-danger" disabled={deleting === item.id} onClick={() => void handleDelete(item.id)}>
                  {deleting === item.id ? 'Deleting...' : 'Delete'}</button>
              </div>
            </div>
          </article>
        ))}</div>}
      </div>
      {active && <div className="my-gallery-overlay" role="presentation" onMouseDown={(event) => {
        if (event.target === event.currentTarget) setSelected(null);
      }}><section className="my-gallery-modal" role="dialog" aria-modal="true" aria-label={`${active.title} comparison`}>
        <div className="my-gallery-modal-header"><div><span className="my-gallery-kicker">BEFORE / AFTER</span><h2>{active.title}</h2><p>{active.operation}</p></div>
          <button type="button" className="my-gallery-close" onClick={() => setSelected(null)} aria-label="Close comparison">×</button></div>
        <div className="my-gallery-comparison"><figure><figcaption>Before · Original</figcaption><img src={active.originalUrl} alt="Original" /></figure>
          <figure><figcaption>After · Processed</figcaption><img src={active.processedUrl} alt="Processed" /></figure></div>
        <div className="my-gallery-pipeline-actions">
          <Link to={pipelineLink(active.id, 'processed')}>Open Processed in Pipeline Studio →</Link>
          <Link to={pipelineLink(active.id, 'original')}>Open Original in Pipeline Studio →</Link>
        </div>
      </section></div>}
    </main>
  );
}
export default MyGallery;
