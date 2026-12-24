import type { ImageMetadata } from 'astro';

/**
 * To add a photo: put the JPEG in src/assets/photos, then add a line here.
 * `file` is the file name without .jpg. Photos appear in the order listed.
 * The grid shows them in groups of three (one large, two small).
 */
export type Series = 'track' | 'cars' | 'raceday';
export interface Photo { file: string; series: Series; caption: string; alt: string }

export const seriesInfo: { id: Series; title: string; text: string }[] = [
  { id: 'track', title: 'On track', text: 'IndyCar, IMSA, USAC midgets and vintage racers at speed.' },
  { id: 'cars', title: 'Vehicle portraits', text: 'Cars given the same attention as any other portrait subject.' },
  { id: 'raceday', title: 'Race day', text: 'The people and pageantry around the racing.' },
];

export const photos: Photo[] = [
  { file: 'midgets-dirt-battle', series: 'track', caption: 'USAC midgets, BC39, July 2025', alt: 'Red number 97 midget chasing a blue and orange midget through a dirt corner, both blurred with speed' },
  { file: 'indycar-road-course-green', series: 'track', caption: 'Sonsio Grand Prix, May 2025', alt: 'Green and blue IndyCar crossing the road course with trees and spectators behind it' },
  { file: 'midget-71-dirt', series: 'track', caption: 'USAC midget, BC39, July 2025', alt: 'Number 71 midget with Mobil 1 livery sliding across a dirt track' },
  { file: 'indycar-orange-pan', series: 'track', caption: 'Sonsio Grand Prix practice, May 2025', alt: 'Orange and blue IndyCar streaking past a blurred wall' },
  { file: 'indy-500-red-blur', series: 'track', caption: '109th Indianapolis 500, May 2025', alt: 'Red IndyCar dissolved into motion blur along the track surface' },
  { file: 'imsa-panning', series: 'track', caption: 'IMSA at Indianapolis, September 2024', alt: 'Red, white and blue GT race car at speed in front of a blurred grandstand' },
  { file: 'dirt-track-sunset', series: 'track', caption: 'BC39 at sunset, July 2025', alt: 'Midgets circling a dirt track with a low golden sun behind them' },
  { file: 'midgets-staged', series: 'track', caption: 'Lined up, BC39, July 2025', alt: 'Row of midget race cars packed closely together in warm evening light' },
  { file: 'speedway-wall-bw', series: 'track', caption: 'BC39, July 2025', alt: 'Black and white view of two race cars blurring past an Indianapolis Motor Speedway wing and wheel logo' },
  { file: 'ragtime-racers', series: 'track', caption: 'Ragtime Racers, June 2025', alt: 'Pack of early 1900s race cars driving toward the camera on a wide paved track' },
  { file: 'indycar-pit-wall', series: 'track', caption: 'Sonsio Grand Prix practice, May 2025', alt: 'Green IndyCar seen across the pit wall with empty grandstands behind' },
  { file: 'indy-500-through-fence', series: 'track', caption: '109th Indianapolis 500, May 2025', alt: 'IndyCar passing a packed crowd, seen from high in the stands through the fence' },

  { file: 'porsche-911-crosswalk', series: 'cars', caption: 'Porsche 911, Fishers, July 2024', alt: 'White and orange classic Porsche 911 in profile, parked behind a crosswalk by a brick building' },
  { file: 'porsche-light-painting-rear', series: 'cars', caption: 'Light-painted Porsche, April 2024', alt: 'Rear of a white Porsche with an orange Gulf stripe, light painted against black' },
  { file: 'porsche-light-painting-hood', series: 'cars', caption: 'Hood detail, April 2024', alt: 'Close view of an orange stripe and bold white lettering across a white car' },
  { file: 'camaro-parking-lot', series: 'cars', caption: 'Camaro LT1, October 2024', alt: 'Blue Chevrolet Camaro with a black hood on worn asphalt in soft light' },
  { file: 'camaro-studio-angle', series: 'cars', caption: 'Camaro LT1, October 2024', alt: 'Blue Chevrolet Camaro at a low front angle against a dark background' },
  { file: 'camaro-front', series: 'cars', caption: 'Camaro LT1, October 2024', alt: 'Head-on view of a blue Chevrolet Camaro with its headlights on' },

  { file: 'indy-500-flyover', series: 'raceday', caption: 'Flyover, 109th Indianapolis 500, May 2025', alt: 'Fans pointing and filming as helicopters fly over the main straight before the race' },
  { file: 'driver-on-pit-lane', series: 'raceday', caption: 'Sonsio Grand Prix qualifying, May 2025', alt: 'Smiling driver in sunglasses and a blue cap talking with crew members' },
  { file: 'indy-500-flag-jump', series: 'raceday', caption: '109th Indianapolis 500, May 2025', alt: 'Parachutist trailing a huge American flag above a full grandstand' },
];

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });

export function photoSrc(file: string): ImageMetadata {
  const match = files[`../assets/photos/${file}.jpg`];
  if (!match) throw new Error(`Missing photo: src/assets/photos/${file}.jpg`);
  return match.default;
}

export function findPhoto(file: string): Photo {
  const photo = photos.find((p) => p.file === file);
  if (!photo) throw new Error(`No entry for "${file}" in src/data/photos.ts`);
  return photo;
}
