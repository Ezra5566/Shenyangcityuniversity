export const CAMPUS_SLUGS = [
  'accommodation',
  'dining',
  'library',
  'sports',
  'activities',
  'location',
] as const;

export type CampusSlug = (typeof CAMPUS_SLUGS)[number];

export function isCampusSlug(value: string): value is CampusSlug {
  return (CAMPUS_SLUGS as readonly string[]).includes(value);
}

export type CampusImages = {
  hero: string;
  intro: string[];
  gallery: string[];
};

/**
 * Image paths for each campus-life section. The matching localized alt text
 * and captions live in `campusCategories.items.<slug>.images`.
 */
export const CAMPUS_IMAGES: Record<CampusSlug, CampusImages> = {
  accommodation: {
    hero: '/images/campus/baihuayuan-community-dusk.jpg',
    intro: [
      '/images/campus/baiheyuan-community.jpg',
      '/images/campus/yuanzhongyuan-community.jpg',
    ],
    gallery: [
      '/images/campus/baihuayuan-community.jpg',
      '/images/campus/jinjuyuan-community.jpg',
      '/images/campus/ziweiyuan-community.jpg',
      '/images/campus/community-life.jpg',
    ],
  },
  dining: {
    hero: '/images/campus/thousand-person-dinner.jpg',
    intro: [
      '/images/campus/xishan-club.jpg',
      '/images/campus/cafe-dusk.jpg',
      '/images/campus/culinary-training.jpg',
    ],
    gallery: [],
  },
  library: {
    hero: '/images/campus/crystal-palace-dusk.jpg',
    intro: [
      '/images/campus/crystal-palace-interior.jpg',
      '/images/campus/apple-book-house-interior.jpg',
    ],
    gallery: [
      '/images/campus/crystal-palace-day.jpg',
      '/images/campus/crystal-palace-sunset.jpg',
      '/images/campus/apple-book-house.jpg',
      '/images/campus/library-students.jpg',
      '/images/campus/green-island-lake-lotus.jpg',
      '/images/campus/study-hall.jpg',
    ],
  },
  sports: {
    hero: '/images/campus/sports-field-night.jpg',
    intro: [
      '/images/campus/marathon.jpg',
      '/images/campus/lake-kayak.jpg',
      '/images/campus/sports-carnival.jpg',
    ],
    gallery: [
      '/images/campus/rugby.jpg',
      '/images/campus/fencing.jpg',
      '/images/campus/golf-practice.jpg',
      '/images/campus/color-run.jpg',
    ],
  },
  activities: {
    hero: '/images/campus/gala-stage.jpg',
    intro: [
      '/images/campus/music-festival.jpg',
      '/images/campus/festival-dancer.jpg',
    ],
    gallery: [
      '/images/campus/fireworks-night.jpg',
      '/images/campus/opera-performance.jpg',
      '/images/campus/sparkler-night.jpg',
      '/images/campus/spring-practice.jpg',
      '/images/campus/concert-night.jpg',
    ],
  },
  location: {
    hero: '/images/campus/green-island-lake.jpg',
    intro: [
      '/images/campus/campus-gate-roses.jpg',
      '/images/campus/campus-lawn-students.jpg',
    ],
    gallery: [
      '/images/campus/campus-gate-flowers.jpg',
      '/images/campus/south-building-snow.jpg',
      '/images/campus/campus-autumn-clock.jpg',
      '/images/campus/green-island-lake-lotus.jpg',
      '/images/campus/campus-students-walk.jpg',
      '/images/campus/campus-map.jpg',
    ],
  },
};
