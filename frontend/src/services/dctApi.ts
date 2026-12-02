const API_BASE_URL = 'http://127.0.0.1:8000';

export type DCTResult = {
  original: string;
  dctVisualization: string;
  reconstructed: string;
  zerosBefore: number;
  zerosAfter: number;
  width: number;
  height: number;
  threshold: number;
};

function toImageUrl(base64: string): string {
  return `data:image/png;base64,${base64}`;
}

export async function processDCT(
  image: Blob,
  threshold: number = 10
): Promise<DCTResult> {
  if (!Number.isFinite(threshold) || threshold < 0) {
    throw new Error('Threshold must be a non-negative number.');
  }

  const formData = new FormData();
  formData.append('file', image, 'image.png');
  formData.append('threshold', String(threshold));

  const response = await fetch(`${API_BASE_URL}/api/dct/process`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    let message = 'DCT processing failed.';
    try {
      const data: { detail?: string } = await response.json();
      if (typeof data.detail === 'string') message = data.detail;
    } catch {
      // Keep default message.
    }
    throw new Error(message);
  }

  const data = await response.json();

  return {
    original: toImageUrl(data.original),
    dctVisualization: toImageUrl(data.dct_visualization),
    reconstructed: toImageUrl(data.reconstructed),
    zerosBefore: data.zeros_before,
    zerosAfter: data.zeros_after,
    width: data.width,
    height: data.height,
    threshold: data.threshold,
  };
}