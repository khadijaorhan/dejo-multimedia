import { API_BASE_URL } from './config';
const BASE = `${API_BASE_URL}/api/community`;
export type Post = { id: number; user_id: number; author: string; title: string; operation: string; created_at: string; likes_count: number; liked: boolean };
export type ProfileStats = { posts: number; edits: number; likes: number; operations: { operation: string; count: number }[] };
async function request(url: string, token: string, method = 'GET'): Promise<Response> {
  const response = await fetch(url, { method, headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
  if (!response.ok) { const data = await response.json().catch(() => ({})); throw new Error(typeof data.detail === 'string' ? data.detail : `Request failed (${response.status})`); }
  return response;
}
export async function getPosts(token: string): Promise<Post[]> { return (await request(`${BASE}/posts`, token)).json(); }
export async function getProfileStats(token: string): Promise<ProfileStats> { return (await request(`${BASE}/profile`, token)).json(); }
export async function getPostImage(token: string, id: number, version: 'original' | 'processed'): Promise<string> {
  return URL.createObjectURL(await (await request(`${BASE}/posts/${id}/${version}`, token)).blob());
}
export async function toggleLike(token: string, post: Post): Promise<{ liked: boolean; likes_count: number }> {
  return (await request(`${BASE}/posts/${post.id}/like`, token, post.liked ? 'DELETE' : 'POST')).json();
}


