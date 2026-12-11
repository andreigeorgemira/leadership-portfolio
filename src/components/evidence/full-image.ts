import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

const FULL_WIDTH = 1800;

/** The full-size webp shown in the lightbox, shared by the annex and the chart source links. */
export function fullImage(image: ImageMetadata) {
  return getImage({ src: image, width: Math.min(FULL_WIDTH, image.width), format: 'webp' });
}
