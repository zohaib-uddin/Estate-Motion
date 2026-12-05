/**
 * Local Video Import Slot for the Last Card on the Portfolio Page (proj-6).
 *
 * Automatically resolves `src/assets/videos/last-portfolio-project.mp4` (or any
 * video/cover file placed inside `src/assets/videos/`) via Vite glob import
 * without failing compilation if the binary file is only present locally.
 */
const localVideoModules = import.meta.glob(['./*.mp4', './*.mov', './*.webm', './*.m4v'], {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const localCoverModules = import.meta.glob(['./*.jpg', './*.jpeg', './*.png', './*.webp'], {
  eager: true,
  import: 'default',
}) as Record<string, string>;

export const LAST_PORTFOLIO_VIDEO_IMPORT: string =
  localVideoModules['./last-portfolio-project.mp4'] ||
  Object.values(localVideoModules)[0] ||
  '';

export const LAST_PORTFOLIO_COVER_IMPORT: string =
  localCoverModules['./last-portfolio-project.jpg'] ||
  localCoverModules['./last-portfolio-project.jpeg'] ||
  localCoverModules['./last-portfolio-project.png'] ||
  localCoverModules['./last-portfolio-project.webp'] ||
  Object.values(localCoverModules)[0] ||
  '';
