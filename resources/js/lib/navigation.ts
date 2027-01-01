// The address of the page being shown. While pages are pre-rendered at build time there is no window.

export const getPathname = () =>
  typeof window === 'undefined' ? ((globalThis as { __PATH__?: string }).__PATH__ ?? '/') : window.location.pathname;

export const getSearchParams = () =>
  new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search);
