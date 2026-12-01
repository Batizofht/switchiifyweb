/**
 * Every image and video used by the marketing pages lives here.
 *
 * To use your own artwork, drop the file into /public and change `src`
 * (and delete `credit`, which only applies to third-party photos).
 * Nothing else in the codebase needs to change.
 *
 * Third-party photos below come from Wikimedia Commons under Creative Commons
 * licences that allow commercial use with attribution. They are labelled on the
 * page as real-world references — never as game footage.
 */

export interface MediaCredit {
  author: string;
  license: 'CC BY 4.0' | 'CC BY-SA 4.0' | 'CC BY-SA 3.0';
  /** Page of the original file. */
  source: string;
}

export interface MediaAsset {
  src: string;
  alt: string;
  /** Short caption shown with the image. */
  caption?: string;
  credit?: MediaCredit;
}

export const licenseUrls: Record<MediaCredit['license'], string> = {
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
};

/*
  Videos are served from /vid/web: web-compressed copies of the originals in
  /vid (H.264, CRF 26, no audio track, faststart), about 60% smaller with no
  visible loss. Each has a first-frame poster in /vid/posters so something
  shows instantly while the clip loads. To swap a clip, re-encode it with:
    ffmpeg -i in.mp4 -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -an -movflags +faststart web/out.mp4
    ffmpeg -ss 0.5 -i in.mp4 -frames:v 1 -q:v 4 posters/out.jpg
*/
export const videos = {
  /** Home hero: the two original hero clips, played one after another. */
  homeHero: ['/vid/web/rwanda.mp4', '/vid/web/first.mp4'],
  /** Gamingar hero and home Gamingar section. */
  gamingar: '/vid/web/gamingar.mp4',
};

/** The poster frame for a clip in /vid/web, or undefined for any other path. */
export function videoPoster(src: string): string | undefined {
  const match = /^\/vid\/web\/([\w-]+)\.mp4$/.exec(src);
  return match ? `/vid/posters/${match[1]}.jpg` : undefined;
}

export const media = {
  kingsPalace: {
    src: '/images/reference/kings-palace-nyanza.jpg',
    alt: 'The reconstructed royal residence at the King’s Palace Museum in Nyanza, Rwanda: a tall dome of thatch with an arched doorway.',
    caption: 'Reference: King’s Palace, Nyanza',
    credit: {
      author: 'Yakov Fedorov',
      license: 'CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:King%27s_Palace_Museum_2022-1.jpg',
    },
  },
  palaceCeiling: {
    src: '/images/reference/palace-ceiling.jpg',
    alt: 'The woven interior of a traditional Rwandan royal house, rings of reed spiralling to the roof.',
    caption: 'Reference: woven roof, King’s Palace, Nyanza',
    credit: {
      author: 'Yakov Fedorov',
      license: 'CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:King%27s_Palace_Museum_2022-3.jpg',
    },
  },
  agaseke: {
    src: '/images/reference/agaseke-baskets.jpg',
    alt: 'Agaseke baskets with pointed lids displayed inside a traditional house.',
    caption: 'Reference: agaseke baskets',
    credit: {
      author: 'Yakov Fedorov',
      license: 'CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:King%27s_Palace_Museum_2022-2.jpg',
    },
  },
  rwandaHills: {
    src: '/images/reference/rwanda-hills-mist.jpg',
    alt: 'Morning mist settled in the valleys between the hills of Rwanda.',
    caption: 'Reference: the hills of Rwanda',
    credit: {
      author: 'Emile Maurice',
      license: 'CC BY 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Holly_Rwanda_Landscape_Image_hills_of_Rwanda.jpg',
    },
  },
  soldering: {
    src: '/images/reference/soldering-macro.jpg',
    alt: 'Close-up of an engineer placing a surface-mount component on a green circuit board with tweezers.',
    credit: {
      author: 'Aisart',
      license: 'CC BY-SA 3.0',
      source: 'https://commons.wikimedia.org/wiki/File:Soldering_a_0805.jpg',
    },
  },
  chip: {
    src: '/images/reference/chip-on-black.jpg',
    alt: 'A microcontroller chip with gold pins photographed on a black background.',
    credit: {
      author: 'Mister rf',
      license: 'CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:MK38P70_and_MBM2716.jpg',
    },
  },
} satisfies Record<string, MediaAsset>;
