const API_BASE_URL = 'http://127.0.0.1:8000';

export type WaveletResult = {
  original?: string;
  approximation: string;
  horizontal: string;
  vertical: string;
  diagonal: string;
  reconstructed?: string;
};

type WaveletEndpoint = 'dwt' | 'multilevel' | 'haar';

function toImageUrl(base64: string): string {
  return `data:image/png;base64,${base64}`;
}

async function processWavelet(
  image: Blob,
  endpoint: WaveletEndpoint
): Promise<WaveletResult> {
  const formData = new FormData();
  formData.append('file', image, 'image.png');

  const response = await fetch(
    `${API_BASE_URL}/api/wavelet/${endpoint}`,
    {
      method: 'POST',
      body: formData,
    }
  );

  if (!response.ok) {
    let message = 'Wavelet processing failed.';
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
    original: data.original ? toImageUrl(data.original) : undefined,
    approximation: toImageUrl(data.approximation),
    horizontal: toImageUrl(data.horizontal),
    vertical: toImageUrl(data.vertical),
    diagonal: toImageUrl(data.diagonal),
    reconstructed: data.reconstructed
      ? toImageUrl(data.reconstructed)
      : undefined,
  };
}

export function processWaveletDWT(image: Blob): Promise<WaveletResult> {
  return processWavelet(image, 'dwt');
}

export function processWaveletMultilevel(image: Blob): Promise<WaveletResult> {
  return processWavelet(image, 'multilevel');
}

export function processWaveletHaar(image: Blob): Promise<WaveletResult> {
  return processWavelet(image, 'haar');
}