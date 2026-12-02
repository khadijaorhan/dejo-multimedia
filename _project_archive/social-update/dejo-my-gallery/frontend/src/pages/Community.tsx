import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getPostImage, getPosts, toggleLike, type Post } from '../services/communityApi';
import '../styles/community.css';

type DisplayPost = Post & { before: string; after: string };
export default function Community() {
  const { user, token, loading } = useAuth();
  const [posts, setPosts] = useState<DisplayPost[]>([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<DisplayPost | null>(null);
  const [pending, setPending] = useState<number | null>(null);
  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    const urls: string[] = [];
    async function load() {
      setBusy(true);
      try {
        const rows = await getPosts(token!);
        const display: DisplayPost[] = [];
        for (const row of rows) {
          if (cancelled) break;
          const [before, after] = await Promise.all([getPostImage(token!, row.id, 'original'), getPostImage(token!, row.id, 'processed')]);
          urls.push(before, after);
          display.push({ ...row, before, after });
        }
        if (!cancelled) setPosts(display);
      } catch (e) { if (!cancelled) setError(e instanceof Error ? e.message : 'Unable to load posts.'); }
      finally { if (!cancelled) setBusy(false); }
    }
    void load();
    return () => { cancelled = true; urls.forEach(URL.revokeObjectURL); };
  }, [token]);
  if (loading) return <main className="community-page">Loading...</main>;
  if (!user || !token) return <Navigate to="/login" replace />;
  async function like(post: DisplayPost) {
    setPending(post.id);
    try {
      const result = await toggleLike(token!, post);
      setPosts(current => current.map(p => p.id === post.id ? { ...p, ...result } : p));
    } catch (e) { setError(e instanceof Error ? e.message : 'Could not update like.'); }
    finally { setPending(null); }
  }
  return <main className="community-page"><div className="community-shell">
    <header className="community-heading"><span>DEJO COMMUNITY</span><h1>Discover creations</h1><p>Images shared by the Dejo community.</p></header>
    {error && <p role="alert" className="community-error">{error}</p>}
    {busy ? <p>Loading posts...</p> : posts.length === 0 ? <div className="community-empty">No published posts yet. <Link to="/my-gallery">Publish your first image</Link>.</div> :
      <div className="community-feed">{posts.map(post => <article className="community-post" key={post.id}>
        <div className="community-author"><span className="community-avatar">{post.author.charAt(0).toUpperCase()}</span><div><strong>{post.author}</strong><small>{post.operation} · {new Date(post.created_at.replace(' ', 'T') + 'Z').toLocaleDateString()}</small></div></div>
        <img className="community-photo" src={post.after} alt={post.title} />
        <div className="community-post-actions"><button type="button" disabled={pending === post.id} onClick={() => void like(post)} aria-label={post.liked ? 'Unlike' : 'Like'} className={post.liked ? 'is-liked' : ''}>{post.liked ? '♥' : '♡'} {post.likes_count} likes</button><button type="button" onClick={() => setSelected(post)}>Before / After</button></div>
        <div className="community-caption"><strong>{post.author}</strong> {post.title}</div>
      </article>)}</div>}
    {selected && <div className="community-overlay" onMouseDown={e => { if (e.target === e.currentTarget) setSelected(null); }}><section className="community-dialog" role="dialog" aria-modal="true" aria-label="Before and after"><header><h2>{selected.title}</h2><button onClick={() => setSelected(null)} aria-label="Close">×</button></header><div className="community-compare"><figure><figcaption>Before</figcaption><img src={selected.before} alt="Original" /></figure><figure><figcaption>After</figcaption><img src={selected.after} alt="Processed" /></figure></div></section></div>}
  </div></main>;
}
