import type { ImageTool } from './section04';

export const section05Tools: ImageTool[] = [
  {
    id: 'matplotlib',
    name: 'Matplotlib Histogram',
    description: 'Display a grayscale histogram using plt.hist().',
    available: true,
  },
  {
    id: 'manual',
    name: 'Manual Histogram',
    description: 'Count pixel intensities using NumPy and nested loops.',
    available: true,
  },
  {
    id: 'grayscale',
    name: 'Grayscale Histogram',
    description: 'Calculate a 256-bin grayscale histogram using cv2.calcHist().',
    available: true,
  },
  {
    id: 'color',
    name: 'Color Histogram',
    description: 'Display the Blue, Green, and Red channel histograms.',
    available: true,
  },
  {
    id: 'masked',
    name: 'Masked Histogram',
    description: 'Calculate a histogram for the region [50:150, 50:150].',
    available: true,
  },
  {
    id: '16bins',
    name: '16-Bin Histogram',
    description: 'Calculate a grayscale histogram using 16 bins.',
    available: true,
  },
  {
    id: 'top_half',
    name: 'Top-Half Histogram',
    description: 'Calculate a histogram for the upper half of the image.',
    available: true,
  },
  {
    id: 'verify',
    name: 'Verify Pixel Count',
    description: 'Verify that the histogram count equals the total image pixels.',
    available: true,
  },
];

section05Tools.push({ id: 'hist_complete', name: 'Complete Histogram Analysis', description: 'Complete Histogram Analysis', available: true });
section05Tools.push({ id: 'hist_interactive', name: 'Interactive Mask Selection', description: 'Interactive Mask Selection', available: true });
