import { useState, useRef } from 'react';
import { Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { galleryVideos, type GalleryVideo } from '../../data/gallery';
import NativeDialog from '../ui/NativeDialog';

const featuredVideos = galleryVideos.slice(0, 6);

function VideoTile({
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
      className="relative w-full aspect-[9/16] overflow-hidden rounded-xl group cursor-pointer bg-surface border border-white/10 text-left block"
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
        className="w-full h-full object-cover transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-12 h-12 rounded-full bg-black/60 transition-transform flex items-center justify-center">
          <Play className="w-5 h-5 text-white fill-white ml-0.5" aria-hidden="true" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4">
        <p className="text-white/60 text-xs font-medium">{video.category}</p>
        <p className="text-white text-sm font-medium">{video.title}</p>
      </div>
    </button>
  );
}

export default function GallerySection() {
  const titleRef = useScrollAnimation<HTMLDivElement>();
  const [active, setActive] = useState<GalleryVideo | null>(null);

  return (
    <section className="py-20 bg-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="mb-12 max-w-2xl">
          <h2 className="text-4xl sm:text-5xl leading-tight font-medium text-white">
            Din sală
          </h2>
          <p className="text-white/75 text-sm mt-3">
            Filmări de la clase și din zona de fitness.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {featuredVideos.map((v) => (
            <VideoTile key={v.id} video={v} onClick={() => setActive(v)} />
          ))}
        </div>

        <div className="mt-8">
          <Link
            to="/galerie"
            className="inline-block bg-surface-2 text-white font-medium px-5 py-3 rounded-lg hover:bg-white/15 transition-colors"
          >
            Vezi toate cele {galleryVideos.length} videoclipuri
          </Link>
        </div>
      </div>

      <NativeDialog
        open={Boolean(active)}
        onClose={() => setActive(null)}
        labelledBy="gallery-dialog-title"
        className="max-w-md"
      >
        {active && (
          <div className="space-y-4">
            <h2 id="gallery-dialog-title" className="text-white text-xl font-medium pr-8">
              {active.title}
            </h2>
            <video
              key={active.src}
              src={active.src}
              poster={active.poster}
              autoPlay
              controls
              playsInline
              className="w-full rounded-lg max-h-[72vh]"
            />
          </div>
        )}
      </NativeDialog>
    </section>
  );
}
