import React from 'react';
import { MEDIA } from '../../data/media';
import { Search, Users, Gift, TrendingUp, ArrowRight, Info } from 'lucide-react';

export const FollowOneGift: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'A teacher tells us',
      description:
        'A teacher or carer tells us a child is about to miss school, has no books, or is going hungry.',
      icon: Search,
      image: MEDIA.emptyBrokenClassroom.src,
      imageAlt: MEDIA.emptyBrokenClassroom.alt,
    },
    {
      step: '02',
      title: 'We agree what helps',
      description:
        'We talk it through with the school or the home and decide what will make the difference.',
      icon: Users,
      image: MEDIA.visitUpperClass.src,
      imageAlt: MEDIA.visitUpperClass.alt,
    },
    {
      step: '03',
      title: 'We pay for it',
      description:
        'The fees are paid, the books are bought, and food goes into the store.',
      icon: Gift,
      image: MEDIA.newBackpacks.src,
      imageAlt: MEDIA.newBackpacks.alt,
    },
    {
      step: '04',
      title: 'We come back',
      description:
        'Next term we check in again, and keep going for as long as help is needed.',
      icon: TrendingUp,
      image: MEDIA.classExerciseBooks.src,
      imageAlt: MEDIA.classExerciseBooks.alt,
    },
  ];

  return (
    <section className="py-14 sm:py-20 bg-white border-y border-[#ebdcd0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="text-[#893d2d] text-xs font-bold uppercase tracking-wider block mb-2">
            How a gift is used
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#201a18] tracking-tight mb-3">
            An example
          </h2>
          
          {/* Transparent disclaimer banner */}
          <div className="inline-flex items-center gap-2 bg-[#faf8f5] border border-[#ebdcd0] px-4 py-2 rounded-full text-xs text-[#59524e] mt-1">
            <Info className="w-3.5 h-3.5 text-[#893d2d] shrink-0" />
            <span>This is roughly how it goes for one child.</span>
          </div>
        </div>

        {/* 4-Step Interactive Visual Flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative bg-[#faf8f5] rounded-3xl overflow-hidden border border-[#ebdcd0] shadow-xs flex flex-col justify-between hover:border-[#893d2d]/30 transition-all hover:shadow-md group"
              >
                <div>
                  {/* Photo at the top of each card */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#201a18]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-[#893d2d] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                      Step {item.step}
                    </div>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[#893d2d]/10 text-[#893d2d] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>

                    <h3 className="text-base font-bold text-[#201a18] tracking-tight">
                      {item.title}
                    </h3>

                    <p className="text-xs text-[#59524e] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-4 pt-1">
                  <div className="text-[10px] uppercase font-bold tracking-wider text-[#717275] flex items-center justify-between border-t border-[#ebdcd0]/60 pt-3">
                    <span>Stage {idx + 1} of 4</span>
                    {idx < steps.length - 1 && (
                      <ArrowRight className="w-3 h-3 text-[#893d2d] hidden lg:block" />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
