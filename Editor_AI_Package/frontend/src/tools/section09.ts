import type { ImageTool } from './section04';

export const section09Tools: ImageTool[] = [
  {
    id: 'wavelet_dwt',
    name: 'Single-Level DWT',
    description:
      'Apply a single-level db5 wavelet decomposition and inverse reconstruction.',
    available: true,
  },
  {
    id: 'wavelet_multilevel',
    name: 'Multi-Level Wavelet',
    description:
      'Apply a three-level db5 wavelet decomposition and reconstruction.',
    available: true,
  },
  {
    id: 'wavelet_haar',
    name: 'Haar Transform Exercise',
    description:
      'Calculate cA, cH, cV, and cD for the two instructor Haar matrices.',
    available: true,
  },
];
