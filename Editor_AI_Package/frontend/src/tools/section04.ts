export type ImageTool = {
  id: string;
  name: string;
  description: string;
  available: boolean;
};

export const section04Tools: ImageTool[] = [
  {
    id: 'grayscale',
    name: 'Grayscale',
    description: 'Convert a color image to grayscale.',
    available: true,
  },
  {
    id: 'binary',
    name: 'Binary Threshold',
    description: 'Convert an image to black and white using a custom threshold.',
    available: true,
  },
  {
    id: 'resize',
    name: 'Resize',
    description: 'Resize an image using custom width and height.',
    available: true,
  },
  {
    id: 'rotate',
    name: 'Rotate',
    description: 'Rotate an image clockwise, counterclockwise, or 180 degrees.',
    available: true,
  },
  {
    id: 'properties',
    name: 'Image Properties',
    description: 'View image dimensions, channels, shape, and data type.',
    available: true,
  },
  {
    id: 'pixel',
    name: 'Pixel Information',
    description: 'Inspect the BGR values of a selected pixel.',
    available: true,
  },
];