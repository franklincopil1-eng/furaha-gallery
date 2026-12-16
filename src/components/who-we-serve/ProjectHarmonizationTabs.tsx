import React from 'react';
import { MEDIA } from '../../data/media';
import { motion, AnimatePresence } from 'motion/react';
import {
  School,
  Home,
  Heart,
  MapPin,
  Users,
  BookOpen,
  Utensils,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Layers,
  GraduationCap,
} from 'lucide-react';

export type HarmonizedProjectTab = 'all' | 'west-hill' | 'amani';

interface ProjectHarmonizationTabsProps {
  activeTab: HarmonizedProjectTab;
  onTabChange: (tab: HarmonizedProjectTab) => void;
  onDonateToCause: (cause: string) => void;
}

export const ProjectHarmonizationTabs: React.FC<ProjectHarmonizationTabsProps> = ({
  activeTab,
  onTabChange,
  onDonateToCause,
}) => {
  const tabs = [
    {
      id: 'all' as HarmonizedProjectTab,
      label: 'All Initiatives',
      shortLabel: 'Overview',
      icon: Layers,
    },
    {
      id: 'west-hill' as HarmonizedProjectTab,
      label: 'Westhill School',
      shortLabel: 'Westhill',
      icon: School,
    },
    {
      id: 'amani' as HarmonizedProjectTab,
      label: "Amani Children's Home",
      shortLabel: 'Amani Home',
      icon: Home,
    },
  ];

  return (
    <section id="project-tabs-section" className="py-8 sm:py-12 bg-[#fdfbf9] border-b border-[#eee3d8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#893d2d] mb-2">
            Where your gift goes
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#201a18] tracking-tight">
            The communities we support
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#5c544e] max-w-2xl mx-auto leading-relaxed">
            Choose one, and your gift goes straight to it.
          </p>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex justify-center mb-8 sm:mb-10">
          <div className="inline-flex p-1.5 bg-[#f0e6dc] rounded-full border border-[#e2d5c8] max-w-full overflow-x-auto shadow-inner scrollbar-none gap-1 sm:gap-1.5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex items-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#893d2d] text-white shadow-xs'
                      : 'text-[#61564f] hover:text-[#201a18] hover:bg-[#e7dbce]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-[#893d2d]'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Display */}
        <AnimatePresence mode="wait">
          {activeTab === 'west-hill' && (
            <motion.div
              key="tab-west-hill"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl border border-[#ebdcd0] p-6 sm:p-9 shadow-md overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Visual Banner */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-stone-100 border border-[#ebdcd0] shadow-xs">
                    <picture>
                      <source srcSet={MEDIA.salimFullClass.webp} type="image/webp" />
                      <img src={MEDIA.salimFullClass.src} alt={MEDIA.salimFullClass.alt} className="w-full h-full object-cover" loading="lazy" />
                    </picture>
                    <div className="absolute top-3 left-3 bg-[#0284c7] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                      <School className="w-3.5 h-3.5" />
                      <span>Community School</span>
                    </div>
                    <div className="absolute bottom-3 left-3 bg-white/95 text-[#201a18] text-xs font-semibold px-3 py-1 rounded-full shadow-xs flex items-center gap-1.5 backdrop-blur-xs">
                      <MapPin className="w-3.5 h-3.5 text-[#893d2d]" />
                      <span>Kibera, Nairobi</span>
                    </div>
                  </div>

                  {/* Teacher Spotlight */}
                  <div className="bg-[#fcf8f4] border border-[#f0dfd0] rounded-2xl p-4 sm:p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-[#893d2d]/10 text-[#893d2d] flex items-center justify-center font-bold">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#201a18]">Teacher Salim</h4>
                        <p className="text-xs text-[#7d7168]">Teaches the younger classes</p>
                      </div>
                    </div>
                    <p className="text-xs text-[#59524e] leading-relaxed">
                      Teacher Salim teaches the younger classes at Westhill. You will see him in many of the photos
                      on this site.
                    </p>
                  </div>
                </div>

                {/* Right Details & Metrics */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#893d2d] mb-1">
                      Kibera, Nairobi · Primary & Junior Secondary Education
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#201a18] tracking-tight">
                      Westhill Community School
                    </h3>
                    <p className="mt-2 text-sm text-[#59524e] leading-relaxed">
                      A small school in Kibera. When a family can&apos;t pay the fees or buy a uniform and books, the child
                      gets sent home. We cover the gap.
                    </p>
                  </div>

                  {/* What Furaha Provides & 2027 Goals */}
                  <div className="space-y-4 pt-1">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#201a18] mb-2">
                        What Furaha pays for:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#59524e]">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" />
                          <span>School fees and exam fees</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" />
                          <span>Uniforms and shoes</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" />
                          <span>Textbooks and stationery</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" />
                          <span>Help with school lunch</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#f5efe8] p-4 rounded-2xl border border-[#e8dccd]">
                      <h4 className="text-xs font-bold text-[#893d2d] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>What we&apos;re raising money for next:</span>
                      </h4>
                      <p className="text-xs text-[#5c534d] leading-relaxed">
                        New desks, Grade 1 places for January, and textbooks for Grades 7 and 8.
                      </p>
                    </div>
                  </div>

                  {/* Direct Donation Action */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => onDonateToCause('West Hill School')}
                      className="inline-flex items-center gap-2 bg-[#893d2d] hover:bg-[#733123] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer"
                    >
                      <Heart className="w-4 h-4 fill-white" />
                      <span>Give to Westhill</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <span className="text-xs text-[#71665e]">
                      $15/month covers tuition & supplies for 1 child
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'amani' && (
            <motion.div
              key="tab-amani"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl border border-[#ebdcd0] p-6 sm:p-9 shadow-md overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Visual Banner */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-stone-100 border border-[#ebdcd0] shadow-xs">
                    <picture>
                      <source srcSet={MEDIA.amaniTwoToddlers.webp} type="image/webp" />
                      <img src={MEDIA.amaniTwoToddlers.src} alt={MEDIA.amaniTwoToddlers.alt} className="w-full h-full object-cover" loading="lazy" />
                    </picture>
                    <div className="absolute top-3 left-3 bg-[#893d2d] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                      <Home className="w-3.5 h-3.5" />
                      <span>Children&apos;s home</span>
                    </div>
                    <div className="absolute bottom-3 left-3 bg-white/95 text-[#201a18] text-xs font-semibold px-3 py-1 rounded-full shadow-xs flex items-center gap-1.5 backdrop-blur-xs">
                      <MapPin className="w-3.5 h-3.5 text-[#893d2d]" />
                      <span>Kisumu, Kenya</span>
                    </div>
                  </div>

                  {/* Campus Features */}
                  <div className="bg-[#fcf8f4] border border-[#f0dfd0] rounded-2xl p-4 sm:p-5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#893d2d] mb-2 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4" />
                      <span>At the home</span>
                    </h4>
                    <p className="text-xs text-[#59524e] leading-relaxed">
                      The home keeps its own chickens and cows. Photos and videos from our April 2025 visit are in the gallery.
                    </p>
                  </div>
                </div>

                {/* Right Details & Metrics */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#893d2d] mb-1">
                      Kisumu · Children&apos;s home
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#201a18] tracking-tight">
                      Amani Children's Home
                    </h3>
                    <p className="mt-2 text-sm text-[#59524e] leading-relaxed">
                      A home in Kisumu for children who&apos;ve lost their parents or can&apos;t live with family. We help pay
                      for their schooling and meals.
                    </p>
                  </div>

                  {/* What Furaha Provides & 2027 Goals */}
                  <div className="space-y-4 pt-1">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#201a18] mb-2">
                        What Furaha Provides at Amani:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#59524e]">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" />
                          <span>School fees</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" />
                          <span>Food for the home</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" />
                          <span>Textbooks and uniforms</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" />
                          <span>Visits and prayer</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#f5efe8] p-4 rounded-2xl border border-[#e8dccd]">
                      <h4 className="text-xs font-bold text-[#893d2d] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>What we&apos;re raising money for next:</span>
                      </h4>
                      <p className="text-xs text-[#5c534d] leading-relaxed">
                        Secondary school fees for the children finishing primary, maize, beans and cooking oil for the store, and more
                        books to study with.
                      </p>
                    </div>
                  </div>

                  {/* Direct Donation Action */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => onDonateToCause("Amani Children's Home")}
                      className="inline-flex items-center gap-2 bg-[#893d2d] hover:bg-[#733123] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer"
                    >
                      <Heart className="w-4 h-4 fill-white" />
                      <span>Give to Amani</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <span className="text-xs text-[#71665e]">
                      $30/month provides full living care, meals & schooling
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'all' && (
            <motion.div
              key="tab-all-overview"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="bg-[#faf7f2] rounded-3xl border border-[#ebdcd0] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 1. West Hill Preview Card */}
                <div
                  onClick={() => onTabChange('west-hill')}
                  className="bg-white rounded-2xl border border-[#ebdcd0] p-5 shadow-xs hover:shadow-md transition-all cursor-pointer hover:border-[#893d2d]/50 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative rounded-xl overflow-hidden aspect-[16/10] mb-4 bg-stone-100">
                      <picture>
                        <source srcSet={MEDIA.yardOverhead2.webp} type="image/webp" />
                        <img src={MEDIA.yardOverhead2.src} alt={MEDIA.yardOverhead2.alt} className="w-full h-full object-cover" loading="lazy" />
                      </picture>
                      <span className="absolute top-2 left-2 bg-[#0284c7] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                        School
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-semibold text-[#893d2d] mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Kibera, Nairobi</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#201a18]">Westhill School</h3>
                    <p className="text-xs text-[#59524e] mt-1.5 leading-relaxed line-clamp-2">
                      Fees, uniforms and books for pupils in Teacher Salim’s school.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#f0e6dc] flex items-center justify-between text-xs font-bold text-[#893d2d]">
                    <span>See details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* 2. Amani Children's Home Preview Card */}
                <div
                  onClick={() => onTabChange('amani')}
                  className="bg-white rounded-2xl border border-[#ebdcd0] p-5 shadow-xs hover:shadow-md transition-all cursor-pointer hover:border-[#893d2d]/50 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative rounded-xl overflow-hidden aspect-[16/10] mb-4 bg-stone-100">
                      <picture>
                        <source srcSet={MEDIA.amaniLunchLawn.webp} type="image/webp" />
                        <img src={MEDIA.amaniLunchLawn.src} alt={MEDIA.amaniLunchLawn.alt} className="w-full h-full object-cover" loading="lazy" />
                      </picture>
                      <span className="absolute top-2 left-2 bg-[#893d2d] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                        Children’s home
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-semibold text-[#893d2d] mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Kisumu</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#201a18]">Amani Children's Home</h3>
                    <p className="text-xs text-[#59524e] mt-1.5 leading-relaxed line-clamp-2">
                      A home in Kisumu for children without parents. We help with schooling and meals.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#f0e6dc] flex items-center justify-between text-xs font-bold text-[#893d2d]">
                    <span>See details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
