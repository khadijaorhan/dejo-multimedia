import type { ImageTool } from './section04';

export const section07Tools: ImageTool[] = [5, 4, 3, 2, 1].map((bits) => ({
  id: `quantize_${bits}`,
  name: `${bits}-bit Quantization`,
  description: `Reduce each color channel to ${2 ** bits} intensity levels using the instructor's NumPy method.`,
  available: true,
}));

section07Tools.push({ id: 'quantize_all', name: 'Compare All Bit Depths', description: 'Compare All Bit Depths', available: true });
section07Tools.push({ id: 'quantize_info', name: 'Quantization Information & Levels', description: 'Quantization Information & Levels', available: true });
