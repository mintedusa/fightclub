import { useState, useRef } from 'react';
import { Play } from 'lucide-react';
import SeoHead from '../components/ui/SeoHead';
import { galleryVideos, type GalleryVideo } from '../data/gallery';
import NativeDialog from '../components/ui/NativeDialog';

function VideoCard({
  video,
  onClick,
}: {
  video: GalleryVideo;
  onClick: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Vizionează video: ${video.title}`}
      className="relative w-full rounded-2xl overflow-hidden bg-surface border border-white/10 cursor-pointer group aspect-[9/16] text-left block"
      onMouseEnter={() => ref.current?.play().catch(() => {})}
      onMouseLeave={() => {
        if (ref.current) {
          ref.current.pause();
          ref.current.currentTime = 0;
        }
      }}
    >
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        width={360}
        height={640}
        {...({ loading: 'lazy' } as Record<string, string>)}
        muted
        playsInline
        loop
        preload="none"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-12 h-12 rounded-full bg-gold/90 group-hover:scale-110 transition-transform flex items-center justify-center shadow-lg">
          <Play className="w-5 h-5 text-dark fill-dark ml-0.5" aria-hidden="true" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4">
        <p className="text-gold text-[11px] font-bold uppercase tracking-wider">{video.category}</p>
        <p className="text-white text-sm font-bold">{video.title}</p>
      </div>
    </button>
  );
}

export default function GalleryPage() {
  const [active, setActive] = useState<GalleryVideo | null>(null);

  return (
    <>
      <SeoHead
        title="Galerie Video — FightClub Galați"
        description="Videoclipuri din sala FightClub Galați — clase de grup, aerobic, Bosu, sala de forță și antrenamente cu instructori dedicați."
        path="/galerie"
      />

      <div className="min-h-screen bg-dark pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 max-w-xl mx-auto">
            <span className="text-gold text-sm font-bold uppercase tracking-widest">
              FightClub Galați
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-white mt-2">
              Galerie <span className="text-gold">Video</span>
            </h1>
            <p className="text-white/75 text-sm sm:text-base mt-3">
              Apasă pe orice videoclip pentru a vedea atmosfera reală din sală.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryVideos.map((v) => (
              <VideoCard key={v.id} video={v} onClick={() => setActive(v)} />
            ))}
          </div>
        </div>
      </div>

      <NativeDialog
        open={Boolean(active)}
        onClose={() => setActive(null)}
        labelledBy="gallery-page-dialog-title"
        className="max-w-md"
      >
        {active && (
          <div className="space-y-4">
            <h2 id="gallery-page-dialog-title" className="text-white text-xl font-bold pr-8">
              {active.title}
            </h2>
            <video
              key={active.src}
              src={active.src}
              poster={active.poster}
              autoPlay
              controls
              playsInline
              className="w-full rounded-xl max-h-[72vh]"
            />
          </div>
        )}
      </NativeDialog>
    </>
  );
}
