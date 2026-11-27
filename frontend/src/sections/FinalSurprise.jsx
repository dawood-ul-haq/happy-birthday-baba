import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import SectionHeading from '../components/SectionHeading.jsx';
import PhotoCard from '../components/PhotoCard.jsx';

export default function FinalSurprise({ details }) {
  const [revealed, setRevealed] = useState(false);

  const reveal = () => {
    setRevealed(true);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      confetti({ particleCount: 150, spread: 100, startVelocity: 38, origin: { y: 0.65 }, colors: ['#e8c99a', '#edb9c5', '#a94b68', '#fff1d2'], disableForReducedMotion: true });
    }
  };

  return (
    <section className={`final-surprise section-pad ${revealed ? 'final-revealed' : ''}`} id="final">
      {!revealed ? (
        <motion.div className="final-before" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <span className="final-star">✧</span>
          <SectionHeading eyebrow="ONE LAST THING" title="Wait... There’s One More Surprise!" />
          <button type="button" className="button button-gold" onClick={reveal}>Reveal Your Surprise <span aria-hidden="true">❤️</span></button>
        </motion.div>
      ) : (
        <motion.div className="final-after" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="eyebrow">AND ALWAYS, WITH LOVE</span>
          <h2>Happy Birthday<br /><em>{details.name}</em> <span className="title-heart">♥</span></h2>
          <p>{details.finalMessage}</p>
          <div className="final-photo-row">
            {details.finalPhotos.map((photo, index) => <PhotoCard key={photo.src} photo={photo} index={index} compact onClick={() => {}} />)}
          </div>
          <span className="final-signoff">YOU ARE SO LOVED <span>✦</span> ALWAYS & FOREVER</span>
        </motion.div>
      )}
    </section>
  );
}
