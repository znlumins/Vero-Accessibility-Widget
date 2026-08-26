// types/global.d.ts

declare global {
  interface Window {
    __vero__onScrollReadableGuide?: (event: Event) => void;
  }
}

export {};
