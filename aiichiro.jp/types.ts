import React from 'react';

export interface SectionProps {
  id?: string;
  className?: string;
}

export type SectionType = 'A' | 'B' | 'C';

// For Vara.js which is loaded via CDN script
declare global {
  interface Window {
    Vara: any;
  }
}

// Fix for missing JSX types (Standard HTML + R3F elements)
// We augment global JSX to cover different TS configurations.
declare global {
  namespace JSX {
    interface IntrinsicElements {
      // Three.js elements
      group: any;
      mesh: any;
      torusGeometry: any;
      meshStandardMaterial: any;
      meshBasicMaterial: any;
      icosahedronGeometry: any;
      boxGeometry: any;
      ambientLight: any;
      spotLight: any;
      
      // Catch-all
      [elemName: string]: any;
    }
  }
}
