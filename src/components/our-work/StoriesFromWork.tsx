import React from 'react';
import { MEDIA } from '../../data/media';
import { MapPin, ArrowRight, BookOpen, Utensils, Heart } from 'lucide-react';

interface StoriesFromWorkProps {
  onExploreImpact: () => void;
}

export const StoriesFromWork: React.FC<StoriesFromWorkProps> = ({ onExploreImpact }) => {
  const spotlights = [
    {
      id: 1,
      elementId: 'spotlight-education',
      title: 'Books for the term',
      location: 'Westhill · Kibera',
      image: MEDIA.salimNewTextbooks.src,
      imageWebp: MEDIA.salimNewTextbooks.webp,
      imageAlt: MEDIA.salimNewTextbooks.alt,
      icon: BookOpen,
      category: 'Education Support',
      description:
        'School fees, textbooks and supplies for Westhill pupils. Teacher Salim with some of the new books.',
    },
    {
      id: 2,
      elementId: 'spotlight-nutrition',
      title: 'Lunch at Westhill',
      location: 'Westhill · Kibera',
      image: MEDIA.lunchLane.src,
      imageWebp: MEDIA.lunchLane.webp,
      imageAlt: MEDIA.lunchLane.alt,
      icon: Utensils,
      category: 'Nutrition Support',
      description:
        'We help pay for lunch at Westhill.',
    },
    {
      id: 3,
      elementId: 'spotlight-residential',
      title: 'A home at Amani',
      location: "Amani Children's Home",
      image: MEDIA.amaniTwoToddlers.src,
      imageWebp: MEDIA.amaniTwoToddlers.webp,
      imageAlt: MEDIA.amaniTwoToddlers.alt,
      icon: Heart,
      category: 'A home at Amani',
      description:
        'Amani is a home for children who have lost their parents. Furaha helps pay for their schooling and meals.',
    },
  ];

  return (
    <section id="stories-from-work" className="py-10 sm:py-16 bg-[#faf7f2]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="text-[#893d2d] text-xs font-bold uppercase tracking-wider block mb-1.5">
            Examples
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#201a18] tracking-tight mb-2">
            At Westhill and Amani
          </h2>
          <p className="text-xs sm:text-sm text-[#59524e] font-normal leading-relaxed">
            Some of the things we have paid for.
          </p>
        </div>

        {/* Spotlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-6">
          {spotlights.map((spotlight) => (
            <div
              key={spotlight.id}
              id={spotlight.elementId}
              className="bg-white rounded-2xl overflow-hidden border border-[#ebdcd0] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/11] bg-stone-100 overflow-hidden">
                  <picture>
                    {spotlight.imageWebp && (
                      <source srcSet={spotlight.imageWebp} type="image/webp" />
                    )}
                    <img
                      id={`${spotlight.elementId}-img`}
                      src={spotlight.image}
                      alt={spotlight.imageAlt}
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                    />
                  </picture>
                  <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-xs text-white text-[11px] font-normal px-2 py-0.5 rounded-md flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#f7e4b7]" />
                    <span>{spotlight.location}</span>
                  </div>
                  <div className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-xs text-[#893d2d] text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    {spotlight.category}
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <h3 className="text-sm sm:text-base font-bold text-[#201a18] tracking-tight mb-2 leading-snug">
                    {spotlight.title}
                  </h3>
                  <p className="text-xs text-[#59524e] leading-relaxed">
                    {spotlight.description}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-0">
                <button
                  id={`${spotlight.elementId}-btn`}
                  onClick={onExploreImpact}
                  className="w-full inline-flex items-center justify-between text-xs font-semibold text-[#893d2d] hover:text-[#733123] py-2 px-3 rounded-lg bg-[#faf8f5] hover:bg-[#ebdcd0]/40 transition-colors cursor-pointer"
                >
                  <span>View impact reports</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

