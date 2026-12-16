/**
 * Gallery data, built from the verified media catalog in `src/data/media.ts`.
 * Every photo here was checked by eye against its caption and place.
 * To add a photo: add it to MEDIA first, then list its key in GALLERY_ORDER.
 */
import { MEDIA, MediaItem, MediaKey, WASHROOM_FILM, VIDEOS, PRIVATE_REVIEW_VIDEOS, VideoItem } from '../../data/media';

export type GalleryCategory =
  | 'classrooms'
  | 'books-uniforms'
  | 'meals-kitchen'
  | 'washrooms-repairs'
  | 'faith'
  | 'childrens-home'
  | 'places-visits';

export interface GalleryCategoryMeta {
  id: GalleryCategory;
  label: string;
  description: string;
}

export const GALLERY_CATEGORIES: GalleryCategoryMeta[] = [
  { id: 'classrooms', label: 'Classrooms', description: 'Lessons at Westhill, and the rooms they happen in.' },
  { id: 'books-uniforms', label: 'Books & Uniforms', description: 'New books, bags and uniforms, and the girls we follow into secondary school.' },
  { id: 'meals-kitchen', label: 'Meals & Kitchen', description: 'Lunchtime at Westhill, and the kitchen it is cooked in.' },
  { id: 'washrooms-repairs', label: 'Washrooms & Repairs', description: 'The new washrooms, a new window, and the plans for a new building.' },
  { id: 'faith', label: 'Faith', description: 'Prayer, Bible lessons, and classes in the church hall.' },
  { id: 'childrens-home', label: "Children's Home", description: "Daily life at Amani Children's Home." },
  { id: 'places-visits', label: 'Places & Visits', description: 'The lanes of Kibera and the people who come to visit.' },
];

export type GalleryLayout = 'standard' | 'wide' | 'portrait';

export interface GalleryItem {
  id: string;
  type: 'photo' | 'video';
  title: string;
  subtitle?: string;
  category: GalleryCategory;
  categoryLabel: string;
  src: string;
  poster?: string;
  location?: string;
  duration?: string;
  objectPosition?: string;
  layout?: GalleryLayout;
  isFeatured?: boolean;
  alt?: string;
  date?: string;
}

const labelFor = (c: GalleryCategory) => GALLERY_CATEGORIES.find((x) => x.id === c)?.label ?? '';

const fromMedia = (item: MediaItem, extra: Partial<GalleryItem> = {}): GalleryItem => ({
  id: item.id,
  type: 'photo',
  title: item.title,
  subtitle: item.caption,
  category: item.category,
  categoryLabel: labelFor(item.category),
  src: item.src,
  location: item.placeLabel,
  alt: item.alt,
  date: item.date,
  layout: item.orientation === 'portrait' ? 'portrait' : 'standard',
  ...extra,
});

const FILM_ITEM: GalleryItem = {
  id: 'video-westhill-washrooms',
  type: 'video',
  title: WASHROOM_FILM.title,
  subtitle:
    'Paid for by Furaha supporters and built by local workers.',
  category: 'washrooms-repairs',
  categoryLabel: labelFor('washrooms-repairs'),
  src: WASHROOM_FILM.src,
  poster: WASHROOM_FILM.poster,
  location: WASHROOM_FILM.place,
  duration: WASHROOM_FILM.duration,
  layout: 'wide',
};

/** Order of the main grid. Featured items appear first in the collage. */
const FEATURED: MediaKey[] = ['yardOverhead', 'purityGladys', 'washroomCollage', 'salimFullClass', 'amaniChildrenCow'];

const fromVideo = (v: VideoItem): GalleryItem => ({
  id: `video-${v.id}`,
  type: 'video',
  title: v.title,
  subtitle: v.caption,
  category: v.category,
  categoryLabel: labelFor(v.category),
  src: v.src,
  poster: v.poster,
  location: v.placeLabel,
  duration: v.duration,
  date: v.date,
  layout: 'standard',
});

/** Private review clips appear only in `npm run dev`, never in a production build. */
const VIDEO_ITEMS: GalleryItem[] = [
  ...VIDEOS.map(fromVideo),
  ...(import.meta.env.DEV ? PRIVATE_REVIEW_VIDEOS.map(fromVideo) : []),
];

const GALLERY_ORDER: MediaKey[] = [
  // Classrooms
  'salimFullClass', 'salimHandsUp', 'youngClassDesks', 'classFullRoom', 'classExerciseBooks',
  'classBoard', 'boardUpperClass', 'visitUpperClass', 'visitHandsUp', 'standingClass', 'classAtDesks', 'pupilsCrowd',
  'youngClassWide', 'classStandingChairs', 'classroomEmpty', 'classroomEmpty2', 'chartsScience', 'chartsShapes',
  // Books & uniforms
  'workbooks', 'colourfulTextbooks', 'agricultureBook', 'salimNewTextbooks', 'newBackpacks',
  'purityGladys', 'purity', 'gladys', 'twoGirlsNavy', 'girlsVisit',
  'suppliesTable', 'handoverEvent', 'newUniformsGarden', 'newUniformsTeacher', 'kiberaLibraryBooks',
  // Meals & kitchen
  'lunchLane', 'lunchClassroom', 'lunchPlates', 'oldStove', 'stoveChimney', 'kitchenBeforeAfter',
  // Washrooms & repairs
  'washroomCollage', 'washroomFilmPoster', 'windowBeforeAfter', 'steelDoors', 'emptyBrokenClassroom', 'emptyClassroomB',
  'newBuildingRender', 'planFrontCorner', 'planBalconies', 'planEndWall', 'planRear', 'planGable', 'planCorridor',
  // Faith
  'chartsBible', 'visitPupilsStanding', 'churchHallFront', 'churchHallBack', 'churchHallVisitors',
  // Children's home
  'amaniChildrenCow', 'amaniChildrenCow2', 'amaniLunchLawn', 'amaniToddlerWave', 'amaniTwoToddlers', 'amaniTwoBoys',
  'amaniToddlerSmile', 'amaniPoultry', 'amaniCow',
  // Places & visits
  'yardOverhead', 'yardOverhead2', 'yardGathered', 'laneGathering', 'buildingStairs', 'buildingStairs2',
  'childrenWalkingHome', 'laneChildren', 'laneKibera', 'laneIronSheets', 'laneFar',
  'womanClassroom', 'twoWomen', 'libraryVisit',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  FILM_ITEM,
  ...VIDEO_ITEMS,
  ...GALLERY_ORDER.map((key) =>
    fromMedia(MEDIA[key], {
      isFeatured: FEATURED.includes(key),
      ...(key === 'yardOverhead' || key === 'washroomCollage' ? { layout: 'wide' as const } : {}),
    }),
  ),
];

export const FEATURED_GALLERY_ITEMS: GalleryItem[] = FEATURED.map(
  (key) => GALLERY_ITEMS.find((i) => i.id === MEDIA[key].id)!,
);

export const FEATURED_VIDEO_ITEM: GalleryItem = FILM_ITEM;

export interface CauseInfo {
  label: string;
  shortLabel: string;
  cause: string;
  impactNote: string;
}

export const getCauseForCategory = (category: string): CauseInfo => {
  switch (category) {
    case 'washrooms-repairs':
      return {
        label: 'Help fund repairs',
        shortLabel: 'Fund repairs',
        cause: 'Sanitation & Facility Repairs',
        impactNote: 'Goes towards building materials and repairs at the schools we support.',
      };
    case 'classrooms':
      return {
        label: 'Support Westhill classrooms',
        shortLabel: 'Support classrooms',
        cause: 'Classroom Desks & Spaces',
        impactNote: 'Goes towards desks, boards and classroom repairs.',
      };
    case 'books-uniforms':
      return {
        label: 'Give books and uniforms',
        shortLabel: 'Books & uniforms',
        cause: 'Books & Learning Supplies',
        impactNote: 'Goes towards textbooks, uniforms, bags and school fees.',
      };
    case 'meals-kitchen':
      return {
        label: 'Help provide lunch',
        shortLabel: 'Provide lunch',
        cause: 'Nutrition & Daily Meals',
        impactNote: 'Goes towards school lunches and kitchen supplies.',
      };
    case 'faith':
      return {
        label: 'Support discipleship',
        shortLabel: 'Support faith',
        cause: 'Faith & Community Mentorship',
        impactNote: 'Goes towards Bibles, lessons and mentoring.',
      };
    case 'childrens-home':
      return {
        label: 'Support Amani',
        shortLabel: 'Support Amani',
        cause: "Amani Children's Home (Living Care, Meals & Campus)",
        impactNote: "Goes towards daily care at Amani Children's Home.",
      };
    default:
      return {
        label: 'Give where needed most',
        shortLabel: 'Give',
        cause: 'Where Needed Most',
        impactNote: 'Goes wherever the need is greatest right now.',
      };
  }
};
