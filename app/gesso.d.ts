// Gesso's scripts are plain JavaScript without types of their own.
declare module '@vandervennet/gesso/components/header.js' {
  /** Paints a sticky `.header` as the page scrolls under it. Returns the function that stops it. */
  export function paintHeader(header: HTMLElement, options?: { nodrip?: boolean }): () => void
}

declare module '@vandervennet/gesso/components/gitflow.js' {
  /** Draws the list inside a `.gitflow` as a painted git graph. Returns the function that stops it. */
  export function paintGitflow(
    element: HTMLElement,
    options?: { seed?: string | number, still?: boolean, newestFirst?: boolean },
  ): () => void
}
