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

declare class Vara {
  constructor(selector: string, fontUrl: string, texts: VaraTextOptions[]);
}

declare global {
  interface Window {
    Vara: typeof Vara;
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

export {};
