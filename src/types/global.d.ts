export {};

declare global {
  interface Window {
    /** Set by the preloader once the curtain has lifted. */
    __siteReady?: boolean;
  }
}
