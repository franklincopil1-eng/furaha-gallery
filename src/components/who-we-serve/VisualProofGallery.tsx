import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import { MEDIA } from '../../data/media';

export const VisualProofGallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'amani' | 'westhill'>('all');

  const item = (id: number, key: keyof typeof MEDIA, category: 'westhill' | 'amani') => ({
    id,
    title: MEDIA[key].title,
    caption: MEDIA[key].caption,
    alt: MEDIA[key].alt,
    category,
    categoryLabel: category === 'westhill' ? 'Westhill' : "Amani Children's Home",
    location: category === 'westhill' ? 'Kibera, Nairobi' : 'Amani',
    image: MEDIA[key].src,
  });

  const galleryItems = [
    item(1, 'visitHandsUp', 'westhill'),
    item(2, 'amaniTwoBoys', 'amani'),
    item(3, 'classExerciseBooks', 'westhill'),
    item(4, 'amaniToddlerWave', 'amani'),
    item(5, 'newBackpacks', 'westhill'),
    item(6, 'amaniPoultry', 'amani'),
  ];

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <section id="visual-proof-gallery" className="py-10 sm:py-14 bg-white border-y border-[#f0e6dc]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <span className="text-[#893d2d] text-xs font-bold uppercase tracking-wider block mb-1.5">
            Photographs
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#201a18] tracking-tight mb-2">
            Photos from Westhill and Amani
          </h2>
          <p className="text-xs sm:text-sm text-[#59524e] font-normal leading-relaxed">
            From our visits to Westhill and Amani Children&apos;s Home.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mt-5">
            <button
              id="proof-filter-all"
              onClick={() => setActiveFilter('all')}
              className={`text-xs font-medium px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-[#893d2d] text-white shadow-xs'
                  : 'bg-[#faf8f5] text-[#59524e] hover:bg-[#ebdcd0]'
              }`}
            >
              All
            </button>
            <button
              id="proof-filter-amani"
              onClick={() => setActiveFilter('amani')}
              className={`text-xs font-medium px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                activeFilter === 'amani'
                  ? 'bg-[#893d2d] text-white shadow-xs'
                  : 'bg-[#faf8f5] text-[#59524e] hover:bg-[#ebdcd0]'
              }`}
            >
              Amani Children's Home
            </button>
            <button
              id="proof-filter-westhill"
              onClick={() => setActiveFilter('westhill')}
              className={`text-xs font-medium px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                activeFilter === 'westhill'
                  ? 'bg-[#893d2d] text-white shadow-xs'
                  : 'bg-[#faf8f5] text-[#59524e] hover:bg-[#ebdcd0]'
              }`}
            >
              Westhill
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 items-stretch">
          {filteredItems.map((item) => {
            const isLeadership = item.id === 4;

            if (isLeadership) {
              return (
                <div
                  key={item.id}
                  id={`proof-card-${item.id}`}
                  className="bg-[#faf8f5] rounded-2xl overflow-hidden border border-[#ebdcd0] shadow-xs sm:col-span-2 p-5 sm:p-7 md:p-8"
                >
                  <div className="flex flex-col md:flex-row items-center gap-6 lg:gap-10">
                    {/* Left Column: Image exactly like the one at Home (size & display) */}
                    <div className="shrink-0 flex justify-center w-full md:w-auto">
                      <div className="w-[290px] min-[380px]:w-[320px] sm:w-[350px] h-[350px] min-[380px]:h-[380px] sm:h-[400px] rounded-[20px] overflow-hidden shadow-xl border border-gray-100 group relative bg-[#f0eae1]">
                        <picture>
                          <source
                            srcSet={item.image.replace(/\.(jpg|jpeg|png)$/i, '.webp')}
                            type="image/webp"
                          />
                          <img
                            id={`proof-img-${item.id}`}
                            src={item.image}
                            alt={item.alt}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                            loading="lazy"
                            decoding="async"
                          />
                        </picture>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />

                        {/* Badges positioned cleanly on the image */}
                        <div className="absolute top-3 left-3 bg-black/60 text-white text-[11px] font-normal px-2.5 py-1 rounded-md flex items-center gap-1 backdrop-blur-xs">
                          <MapPin className="w-3 h-3 text-[#f7e4b7]" />
                          <span>{item.location}</span>
                        </div>
                        <div className="absolute top-3 right-3 bg-white/95 text-[#893d2d] text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider shadow-xs">
                          {item.categoryLabel}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Community & Care Narrative */}
                    <div className="flex-1 flex flex-col justify-center text-center md:text-left">
                      <span className="text-[#893d2d] text-xs font-bold uppercase tracking-wider block mb-1.5">
                        Amani Children&apos;s Home
                      </span>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#201a18] tracking-tight mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#59524e] font-medium leading-relaxed max-w-xl">
                        Amani is a home for orphaned and vulnerable children. Furaha helps with their schooling and daily meals. {item.caption}
                      </p>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={item.id}
                id={`proof-card-${item.id}`}
                className="bg-[#faf8f5] rounded-2xl overflow-hidden border border-[#ebdcd0] shadow-xs flex flex-col group"
              >
                <div className="relative aspect-[16/11] bg-stone-100 overflow-hidden">
                  <picture>
                    <source
                      srcSet={item.image.replace(/\.(jpg|jpeg|png)$/i, '.webp')}
                      type="image/webp"
                    />
                    <img
                      id={`proof-img-${item.id}`}
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                  <div className="absolute top-2.5 left-2.5 bg-black/60 text-white text-[11px] font-normal px-2 py-0.5 rounded-md flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#f7e4b7]" />
                    <span>{item.location}</span>
                  </div>
                  <div className="absolute top-2.5 right-2.5 bg-white/90 text-[#893d2d] text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    {item.categoryLabel}
                  </div>
                </div>

                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-center">
                  <h3 className="text-sm sm:text-base font-semibold text-[#201a18] tracking-tight">
                    {item.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* Media Note */}
        <p className="mt-6 text-center text-[11px] text-[#717275]">
          Every photo is shown under the place it was taken.
        </p>

      </div>
    </section>
  );
};

