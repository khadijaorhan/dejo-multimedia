import { section04Tools, type ImageTool } from './section04';
import { section05Tools } from './section05';
import { section06Tools } from './section06';

export type ImageSection = {
  id: string;
  name: string;
  tools: ImageTool[];
};

export const imageSections: ImageSection[] = [
  {
    id: '04',
    name: 'Section 04',
    tools: section04Tools,
  },
  {
    id: '05',
    name: 'Section 05',
    tools: section05Tools,
  },
  {
    id: '06',
    name: 'Section 06',
    tools: section06Tools,
  },
  ...Array.from({ length: 6 }, (_, index) => {
    const number = String(index + 7).padStart(2, '0');

    return {
      id: number,
      name: `Section ${number}`,
      tools: [],
    };
  }),
];