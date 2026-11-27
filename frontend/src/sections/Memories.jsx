import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import PhotoCard from '../components/PhotoCard.jsx';

export default function Memories({ photos }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  const changePhoto = (direction) => setActiveIndex((current) => (current + direction + photos.length) % photos.length);

  return (
    <section className="memories section-pad" id="memories">
      <SectionHeading eyebrow="CHAPTER TWO · THE LITTLE THINGS" title="Our Beautiful Memories">
        A few favourite frames from a lifetime of moments I never want to forget.
      </SectionHeading>
      <div className="photo-grid">
        {photos.map((photo, index) => (
          <PhotoCard key={photo.src} photo={photo} index={index} onClick={() => setActiveIndex(index)} />
        ))}
      </div>
      <p className="gallery-note">Your photographs will find their place here, one memory at a time.</p>
      <AnimatePresence>
        {activePhoto && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveIndex(null)} role="dialog" aria-modal="true" aria-label="Photo viewer">
            <button type="button" className="lightbox-close icon-button" onClick={() => setActiveIndex(null)} aria-label="Close photo viewer"><X /></button>
            <button type="button" className="lightbox-prev icon-button" onClick={(event) => { event.stopPropagation(); changePhoto(-1); }} aria-label="Previous photo"><ChevronLeft /></button>
            <div className="lightbox-image" onClick={(event) => event.stopPropagation()}>
              <PhotoCard photo={activePhoto} index={activeIndex} onClick={() => {}} />
              <p>{activePhoto.caption}</p>
            </div>
            <button type="button" className="lightbox-next icon-button" onClick={(event) => { event.stopPropagation(); changePhoto(1); }} aria-label="Next photo"><ChevronRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
