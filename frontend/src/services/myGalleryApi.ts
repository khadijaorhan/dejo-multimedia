import { API_BASE_URL } from './config';
const BASE = `${API_BASE_URL}/api/my-gallery`;

export type GalleryItem = {
  id: number;
  title: string;
  operation: string;
  created_at: string;
  published: boolean;
  likes_count: number;
};

async function checked(response: Response): Promise<Response> {
  if (!response.ok) {
    const data: unknown = await response.json().catch(() => null);
    const detail = data && typeof data === 'object' && 'detail' in data
      ? (data as { detail: unknown }).detail : null;
    throw new Error(typeof detail === 'string' ? detail : `Request failed (${response.status}).`);
  }
  return response;
}

export async function listGallery(token: string): Promise<GalleryItem[]> {
  const response = await checked(await fetch(BASE, {
    headers: { Authorization: `Bearer ${token}` }, cache: 'no-store',
  }));
  return response.json() as Promise<GalleryItem[]>;
}

export async function galleryImageUrl(
  token: string, id: number, version: 'original' | 'processed'
): Promise<string> {
  const response = await checked(await fetch(`${BASE}/${id}/${version}`, {
    headers: { Authorization: `Bearer ${token}` }, cache: 'no-store',
  }));
  return URL.createObjectURL(await response.blob());
}

export async function deleteGalleryItem(token: string, id: number): Promise<void> {
  await checked(await fetch(`${BASE}/${id}`, {
    method: 'DELETE', headers: { Authorization: `Bearer ${token}` },
  }));
}

export async function saveGalleryItem(
  token: string,
  title: string,
  operation: string,
  originalUrl: string,
  processedUrl: string,
): Promise<GalleryItem> {
  const [originalResponse, processedResponse] = await Promise.all([
    fetch(originalUrl), fetch(processedUrl),
  ]);
  if (!originalResponse.ok || !processedResponse.ok) {
    throw new Error('Could not read the images to save.');
  }
  const form = new FormData();
  form.append('title', title);
  form.append('operation', operation);
  form.append('original', await originalResponse.blob(), 'original.png');
  form.append('processed', await processedResponse.blob(), 'processed.png');
  const response = await checked(await fetch(BASE, {
    method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: form,
  }));
  return response.json() as Promise<GalleryItem>;
}

export async function setGalleryPublished(token: string, id: number, publish: boolean): Promise<void> {
  await checked(await fetch(`${BASE}/${id}/${publish ? 'publish' : 'unpublish'}`, {
    method: 'POST', headers: { Authorization: `Bearer ${token}` },
  }));
}


