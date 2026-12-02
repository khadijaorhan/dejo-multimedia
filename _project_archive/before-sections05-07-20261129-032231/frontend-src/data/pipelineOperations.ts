import { processQuantization } from '../services/quantizationApi';
import {
  processBinary,
  processGrayscale,
  processResize,
  processRotate,
  type RotationDirection,
} from '../services/api';

import {
  generateHistogram,
  type HistogramOperation,
} from '../services/histogramApi';

import {
  processColorModel,
  type ColorModelOperation,
} from '../services/colorModelsApi';

export type PipelineKind = 'image' | 'analysis';

export type PipelineOperation = {
  id: string;
  name: string;
  kind: PipelineKind;
  description: string;
  how: string;
  when: string;
};

export const pipelineOperations: PipelineOperation[] = [
  {
    id: 'quantize_5',
    name: '5-bit Quantization',
    kind: 'image',
    description: 'Reduce each channel to 32 intensity levels.',
    how: 'Use the Section 07 instructor algorithm: linspace, digitize, vectorize.',
    when: 'Use it to study the visual impact of reducing color precision.',
  },
  {
    id: 'quantize_4',
    name: '4-bit Quantization',
    kind: 'image',
    description: 'Reduce each channel to 16 intensity levels.',
    how: 'Use the Section 07 instructor algorithm: linspace, digitize, vectorize.',
    when: 'Use it to study the visual impact of reducing color precision.',
  },
  {
    id: 'quantize_3',
    name: '3-bit Quantization',
    kind: 'image',
    description: 'Reduce each channel to 8 intensity levels.',
    how: 'Use the Section 07 instructor algorithm: linspace, digitize, vectorize.',
    when: 'Use it to study the visual impact of reducing color precision.',
  },
  {
    id: 'quantize_2',
    name: '2-bit Quantization',
    kind: 'image',
    description: 'Reduce each channel to 4 intensity levels.',
    how: 'Use the Section 07 instructor algorithm: linspace, digitize, vectorize.',
    when: 'Use it to study the visual impact of reducing color precision.',
  },
  {
    id: 'quantize_1',
    name: '1-bit Quantization',
    kind: 'image',
    description: 'Reduce each channel to 2 intensity levels.',
    how: 'Use the Section 07 instructor algorithm: linspace, digitize, vectorize.',
    when: 'Use it to study the visual impact of reducing color precision.',
  },
  {
    id: 'grayscale',
    name: 'Grayscale',
    kind: 'image',
    description: 'Convert a color image into grayscale.',
    how: 'The image is processed using the existing Dejo Grayscale endpoint.',
    when: 'Use it to simplify color information before further processing.',
  },
  {
    id: 'binary',
    name: 'Binary Threshold',
    kind: 'image',
    description: 'Convert an image into black and white using a threshold.',
    how: 'Each pixel is compared against the selected threshold value.',
    when: 'Use it to separate light and dark regions.',
  },
  {
    id: 'resize',
    name: 'Resize',
    kind: 'image',
    description: 'Change the image width and height.',
    how: 'The existing Resize endpoint creates the requested dimensions.',
    when: 'Use it to prepare an image for a particular size.',
  },
  {
    id: 'rotate',
    name: 'Rotate',
    kind: 'image',
    description: 'Rotate the image in a selected direction.',
    how: 'Choose clockwise, counterclockwise, or 180 degrees.',
    when: 'Use it to change or correct image orientation.',
  },
  {
    id: 'hist_matplotlib',
    name: 'Matplotlib Histogram',
    kind: 'analysis',
    description: 'Display a grayscale histogram using Matplotlib.',
    how: 'The existing histogram endpoint generates a histogram visualization.',
    when: 'Use it to examine the distribution of image intensities.',
  },
  {
    id: 'hist_manual',
    name: 'Manual Histogram',
    kind: 'analysis',
    description: 'Count pixel intensities using the manual histogram method.',
    how: 'The existing endpoint calculates and visualizes intensity frequencies.',
    when: 'Use it to understand how histogram counting works.',
  },
  {
    id: 'hist_grayscale',
    name: 'Grayscale Histogram',
    kind: 'analysis',
    description: 'Display a 256-bin grayscale histogram.',
    how: 'The existing endpoint calculates the grayscale intensity distribution.',
    when: 'Use it to analyze grayscale intensity values.',
  },
  {
    id: 'hist_color',
    name: 'Color Histogram',
    kind: 'analysis',
    description: 'Display Blue, Green, and Red channel histograms.',
    how: 'The existing endpoint calculates separate channel distributions.',
    when: 'Use it to compare color-channel distributions.',
  },
  {
    id: 'hist_masked',
    name: 'Masked Histogram',
    kind: 'analysis',
    description: 'Analyze the predefined masked image region.',
    how: 'The existing endpoint uses the region defined by the Section 05 implementation.',
    when: 'Use it to examine a selected region rather than the entire image.',
  },
  {
    id: 'hist_16bins',
    name: '16-Bin Histogram',
    kind: 'analysis',
    description: 'Display a grayscale histogram with 16 bins.',
    how: 'The existing endpoint groups grayscale intensities into 16 bins.',
    when: 'Use it for a coarser view of intensity distribution.',
  },
  {
    id: 'hist_top_half',
    name: 'Top-Half Histogram',
    kind: 'analysis',
    description: 'Analyze the upper half of the image.',
    how: 'The existing endpoint calculates a histogram for the top half.',
    when: 'Use it to compare a specific image region.',
  },
  {
    id: 'cmy',
    name: 'CMY Color Model',
    kind: 'analysis',
    description: 'Visualize the CMY color representation.',
    how: 'The existing Section 06 endpoint produces the CMY visualization.',
    when: 'Use it to study subtractive color representation.',
  },
  {
    id: 'cmyk',
    name: 'CMYK Ink Separations',
    kind: 'analysis',
    description: 'Visualize Cyan, Magenta, Yellow, and Black separations.',
    how: 'The existing Section 06 endpoint produces the CMYK visualization.',
    when: 'Use it to study printing color channels.',
  },
  {
    id: 'reconstruct',
    name: 'Reconstructed RGB',
    kind: 'image',
    description: 'Reconstruct an RGB image from CMYK channels.',
    how: 'The existing Section 06 reconstruction endpoint produces the result.',
    when: 'Use it to examine RGB reconstruction from CMYK.',
  },
];

export type PipelineParameters = {
  threshold: number;
  width: number;
  height: number;
  direction: RotationDirection;
};

export async function executePipelineOperation(
  image: Blob,
  operationId: string,
  parameters: PipelineParameters
): Promise<string> {
  switch (operationId) {
    case 'quantize_5':
      return processQuantization(image, 5);
    case 'quantize_4':
      return processQuantization(image, 4);
    case 'quantize_3':
      return processQuantization(image, 3);
    case 'quantize_2':
      return processQuantization(image, 2);
    case 'quantize_1':
      return processQuantization(image, 1);
    case 'grayscale':
      return processGrayscale(image);

    case 'binary':
      return processBinary(image, parameters.threshold);

    case 'resize':
      return processResize(image, parameters.width, parameters.height);

    case 'rotate':
      return processRotate(image, parameters.direction);

    case 'reconstruct':
      return processColorModel(image, 'reconstruct');

    case 'cmy':
    case 'cmyk':
      return processColorModel(
        image,
        operationId as ColorModelOperation
      );

    default:
      if (operationId.startsWith('hist_')) {
        return generateHistogram(
          image,
          operationId.slice(5) as HistogramOperation
        );
      }

      throw new Error('Unsupported pipeline operation.');
  }
}
