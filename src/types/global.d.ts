import type { ThreeElements } from '@react-three/fiber';

interface VaraTextOptions {
  text: string;
  fontSize?: number;
  strokeWidth?: number;
  color?: string;
  id?: string;
  duration?: number;
  textAlign?: string;
  x?: number;
  y?: number;
  fromCurrentPosition?: { y?: boolean };
  autoAnimation?: boolean;
}

declare global {
  class Vara {
    constructor(selector: string, fontUrl: string, texts: VaraTextOptions[]);
  }

  interface Window {
    Vara: typeof Vara;
  }
}

declare module 'react' {
  namespace JSX {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface IntrinsicElements extends ThreeElements {}
  }
}

export {};
