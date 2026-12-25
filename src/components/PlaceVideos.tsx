import {useApp} from '../context/AppContext';
import {PLACE_VIDEOS} from '../data/placeVideos';
import {UI} from '../data/translations';

export function PlaceVideos() {
  const {lang} = useApp();

  return (
    <section className="py-14">
      <h2 className="ethno-title font-display text-3xl sm:text-4xl font-semibold text-earth-900">
        {UI.gallery.videosTitle[lang]}
      </h2>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl">
        {PLACE_VIDEOS.map((video) => (
          <figure key={video.id}>
            <video
              src={video.src}
              poster={video.poster}
              controls
              playsInline
              preload="none"
              aria-label={video.title[lang]}
              className="w-full aspect-[9/16] rounded-lg bg-earth-950 object-contain"
            />
            <figcaption className="mt-3 text-sm font-semibold text-earth-900">
              {video.title[lang]}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
