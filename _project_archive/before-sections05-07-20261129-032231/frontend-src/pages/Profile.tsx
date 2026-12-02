import { useEffect, useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import {
  getAvatarUrl,
  updateProfile,
  uploadProfileAvatar,
} from '../services/authApi';

import {
  getPosts,
  getPostImage,
  getProfileStats,
  type Post,
  type ProfileStats,
} from '../services/communityApi';

import '../styles/community.css';

type PhotoPost = Post & {
  photo: string;
};

export default function Profile() {
  const {
    user,
    token,
    loading,
    logout,
    updateUser,
  } = useAuth();

  const navigate = useNavigate();

  const [stats, setStats] = useState<ProfileStats | null>(null);
  const [posts, setPosts] = useState<PhotoPost[]>([]);
  const [error, setError] = useState('');
  const [editError, setEditError] = useState('');
  const [success, setSuccess] = useState('');

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  useEffect(() => {
    if (!user) return;

    setFullName(user.full_name);
    setUsername(user.username ?? '');
    setBio(user.bio ?? '');
  }, [user]);

  useEffect(() => {
    if (!token || !user) return;

    let cancelled = false;
    const urls: string[] = [];

    async function loadProfile() {
      try {
        const [profileStats, allPosts] = await Promise.all([
          getProfileStats(token!),
          getPosts(token!),
        ]);

        const ownPosts = allPosts.filter(
          (post) => post.user_id === user!.id
        );

        const displayPosts: PhotoPost[] = [];

        for (const post of ownPosts) {
          if (cancelled) break;

          const photo = await getPostImage(
            token!,
            post.id,
            'processed'
          );

          urls.push(photo);
          displayPosts.push({
            ...post,
            photo,
          });
        }

        if (!cancelled) {
          setStats(profileStats);
          setPosts(displayPosts);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Could not load profile.'
          );
        }
      }
    }

    void loadProfile();

    return () => {
      cancelled = true;
      urls.forEach(URL.revokeObjectURL);
    };
  }, [token, user?.id]);

  if (loading) {
    return (
      <main className="community-page">
        <div className="community-shell">Loading profile...</div>
      </main>
    );
  }

  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }

  const avatarUrl = getAvatarUrl(user);

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!token) return;

    setSaving(true);
    setEditError('');
    setSuccess('');

    try {
      const updated = await updateProfile(token, {
        full_name: fullName.trim(),
        username: username.trim(),
        bio: bio.trim(),
      });

      updateUser(updated);

      if (avatarFile) {
        const updatedWithAvatar = await uploadProfileAvatar(
          token,
          avatarFile
        );

        updateUser(updatedWithAvatar);
      }

      setAvatarFile(null);
      setEditing(false);
      setSuccess('Profile updated successfully.');
    } catch (err) {
      setEditError(
        err instanceof Error
          ? err.message
          : 'Could not update profile.'
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="community-page">
      <div className="community-shell profile-shell">
        <section className="profile-top">
          <div className="profile-avatar profile-avatar-large">
            {avatarUrl ? (
              <img src={avatarUrl} alt="Profile avatar" />
            ) : (
              user.full_name.charAt(0).toUpperCase()
            )}
          </div>

          <div className="profile-information">
            <div className="profile-name-row">
              <h1>@{user.username ?? 'dejo_user'}</h1>

              <button
                type="button"
                className="profile-action"
                onClick={() => {
                  setEditing(true);
                  setEditError('');
                  setSuccess('');
                }}
              >
                Edit Profile
              </button>

              <Link to="/my-gallery" className="profile-action">
                My Gallery
              </Link>

              <button
                type="button"
                className="profile-action"
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
              >
                Log out
              </button>
            </div>

            <div className="profile-stats">
              <div>
                <strong>{stats?.posts ?? '—'}</strong>
                <span>Posts</span>
              </div>

              <div>
                <strong>{stats?.edits ?? '—'}</strong>
                <span>Saved Edits</span>
              </div>

              <div>
                <strong>{stats?.likes ?? '—'}</strong>
                <span>Likes Received</span>
              </div>
            </div>

            <strong className="profile-fullname">
              {user.full_name}
            </strong>

            {user.bio && (
              <p className="profile-bio">{user.bio}</p>
            )}

            <p className="profile-email">{user.email}</p>
          </div>
        </section>

        {success && (
          <p className="profile-success" role="status">
            {success}
          </p>
        )}

        {error && (
          <p className="community-error" role="alert">
            {error}
          </p>
        )}

        <div className="profile-section-title">
          MY POSTS
        </div>

        {posts.length === 0 ? (
          <div className="community-empty">
            You have no published posts.{' '}
            <Link to="/my-gallery">
              Publish from My Gallery
            </Link>
            .
          </div>
        ) : (
          <div className="profile-post-grid">
            {posts.map((post) => (
              <Link
                to="/community"
                title={`${post.title} · ${post.likes_count} likes`}
                key={post.id}
              >
                <img src={post.photo} alt={post.title} />
                <span>♥ {post.likes_count}</span>
              </Link>
            ))}
          </div>
        )}

        {stats && stats.operations.length > 0 && (
          <section className="profile-activity">
            <h2>Editing Activity</h2>
            <p>Saved image edits by tool</p>

            <div>
              {stats.operations.map((operation) => (
                <span key={operation.operation}>
                  {operation.operation}:{' '}
                  <strong>{operation.count}</strong>
                </span>
              ))}
            </div>
          </section>
        )}
      </div>

      {editing && (
        <div
          className="community-overlay"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !saving) {
              setEditing(false);
            }
          }}
        >
          <section
            className="community-dialog profile-edit-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-profile-title"
          >
            <header>
              <h2 id="edit-profile-title">Edit Profile</h2>

              <button
                type="button"
                aria-label="Close"
                disabled={saving}
                onClick={() => setEditing(false)}
              >
                ×
              </button>
            </header>

            <form
              className="profile-edit-form"
              onSubmit={(event) => void handleSave(event)}
            >
              <label>
                Full Name
                <input
                  value={fullName}
                  onChange={(event) =>
                    setFullName(event.target.value)
                  }
                  minLength={2}
                  maxLength={100}
                  required
                />
              </label>

              <label>
                Username
                <input
                  value={username}
                  onChange={(event) =>
                    setUsername(event.target.value)
                  }
                  minLength={3}
                  maxLength={30}
                  pattern="[A-Za-z0-9_]+"
                  required
                />
                <small>
                  3–30 characters. Letters, numbers and underscores.
                </small>
              </label>

              <label>
                Bio
                <textarea
                  value={bio}
                  onChange={(event) =>
                    setBio(event.target.value)
                  }
                  maxLength={160}
                  rows={4}
                  placeholder="Tell the community about yourself..."
                />
                <small>{bio.length}/160</small>
              </label>

              <label>
                Profile Picture
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(event) =>
                    setAvatarFile(event.target.files?.[0] ?? null)
                  }
                />
                <small>PNG, JPEG or WebP. Maximum 2 MB.</small>
              </label>

              {editError && (
                <p className="community-error" role="alert">
                  {editError}
                </p>
              )}

              <div className="profile-form-actions">
                <button
                  type="button"
                  className="profile-action"
                  disabled={saving}
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="profile-save-button"
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}