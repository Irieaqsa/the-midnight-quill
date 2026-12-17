/// <reference types="vite/client" />

declare module 'rellax' {
  interface RellaxOptions {
    speed?: number;
    center?: boolean;
    wrapper?: string | HTMLElement | null;
    round?: boolean;
    vertical?: boolean;
    horizontal?: boolean;
    breakpoints?: [number, number, number];
    callback?: (positions: { x: number; y: number }) => void;
  }

  export default class Rellax {
    constructor(el?: string | Element | NodeListOf<Element>, options?: RellaxOptions);
    refresh(): void;
    destroy(): void;
  }
}
