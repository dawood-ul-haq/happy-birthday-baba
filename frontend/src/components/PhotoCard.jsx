import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PhotoCard({ photo, index, onClick, compact = false }) {
  const [missing, setMissing] = useState(false);

  return (
    <motion.button
      className={`photo-card ${compact ? 'photo-card-compact' : ''}`}
      type="button"
      onClick={onClick}
      aria-label={missing ? `${photo.caption}; photo not added yet` : `Open photo: ${photo.caption}`}
      whileHover={{ y: -7, rotate: index % 2 ? 1 : -1 }}
      whileTap={{ scale: 0.98 }}
      layout
    >
      <span className="photo-image-wrap">
        {!missing ? (
          <img
            src={photo.src}
            alt={photo.caption}
            loading="lazy"
            style={{ objectPosition: photo.objectPosition }}
            onError={() => setMissing(true)}
          />
        ) : (
          <span className="photo-placeholder">
            <ImageIcon size={28} strokeWidth={1.2} />
            <span>Your photo goes here</span>
          </span>
        )}
      </span>
      {!compact && <span className="photo-caption">{photo.caption}</span>}
    </motion.button>
  );
}
