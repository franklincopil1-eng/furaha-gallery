import React, { useState } from 'react';
import { MEDIA } from '../../data/media';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Utensils, HeartHandshake, Compass, Layers, MapPin, ArrowRight } from 'lucide-react';
import { FieldStory } from './StoryModal';

interface ImpactByAreaProps {
  onSelectStory: (story: FieldStory) => void;
}

type CategoryFilter = 'ALL' | 'EDUCATION' | 'NUTRITION' | 'CARE' | 'FAITH';

const archiveItems: FieldStory[] = [
  {
    id: 'archive-1',
    date: '2023',
    location: 'Westhill · Kibera',
    category: 'Education',
    title: 'Purity and Gladys',
    summary: 'From Westhill to secondary school.',
    whatHappened:
      'Purity and Gladys went through primary school at Westhill with Furaha’s support.',
    fullStory:
      'Both are now in secondary school.',
    image: MEDIA.purityGladys.src,
    imageAlt: MEDIA.purityGladys.alt,
    chips: ['Education', 'Uniforms', 'Westhill'],
  },
  {
    id: 'archive-2',
    date: '2026',
    location: 'Westhill · Kibera',
    category: 'Nutrition',
    title: 'New kitchen at Westhill',
    summary: 'Replacing the old stove and shed.',
    whatHappened:
      'Westhill’s meals used to be cooked on an old stove in an iron shed. A new kitchen has been built in its place.',
    fullStory:
      'The before and after photos are in the gallery.',
    image: MEDIA.kitchenBeforeAfter.src,
    imageAlt: MEDIA.kitchenBeforeAfter.alt,
    chips: ['Meals', 'Kitchen', 'Before & after'],
  },
  {
    id: 'archive-3',
    date: 'April 2025',
    location: "Amani Children's Home",
    category: 'Care',
    title: 'Amani Children’s Home',
    summary: 'Photos from April 2025.',
    whatHappened:
      'Amani is a home for children who have lost their parents or cannot live with family.',
    fullStory:
      'Furaha helps pay for the children’s schooling and meals.',
    image: MEDIA.amaniChildrenCow.src,
    imageAlt: MEDIA.amaniChildrenCow.alt,
    chips: ['Care', 'Amani', 'Home'],
  },
  {
    id: 'archive-4',
    date: 'September 2026',
    location: 'Kibera, Nairobi',
    category: 'Faith',
    title: 'Lessons in the church hall',
    summary: 'New CEA Pentecost Church, Kibera.',
    whatHappened:
      'We visited a class held in the hall of New CEA Pentecost Church in Kibera.',
    fullStory:
      'More photos from this visit are in the gallery.',
    image: MEDIA.churchHallFront.src,
    imageAlt: MEDIA.churchHallFront.alt,
    chips: ['Faith', 'Church', 'Kibera'],
  },
];

export const ImpactByArea: React.FC<ImpactByAreaProps> = ({ onSelectStory }) => {
  const [selectedFilter, setSelectedFilter] = useState<CategoryFilter>('ALL');

  const filterOptions: { label: CategoryFilter; icon: React.ComponentType<{ className?: string }> }[] = [
    { label: 'ALL', icon: Layers },
    { label: 'EDUCATION', icon: BookOpen },
    { label: 'NUTRITION', icon: Utensils },
    { label: 'CARE', icon: HeartHandshake },
    { label: 'FAITH', icon: Compass },
  ];

  const filteredItems = archiveItems.filter((item) => {
    if (selectedFilter === 'ALL') return true;
    if (selectedFilter === 'EDUCATION' && item.category === 'Education') return true;
    if (selectedFilter === 'NUTRITION' && item.category === 'Nutrition') return true;
    if (selectedFilter === 'CARE' && item.category === 'Care') return true;
    if (selectedFilter === 'FAITH' && item.category === 'Faith') return true;
    return false;
  });

  return (
    <section className="py-14 sm:py-20 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <span className="text-[#893d2d] text-xs font-bold uppercase tracking-wider block mb-2">
            Updates by area
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#201a18] tracking-tight mb-3">
            Impact by area
          </h2>
          <p className="text-sm sm:text-base text-[#59524e] font-normal leading-relaxed">
            Choose an area to see what has been done.
          </p>
        </div>

        {/* Filter Navigation Bar (Horizontally scrollable on mobile) */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 mb-8 sm:mb-10 no-scrollbar gap-2 sm:gap-3">
          {filterOptions.map((opt) => {
            const Icon = opt.icon;
            const isActive = selectedFilter === opt.label;
            return (
              <button
                key={opt.label}
                onClick={() => setSelectedFilter(opt.label)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#893d2d] text-white shadow-xs'
                    : 'bg-white text-[#59524e] border border-[#ebdcd0] hover:border-[#893d2d]/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Filtered Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-3xl overflow-hidden border border-[#ebdcd0] shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow group"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#201a18]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-2.5 right-2.5 bg-white/90 text-[#893d2d] text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                      {item.category}
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-1 text-[11px] text-[#717275]">
                      <MapPin className="w-3 h-3 text-[#893d2d]" />
                      <span>{item.location}</span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-[#201a18] tracking-tight leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs text-[#59524e] leading-relaxed line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => onSelectStory(item)}
                    className="w-full inline-flex items-center justify-between text-xs font-semibold text-[#893d2d] hover:text-[#733123] pt-3 border-t border-[#ebdcd0]/70 cursor-pointer"
                  >
                    <span>Read more</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
