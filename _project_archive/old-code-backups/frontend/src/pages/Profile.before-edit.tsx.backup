import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getPosts, getPostImage, getProfileStats, type Post, type ProfileStats } from '../services/communityApi';
import '../styles/community.css';

type PhotoPost = Post & { photo: string };
export default function Profile() {
  const { user, token, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<ProfileStats | null>(null);
  const [posts, setPosts] = useState<PhotoPost[]>([]);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!token || !user) return;
    let cancelled = false;
    const urls: string[] = [];
    async function load() {
      try {
        const [s, all] = await Promise.all([getProfileStats(token!), getPosts(token!)]);
        const own = all.filter(p => p.user_id === user!.id);
        const display: PhotoPost[] = [];
        for (const p of own) {
          if (cancelled) break;
          const photo = await getPostImage(token!, p.id, 'processed');
          urls.push(photo);
          display.push({ ...p, photo });
        }
        if (!cancelled) { setStats(s); setPosts(display); }
      } catch (e) { if (!cancelled) setError(e instanceof Error ? e.message : 'Could not load profile.'); }
    }
    void load();
    return () => { cancelled = true; urls.forEach(URL.revokeObjectURL); };
  }, [token, user?.id]);
  if (loading) return <main className="community-page">Loading...</main>;
  if (!user || !token) return <Navigate to="/login" replace />;
  const username = user.full_name.trim().toLowerCase().replace(/\s+/g, '_');
  return <main className="community-page"><div className="community-shell profile-shell">
    <section className="profile-top"><div className="profile-avatar">{user.full_name.charAt(0).toUpperCase()}</div><div className="profile-information"><div className="profile-name-row"><h1>@{username}</h1><Link to="/my-gallery" className="profile-action">My Gallery</Link><button className="profile-action" onClick={() => { logout(); navigate('/login'); }}>Log out</button></div>
    <div className="profile-stats"><div><strong>{stats?.posts ?? '—'}</strong><span>Posts</span></div><div><strong>{stats?.edits ?? '—'}</strong><span>Saved edits</span></div><div><strong>{stats?.likes ?? '—'}</strong><span>Likes received</span></div></div>
    <strong className="profile-fullname">{user.full_name}</strong><p className="profile-email">{user.email}</p></div></section>
    {error && <p className="community-error" role="alert">{error}</p>}
    <div className="profile-section-title">MY POSTS</div>
    {posts.length === 0 ? <div className="community-empty">You have no published posts. <Link to="/my-gallery">Publish from My Gallery</Link>.</div> : <div className="profile-post-grid">{posts.map(post => <Link to="/community" title={`${post.title} · ${post.likes_count} likes`} key={post.id}><img src={post.photo} alt={post.title} /><span>♥ {post.likes_count}</span></Link>)}</div>}
    {stats && stats.operations.length > 0 && <section className="profile-activity"><h2>Editing Activity</h2><p>Saved image edits by tool</p><div>{stats.operations.map(op => <span key={op.operation}>{op.operation}: <strong>{op.count}</strong></span>)}</div></section>}
  </div></main>;
}
