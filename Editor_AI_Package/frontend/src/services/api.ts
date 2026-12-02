const API_BASE_URL = 'http://127.0.0.1:8000';

export type ImageProperties = {
  shape: number[];
  width: number;
  height: number;
  channels: number;
  dtype: string;
  size: number;
  first_pixel: {
    blue?: number;
    green?: number;
    red?: number;
    value?: number;
  };
};

export type PixelInformation = {
  x: number;
  y: number;
  blue?: number;
  green?: number;
  red?: number;
  value?: number;
};

export type RotationDirection =
  | 'clockwise'
  | '180'
  | 'counterclockwise';

function createFormData(
  image: Blob,
  parameters: Record<string, string | number> = {}
): FormData {
  const formData = new FormData();

  formData.append('file', image, 'image.png');

  Object.entries(parameters).forEach(([key, value]) => {
    formData.append(key, String(value));
  });

  return formData;
}

async function request(
  image: Blob,
  endpoint: string,
  parameters: Record<string, string | number> = {}
): Promise<Response> {
  const response = await fetch(
    `${API_BASE_URL}/api/process/${endpoint}`,
    {
      method: 'POST',
      body: createFormData(image, parameters),
    }
  );

  if (!response.ok) {
    let message = 'Image processing failed.';

    try {
      const data = await response.json();

      if (typeof data.detail === 'string') {
        message = data.detail;
      }
    } catch {
      // Keep default error message.
    }

    throw new Error(message);
  }

  return response;
}

async function processImage(
  image: Blob,
  endpoint: string,
  parameters: Record<string, string | number> = {}
): Promise<string> {
  const response = await request(
    image,
    endpoint,
    parameters
  );

  const blob = await response.blob();

  return URL.createObjectURL(blob);
}

export function processGrayscale(
  image: Blob
): Promise<string> {
  return processImage(image, 'grayscale');
}

export function processBinary(
  image: Blob,
  threshold: number
): Promise<string> {
  return processImage(image, 'binary', {
    threshold,
  });
}

export function processResize(
  image: Blob,
  width: number,
  height: number
): Promise<string> {
  return processImage(image, 'resize', {
    width,
    height,
  });
}

export function processRotate(
  image: Blob,
  direction: RotationDirection
): Promise<string> {
  return processImage(image, 'rotate', {
    direction,
  });
}

export async function getImageProperties(
  image: Blob
): Promise<ImageProperties> {
  const response = await request(image, 'properties');

  return response.json();
}

export async function getPixelInformation(
  image: Blob,
  x: number,
  y: number
): Promise<PixelInformation> {
  const response = await request(image, 'pixel', {
    x,
    y,
  });

  return response.json();
}

export function processDisplay(
  image: Blob
): Promise<string> {
  return processImage(image, 'display');
}