import { useEffect, useRef } from 'react';
import video1 from '../lib/videos/Video-385.mp4';
import video2 from '../lib/videos/Video-552.mp4';
import video3 from '../lib/videos/Video-615.mp4';
import video4 from '../lib/videos/Video-816.mp4';
import video5 from '../lib/videos/Video-898.mp4';

export default function ReelsSection() {
  const reels = [
    {
      id: 1,
      video: video1,
      title: 'Bridal Elegance',
    },
    {
      id: 2,
      video: video2,
      title: 'Traditional Beauty',
    },
    {
      id: 3,
      video: video3,
      title: 'Wedding Perfection',
    },
    {
      id: 4,
      video: video4,
      title: 'Bridal Glamour',
    },
    {
      id: 5,
      video: video5,
      title: 'Royal Look',
    },
  ];

  return (
    <>
      {/* Section Header - Outside dark background */}
      <div className="bg-[#FFFBEB] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-serif text-rose-900 mb-4">
              CRAFTED TO COMPLETE YOUR WEDDING LOOK
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Make Your Wedding Look Perfect with HAI Bridals
            </p>
          </div>
        </div>
      </div>

      {/* Video Section - With dark background */}
      <section className="bg-[#4C0519] py-16 flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {reels.map((reel) => (
              <VideoCard key={reel.id} reel={reel} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function VideoCard({ reel }: { reel: { id: number; video: string; title: string } }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.loop = true;
      video.autoplay = true;
      video.play().catch(() => {
        // Handle autoplay policy
      });
    }
  }, []);

  return (
    <div className="relative aspect-[9/16] rounded-lg overflow-hidden border-4 border-rose-900 shadow-lg">
      <video
        ref={videoRef}
        src={reel.video}
        className="w-full h-full object-cover"
        muted
        loop
        autoPlay
        playsInline
      />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
        <p className="text-white font-semibold text-xs text-center">{reel.title}</p>
      </div>
    </div>
  );
}
