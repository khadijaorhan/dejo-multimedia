const API_BASE_URL = 'http://127.0.0.1:8000';

export type HistogramOperation =
  | 'matplotlib'
  | 'manual'
  | 'grayscale'
  | 'color'
  | 'masked'
  | '16bins'
  | 'top_half';

export type HistogramVerification = {
  histogram_pixels: number;
  image_pixels: number;
  match: boolean;
};

function createHistogramFormData(image: Blob): FormData {
  const formData = new FormData();

  formData.append('file', image, 'image.png');

  return formData;
}

async function histogramRequest(
  image: Blob,
  endpoint: string
): Promise<Response> {
  const response = await fetch(
    `${API_BASE_URL}/api/histogram/${endpoint}`,
    {
      method: 'POST',
      body: createHistogramFormData(image),
    }
  );

  if (!response.ok) {
    let message = 'Histogram generation failed.';

    try {
      const data = await response.json();

      if (typeof data.detail === 'string') {
        message = data.detail;
      }
    } catch {
      // Keep the default error message.
    }

    throw new Error(message);
  }

  return response;
}

export async function generateHistogram(
  image: Blob,
  operation: HistogramOperation
): Promise<string> {
  const response = await histogramRequest(image, operation);

  const result = await response.blob();

  return URL.createObjectURL(result);
}

export async function verifyHistogramPixels(
  image: Blob
): Promise<HistogramVerification> {
  const response = await histogramRequest(
    image,
    'verify/pixels'
  );

  return response.json();
}

export type MaskRegion = { x: number; y: number; width: number; height: number };
export async function generateInteractiveMask(image: Blob, region: MaskRegion): Promise<string> {
  const query = new URLSearchParams(Object.entries(region).map(([key, value]) => [key, String(value)]));
  const response = await histogramRequest(image, `mask/interactive?${query}`);
  return URL.createObjectURL(await response.blob());
}
