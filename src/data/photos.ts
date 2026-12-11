import type { ImageMetadata } from 'astro';
import overwaterHotel from '../assets/photos/overwater-hotel.jpg';
import islandResort from '../assets/photos/island-resort.jpg';

export type PhotoId = 'overwater-hotel' | 'island-resort';

export interface Photo {
  readonly image: ImageMetadata;
  readonly alt: string;
}

/**
 * Hotel photos for the future described in section 6. Both are from Unsplash
 * (Unsplash License, free to use without attribution):
 * https://unsplash.com/photos/wpVBeMMl0vE and https://unsplash.com/photos/DcS6Ge40DZ0
 */
export const photos: Readonly<Record<PhotoId, Photo>> = {
  'overwater-hotel': {
    image: overwaterHotel,
    alt: 'Hotel bungalows with thatched roofs standing over turquoise water, reached by a wooden boardwalk lined with palm trees.',
  },
  'island-resort': {
    image: islandResort,
    alt: 'Aerial view of a resort on a small tropical island, with villas over a turquoise lagoon.',
  },
};
