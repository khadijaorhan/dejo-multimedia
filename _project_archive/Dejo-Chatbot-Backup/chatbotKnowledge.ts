export interface ChatbotAnswer {
  text: string;
  suggestions?: string[];
}

type KnowledgeEntry = {
  keywords: string[];
  answer: string;
  suggestions: string[];
};

const knowledge: KnowledgeEntry[] = [
  {
    keywords: ['grayscale', 'gray scale', 'greyscale', 'black and white'],
    answer:
      'Grayscale converts a color image into shades of gray by removing color information. It is useful for simplifying image analysis and preparing images for thresholding.',
    suggestions: ['What is Binary Threshold?', 'What is RGB?'],
  },
  {
    keywords: ['binary', 'threshold', 'thresholding'],
    answer:
      'Binary Threshold converts an image into two intensity levels, usually black and white. Pixels are compared with a threshold value: pixels above the threshold become white, while the others become black.',
    suggestions: ['What is Grayscale?', 'What is Histogram?'],
  },
  {
    keywords: ['resize', 'resizing', 'scale image', 'image size'],
    answer:
      'Resize changes the dimensions of an image. Increasing dimensions enlarges the image, while decreasing dimensions reduces its size. Interpolation determines how new pixel values are calculated.',
    suggestions: ['What is Rotate?', 'What is Interpolation?'],
  },
  {
    keywords: ['rotate', 'rotation'],
    answer:
      'Rotation turns an image around a selected point by a specified angle. It is commonly used to correct orientation or transform image geometry.',
    suggestions: ['What is Resize?', 'What is Grayscale?'],
  },
  {
    keywords: ['histogram equalization', 'equalization', 'equalize'],
    answer:
      'Histogram Equalization redistributes image intensity values to improve overall contrast. It can reveal details in images with limited intensity ranges.',
    suggestions: ['What is Histogram?', 'What is Contrast?'],
  },
  {
    keywords: ['histogram', 'intensity distribution'],
    answer:
      'An image histogram represents the distribution of pixel intensity values. For an 8-bit grayscale image, it usually contains 256 bins corresponding to intensity values from 0 to 255.',
    suggestions: ['What is Histogram Equalization?', 'What is Grayscale?'],
  },
  {
    keywords: ['rgb', 'red green blue'],
    answer:
      'RGB is an additive color model that represents colors using Red, Green, and Blue channels. In a typical 8-bit image, each channel has values from 0 to 255.',
    suggestions: ['What is CMYK?', 'What is HSV?'],
  },
  {
    keywords: ['cmyk', 'cyan magenta yellow black'],
    answer:
      'CMYK is a subtractive color model used mainly in printing. Its channels are Cyan, Magenta, Yellow, and Key (Black).',
    suggestions: ['What is RGB?', 'What is HSV?'],
  },
  {
    keywords: ['hsv', 'hue saturation value'],
    answer:
      'HSV represents colors using Hue, Saturation, and Value. It is useful for color selection, segmentation, and separating color information from brightness.',
    suggestions: ['What is RGB?', 'What is CMYK?'],
  },
  {
    keywords: ['interpolation', 'nearest neighbor', 'bilinear'],
    answer:
      'Interpolation estimates pixel values when an image is resized or geometrically transformed. Common methods include Nearest Neighbor and Bilinear Interpolation.',
    suggestions: ['What is Resize?', 'What is Rotate?'],
  },
  {
    keywords: ['contrast', 'brightness'],
    answer:
      'Brightness describes the overall lightness of an image, while contrast describes differences between light and dark regions. Contrast enhancement can make image details easier to distinguish.',
    suggestions: ['What is Histogram Equalization?', 'What is Histogram?'],
  },
  {
    keywords: ['before after', 'comparison', 'original image'],
    answer:
      'The Before/After comparison lets you examine the original image alongside the processed result, making it easier to evaluate the effect of an image-processing operation.',
    suggestions: ['What is Grayscale?', 'What is Binary Threshold?'],
  },
  {
    keywords: ['gallery', 'save image', 'my gallery'],
    answer:
      'My Gallery stores your saved image edits privately. You can publish a saved image to make it visible in the Dejo Community.',
    suggestions: ['What is Community?', 'What is Before/After?'],
  },
  {
    keywords: ['community', 'publish', 'post', 'likes'],
    answer:
      'Dejo Community displays images that users choose to publish. Members can discover creations and like published posts. Your saved images remain private until you publish them.',
    suggestions: ['What is My Gallery?', 'What is Before/After?'],
  },
];

const greetings = [
  'hello',
  'hi',
  'hey',
  'good morning',
  'good evening',
];

export function getChatbotAnswer(message: string): ChatbotAnswer {
  const normalized = message.toLowerCase().trim();

  if (!normalized) {
    return {
      text: 'Please enter a question about image processing.',
    };
  }

  if (greetings.includes(normalized)) {
    return {
      text:
        'Hello! I am Dejo Assistant. I can help you understand image-processing tools, color models, histograms, and Dejo features.',
      suggestions: [
        'What is Grayscale?',
        'What is Histogram?',
        'What is RGB?',
      ],
    };
  }

  const match = knowledge.find((entry) =>
    entry.keywords.some((keyword) => normalized.includes(keyword))
  );

  if (match) {
    return {
      text: match.answer,
      suggestions: match.suggestions,
    };
  }

  return {
    text:
      'I can help with Grayscale, Binary Threshold, Resize, Rotate, Histograms, RGB, CMYK, HSV, and Dejo features. Try asking about one of these topics.',
    suggestions: [
      'What is Grayscale?',
      'What is Histogram?',
      'What is RGB?',
    ],
  };
}