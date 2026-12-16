import React, { useState } from 'react';
import { MEDIA, WASHROOM_FILM, VIDEOS } from '../../data/media';
import { Camera, MapPin, ZoomIn, Eye, Play, Film } from 'lucide-react';
import { MediaItem, MediaLightboxModal } from './MediaLightboxModal';

export const mediaItemsData: MediaItem[] = [
  {
    id: 'media-video-washroom',
    image: MEDIA.washroomFilmPoster.src,
    imageAlt: MEDIA.washroomFilmPoster.alt,
    caption: WASHROOM_FILM.title,
    location: 'Westhill · Kibera',
    date: '2022',
    category: 'Washrooms',
    context:
      'Paid for by Furaha supporters and built by local workers.',
    isVideo: true,
    videoSrc: WASHROOM_FILM.src,
    duration: WASHROOM_FILM.duration,
  },
  {
    id: 'media-1',
    image: MEDIA.visitPupilsStanding.src,
    imageAlt: MEDIA.visitPupilsStanding.alt,
    caption: MEDIA.visitPupilsStanding.title,
    location: 'Westhill · Kibera',
    date: MEDIA.visitPupilsStanding.date,
    category: 'Faith',
    context: MEDIA.visitPupilsStanding.caption,
  },
  {
    id: 'media-2',
    image: MEDIA.classBoard.src,
    imageAlt: MEDIA.classBoard.alt,
    caption: MEDIA.classBoard.title,
    location: 'Westhill · Kibera',
    date: MEDIA.classBoard.date,
    category: 'Classrooms',
    context: MEDIA.classBoard.caption,
  },
  {
    id: 'media-3',
    image: MEDIA.lunchPlates.src,
    imageAlt: MEDIA.lunchPlates.alt,
    caption: MEDIA.lunchPlates.title,
    location: 'Westhill · Kibera',
    date: MEDIA.lunchPlates.date,
    category: 'Meals',
    context: MEDIA.lunchPlates.caption,
  },
  {
    id: 'media-4',
    image: MEDIA.windowBeforeAfter.src,
    imageAlt: MEDIA.windowBeforeAfter.alt,
    caption: MEDIA.windowBeforeAfter.title,
    location: 'Kibera, Nairobi',
    date: MEDIA.windowBeforeAfter.date,
    category: 'Repairs',
    context: MEDIA.windowBeforeAfter.caption,
  },
  ...VIDEOS.filter((v) => ['amani-children-say-hello', 'amani-singing', 'kibera-library-books-handover'].includes(v.id)).map(
    (v): MediaItem => ({
      id: `media-video-${v.id}`,
      image: v.poster,
      imageAlt: v.title,
      caption: v.title,
      location: v.place === 'amani' ? 'Amani Children’s Home' : v.placeLabel,
      date: v.date,
      category: v.place === 'amani' ? "Children's Home" : 'Books',
      context: v.caption,
      isVideo: true,
      videoSrc: v.src,
      duration: v.duration,
    }),
  ),
  {
    id: 'media-5',
    image: MEDIA.newUniformsGarden.src,
    imageAlt: MEDIA.newUniformsGarden.alt,
    caption: MEDIA.newUniformsGarden.title,
    location: MEDIA.newUniformsGarden.placeLabel,
    date: MEDIA.newUniformsGarden.date,
    category: 'Uniforms',
    context: MEDIA.newUniformsGarden.caption,
  },
  {
    id: 'media-6',
    image: MEDIA.amaniTwoBoys.src,
    imageAlt: MEDIA.amaniTwoBoys.alt,
    caption: MEDIA.amaniTwoBoys.title,
    location: 'Amani Children’s Home',
    date: MEDIA.amaniTwoBoys.date,
    category: "Children's Home",
    context: MEDIA.amaniTwoBoys.caption,
  },
];

export const PhotoVideoGallery: React.FC = () => {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  return (
    <section className="py-14 sm:py-20 bg-white border-y border-[#ebdcd0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <span className="text-[#893d2d] text-xs font-bold uppercase tracking-wider block mb-2">
            Photos
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#201a18] tracking-tight mb-3">
            Photos and video from our visits
          </h2>
          <p className="text-sm sm:text-base text-[#59524e] font-normal leading-relaxed">
            From Westhill, Amani and a library in Kibera. Tap any of them to see it larger.
          </p>
        </div>

        {/* Media Wall Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {mediaItemsData.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedMedia(item)}
              className="group relative bg-[#faf8f5] rounded-3xl overflow-hidden border border-[#ebdcd0] shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#201a18]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/75 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 bg-white/95 text-[#201a18] text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-md">
                      {item.isVideo ? (
                        <>
                          <Play className="w-3 h-3 text-[#893d2d] fill-current" />
                          <span>Play video</span>
                        </>
                      ) : (
                        <>
                          <ZoomIn className="w-3 h-3 text-[#893d2d]" />
                          <span>View photo</span>
                        </>
                      )}
                    </span>
                  </div>

                  {item.isVideo ? (
                    <div className="absolute top-2.5 right-2.5 bg-black/75 backdrop-blur-md text-[#f7e4b7] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 border border-white/20">
                      <Play className="w-2.5 h-2.5 fill-current text-[#ef802e]" />
                      <span>{item.duration || 'Video'}</span>
                    </div>
                  ) : (
                    <div className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                      {item.category}
                    </div>
                  )}

                  {item.isVideo && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-10 h-10 rounded-full bg-[#893d2d]/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform pl-0.5">
                        <Play className="w-4 h-4 fill-current" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 space-y-1.5">
                  <div className="flex items-center gap-1 text-[11px] text-[#717275]">
                    <MapPin className="w-3 h-3 text-[#893d2d]" />
                    <span>{item.location}</span>
                  </div>

                  <h3 className="text-xs sm:text-sm font-bold text-[#201a18] leading-snug group-hover:text-[#893d2d] transition-colors">
                    {item.caption}
                  </h3>
                </div>
              </div>

              <div className="px-4 pb-3 pt-0">
                <div className="flex items-center justify-between text-[11px] text-[#717275] pt-2 border-t border-[#ebdcd0]/60">
                  <span className="flex items-center gap-1">
                    <Camera className="w-3 h-3 text-[#893d2d]" />
                    <span>{item.isVideo ? 'Video' : 'Photo'}</span>
                  </span>
                  <span className="text-[#893d2d] font-semibold text-[11px] flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    <span>Expand</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Dialog */}
      <MediaLightboxModal
        item={selectedMedia}
        isOpen={!!selectedMedia}
        onClose={() => setSelectedMedia(null)}
      />
    </section>
  );
};
