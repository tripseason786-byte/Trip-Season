/** Photo credits. All photos are from Wikimedia Commons under the licences listed. Keep this list when replacing or adding images. */
export type PhotoCredit = { file: string; title: string; author: string; license: string; licenseUrl: string; source: string };

export const photoCredits: PhotoCredit[] = [
  {
    "file": "/images/contact-bg.jpg",
    "title": "Betaab Valley Pahalgam.jpg",
    "author": "Hums4r",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Betaab_Valley_Pahalgam.jpg"
  },
  {
    "file": "/images/hero-dal-lake.jpg",
    "title": "Dal Lake Hazratbal Srinagar.jpg",
    "author": "Suhail Skindar Sofi",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Dal_Lake_Hazratbal_Srinagar.jpg"
  }
];
