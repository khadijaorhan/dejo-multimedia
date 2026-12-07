import type { ImageTool } from './section04';

export const section06Tools: ImageTool[] = [
  {
    id: 'cmy_split',
    name: 'CMY Split Channels',
    description: 'Split the CMY image into Cyan, Magenta, and Yellow channels.',
    available: true,
  },
  {
    id: 'cmy_merge',
    name: 'CMY Merge Channels',
    description: 'Merge Cyan, Magenta, and Yellow using the instructor formulas.',
    available: true,
  },
  {
    id: 'cmy',
    name: 'CMY Color Model',
    description: 'Convert RGB colors to the subtractive CMY color model.',
    available: true,
  },
  {
    id: 'cmyk',
    name: 'CMYK Ink Separations',
    description: 'Display Cyan, Magenta, Yellow, and Black ink channels.',
    available: true,
  },
  {
    id: 'cmyk_combined',
    name: 'Combined CMYK',
    description: 'Display the four CMYK channels combined and demonstrate the Preview Trap (K treated as Alpha).',
    available: true,
  },
  {
    id: 'reconstruct',
    name: 'Reconstructed RGB',
    description: 'Reconstruct the RGB image from its CMYK channels.',
    available: true,
  },
  {
    id: 'pixel_cmyk',
    name: 'Single-Pixel CMYK Converter',
    description: 'Convert one RGB pixel to normalized CMYK values.',
    available: true,
  },
];

section06Tools.push({ id: 'color_complete', name: 'Complete Color Model Analysis', description: 'Complete Color Model Analysis', available: true });
section06Tools.push({ id: 'color_accuracy', name: 'Reconstruction Accuracy', description: 'Reconstruction Accuracy', available: true });