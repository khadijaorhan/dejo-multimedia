const API_BASE_URL = 'http://127.0.0.1:8000';

export type ColorModelOperation =
  | 'cmy'
  | 'cmyk'
  | 'reconstruct';

export type CMYKValues = {
  c: number;
  m: number;
  y: number;
  k: number;
};

export type PixelCMYKResult = {
  rgb: {
    r: number;
    g: number;
    b: number;
  };
  cmyk: CMYKValues;
};

export async function processColorModel(
  image: Blob,
  operation: ColorModelOperation
): Promise<string> {
  const formData = new FormData();

  formData.append('file', image, 'image.png');

  const response = await fetch(
    `${API_BASE_URL}/api/color-models/${operation}`,
    {
      method: 'POST',
      body: formData,
    }
  );

  if (!response.ok) {
    let message = 'Color model processing failed.';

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

  const result = await response.blob();

  return URL.createObjectURL(result);
}

export async function convertPixelToCMYK(
  r: number,
  g: number,
  b: number
): Promise<PixelCMYKResult> {
  const parameters = new URLSearchParams({
    r: String(r),
    g: String(g),
    b: String(b),
  });

  const response = await fetch(
    `${API_BASE_URL}/api/color-models/pixel/convert?${parameters.toString()}`
  );

  if (!response.ok) {
    let message = 'Pixel conversion failed.';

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

  return response.json();
}