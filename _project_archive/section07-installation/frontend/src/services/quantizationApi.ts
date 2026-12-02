const API_BASE_URL = 'http://127.0.0.1:8000';

export async function processQuantization(image: Blob, bits: number): Promise<string> {
  if (![1, 2, 3, 4, 5].includes(bits)) {
    throw new Error('Quantization bits must be between 1 and 5.');
  }
  const formData = new FormData();
  formData.append('file', image, 'image.png');
  const response = await fetch(`${API_BASE_URL}/api/quantization/${bits}`, {
    method: 'POST',
    body: formData,
  });
  if (!response.ok) {
    let message = 'Quantization failed.';
    try {
      const data: { detail?: string } = await response.json();
      if (typeof data.detail === 'string') message = data.detail;
    } catch { /* Keep default message. */ }
    throw new Error(message);
  }
  return URL.createObjectURL(await response.blob());
}
