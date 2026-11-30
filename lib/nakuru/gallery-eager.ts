export function shouldMountGalleryImage(
  slideIndex: number,
  activeIndex: number,
): boolean {
  if (slideIndex === 0) return true;
  return Math.abs(slideIndex - activeIndex) <= 1;
}
