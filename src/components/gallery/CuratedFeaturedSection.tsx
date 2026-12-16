import React from 'react';
import { Play, MapPin, Heart } from 'lucide-react';
import { GalleryItem, getCauseForCategory } from './galleryData';

/*
  Featured photo cards on the Gallery page.
  Photo on top, caption on a solid light surface underneath. Text never
  sits on the photo, so it stays readable whatever the image looks like.
*/

interface CuratedFeaturedSectionProps {
  featuredItems: GalleryItem[];
  onOpenLightbox: (item: GalleryItem) => void;
  onNavigateToDonate?: (cause?: string) => void;
}

interface CardProps {
  item: GalleryItem;
  isMain?: boolean;
  spanClass: string;
  onOpenLightbox: (item: GalleryItem) => void;
  onNavigateToDonate?: (cause?: string) => void;
}

const PlayOverlay: React.FC<{ item: GalleryItem; isLarge?: boolean }> = ({ item, isLarge }) => {
  if (item.type !== 'video') return null;
  return (
    <>
      <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-10 bg-black/75 backdrop-blur-md text-[#f7e4b7] text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-md border border-white/15">
        <Play className="w-3 h-3 fill-current text-[#ef802e]" />
        <span>{item.duration || '0:27'}</span>
      </div>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <div className={`${isLarge ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-12 h-12 sm:w-14 sm:h-14'} rounded-full bg-[#893d2d]/90 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300 pl-1`}>
          <Play className={`${isLarge ? 'w-7 h-7 sm:w-8 sm:h-8' : 'w-5 h-5 sm:w-6 sm:h-6'} fill-current`} />
        </div>
      </div>
    </>
  );
};

/* Category, title, short description, then location and donate button on their own row. */
const Caption: React.FC<{
  item: GalleryItem;
  isMain?: boolean;
  onNavigateToDonate?: (cause?: string) => void;
}> = ({ item, isMain, onNavigateToDonate }) => {
  const causeInfo = getCauseForCategory(item.category);
  return (
    <div>
      <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-1 text-[#893d2d]">
        {item.categoryLabel}
      </span>
      <h3
        className={`font-semibold leading-tight text-[#2b1a12] ${
          isMain ? 'text-[20px] sm:text-[24px] lg:text-[28px] tracking-[-0.5px]' : 'text-[15px] sm:text-[17px] tracking-tight line-clamp-1'
        }`}
      >
        {item.title}
      </h3>
      {item.subtitle && (
        <p
          className={`mt-1 font-light leading-relaxed line-clamp-2 text-[#717275] ${
            isMain ? 'text-sm lg:text-[15px] max-w-lg' : 'text-xs sm:text-[13px]'
          }`}
        >
          {item.subtitle}
        </p>
      )}

      <div className="flex items-center justify-between gap-3 mt-3 pt-3 border-t border-[#ebdcd0]">
        <div className="flex items-center gap-1.5 text-[12px] min-w-0 text-[#717275]">
          <MapPin className="w-3.5 h-3.5 text-[#ef802e] shrink-0" />
          <span className="truncate">{item.location || 'Kenya'}</span>
        </div>
        {onNavigateToDonate && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigateToDonate(causeInfo.cause);
            }}
            className="inline-flex items-center gap-1.5 text-[11px] sm:text-[12px] font-bold text-white bg-[#893d2d] hover:bg-[#a64835] px-3 py-1.5 rounded-full transition-colors shrink-0 cursor-pointer active:scale-[0.97]"
            title={`Support ${causeInfo.cause}`}
          >
            <Heart className="w-3 h-3 fill-current text-[#f7e4b7]" />
            {isMain ? (
              <>
                <span className="hidden sm:inline">{causeInfo.label}</span>
                <span className="inline sm:hidden">{causeInfo.shortLabel}</span>
              </>
            ) : (
              <span>{causeInfo.shortLabel}</span>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

/* One card used for all five slots. */
const FeatureCard: React.FC<CardProps> = ({ item, isMain, spanClass, onOpenLightbox, onNavigateToDonate }) => {
  const imageBox = isMain
    ? 'min-h-[320px] sm:min-h-[420px] aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:flex-1 lg:min-h-[300px]'
    : 'aspect-[4/3] lg:aspect-[16/10]';

  return (
    <div
      onClick={() => onOpenLightbox(item)}
      className={`${spanClass} group relative overflow-hidden rounded-2xl cursor-pointer bg-white border border-[#ebdcd0] shadow-xs hover:shadow-md transition-shadow duration-300 flex flex-col`}
    >
      <div className={`relative w-full overflow-hidden ${imageBox}`}>
        <img
          src={item.poster || item.src}
          alt={item.alt || item.title}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover ${item.objectPosition || 'object-center'} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
        />
        <PlayOverlay item={item} isLarge={isMain} />
      </div>

      <div className={isMain ? 'p-5 sm:p-6' : 'p-4 sm:p-5'}>
        <Caption item={item} isMain={isMain} onNavigateToDonate={onNavigateToDonate} />
      </div>
    </div>
  );
};

export const CuratedFeaturedSection: React.FC<CuratedFeaturedSectionProps> = ({
  featuredItems,
  onOpenLightbox,
  onNavigateToDonate,
}) => {
  if (!featuredItems || featuredItems.length === 0) return null;

  // Grid slot for each of the five featured items, in order.
  const slots = [
    'sm:col-span-2 lg:col-span-7 lg:row-span-2',
    'sm:col-span-1 lg:col-span-5',
    'sm:col-span-1 lg:col-span-5',
    'sm:col-span-1 lg:col-span-5',
    'sm:col-span-1 lg:col-span-7',
  ];

  return (
    <section aria-label="Curated Featured Moments" className="py-16 sm:py-20 lg:py-24 bg-[#fdfbf9] border-b border-[#ebdcd0]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#893d2d]/10 text-[#893d2d] text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-2.5">
            <span>Featured</span>
          </div>
          <h2 className="text-[36px] sm:text-[42px] lg:text-[46px] font-semibold text-[#893d2d] tracking-[-2px] mb-2 leading-tight">
            A few photos we like
          </h2>
          <h5 className="text-[16px] min-[360px]:text-[18px] sm:text-[22px] lg:text-[24px] font-semibold text-[#893d2d] mb-3 sm:mb-4 tracking-[-0.5px] sm:tracking-[-1px] leading-snug">
            From Westhill and Amani
          </h5>
          <p className="text-[#717275] text-[16px] leading-[1.65] font-light max-w-2xl">
            Westhill’s yard, Purity and Gladys, the new washrooms, Teacher Salim’s class and Amani Children’s Home.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {featuredItems.slice(0, 5).map((item, i) => (
            <FeatureCard
              key={item.id}
              item={item}
              isMain={i === 0}
              spanClass={slots[i]}
              onOpenLightbox={onOpenLightbox}
              onNavigateToDonate={onNavigateToDonate}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
