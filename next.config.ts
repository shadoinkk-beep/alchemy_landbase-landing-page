import type { NextConfig } from "next";

// Serve old image links and cached Next.js image requests from the same WebPs.
const previousImages = {
  "Ananta-farms.png": "projects/ananta/main.webp",
  "Ananta/1.webp": "projects/ananta/main.webp",
  "Ananta/2.webp": "images/ananta-farms.webp",
  "Ananta/3.webp": "projects/ananta/gallery/1.webp",
  "WhisperingWoods/1.jpg": "whispering-woods.webp",
  "WhisperingWoods/2.webp": "images/overview.webp",
  "WhisperingWoods/3.png": "gallery/Scene2.webp",
  "hero_BG_IMG_Large.png": "hero.webp",
  "AboutPage_Hero.png": "about-hero.webp",
  "WhisperingWoods.png": "whispering-woods.webp",
  "contact_bg.jpg": "contact.webp",
  "principles/commitment.png": "principles/commitment.webp",
  "principles/long_lasting.jpg": "principles/long_lasting.webp",
  "principles/transparency.jpg": "principles/transparency.webp",
  "stats/1.jpg": "stats/1.webp",
  "stats/2.jpg": "stats/2.webp",
  "stats/3.jpg": "stats/3.webp",
  "stats/4.jpg": "stats/4.webp",
  "Ishmeet Singh Rana.jpg": "team/ishmeet-singh-rana.webp",
  "Akshay Choudhary.jpeg": "team/akshay-choudhary.webp",
  "Sagar Sharma.jpeg": "team/sagar-sharma.webp",
  "Prateek Joshi.png": "team/prateek-joshi.webp",
  "Harshit Bharadwaj.png": "team/harshit-bharadwaj.webp",
  "projectHero1.png": "legacy/projectHero1.webp",
  "projectHero2.jpg": "legacy/projectHero2.webp",
  "projectHero3.jpg": "legacy/projectHero3.webp",
  "Ishmeet Singh Rana.png": "legacy/Ishmeet-Singh-Rana.webp",
  "vision_charu_verma.jpg": "legacy/vision_charu_verma.webp",
  "vision_charu_verma.png": "legacy/vision_charu_verma-cutout.webp",
};

const nextConfig: NextConfig = {
  images: {
    // Include the site's 1216px content column and smaller photo cards.
    deviceSizes: [640, 750, 828, 1080, 1200, 1216, 1600, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 320, 384, 480],
  },
  async rewrites() {
    return Object.entries(previousImages).flatMap(([from, to]) => {
      // Vercel's image optimizer decodes spaces before matching its internal request.
      const paths = from.includes(" ") ? [encodeURI(from), from] : [from];
      return paths.map((path) => ({ source: "/" + path, destination: "/" + to }));
    });
  },
};

export default nextConfig;
