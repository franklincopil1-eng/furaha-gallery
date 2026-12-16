import React from 'react';
import { MEDIA } from '../../data/media';

export const ImpactProof: React.FC = () => {
  const proofMoments = [
    {
      title: MEDIA.colourfulTextbooks.title,
      caption: MEDIA.colourfulTextbooks.caption,
      img: MEDIA.colourfulTextbooks.src,
      alt: MEDIA.colourfulTextbooks.alt,
    },
    {
      title: MEDIA.lunchLane.title,
      caption: MEDIA.lunchLane.caption,
      img: MEDIA.lunchLane.src,
      alt: MEDIA.lunchLane.alt,
    },
    {
      title: MEDIA.twoGirlsNavy.title,
      caption: MEDIA.twoGirlsNavy.caption,
      img: MEDIA.twoGirlsNavy.src,
      alt: MEDIA.twoGirlsNavy.alt,
    },
  ];

  return (
    <section id="real-impact-section" className="py-10 sm:py-14 bg-white border-y border-[#f0e6dc]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="text-[#893d2d] text-xs font-bold uppercase tracking-wider block mb-1">
            Photos
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#201a18] tracking-tight mb-1.5">
            From Westhill
          </h2>
          <p className="text-xs sm:text-sm text-[#59524e] font-medium">
            Westhill Community School in Kibera is one of the places your gift goes.
          </p>
        </div>

        {/* Documentary Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {proofMoments.map((moment, idx) => (
            <div
              key={idx}
              className="bg-[#faf8f5] rounded-2xl overflow-hidden border border-[#ebdcd0] flex flex-col justify-between shadow-2xs"
            >
              <div className="aspect-[16/10] overflow-hidden bg-stone-200">
                <img
                  src={moment.img}
                  alt={moment.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="p-4">
                <h3 className="text-sm font-bold text-[#201a18] mb-1">
                  {moment.title}
                </h3>
                <p className="text-xs text-[#59524e] leading-relaxed">
                  {moment.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
