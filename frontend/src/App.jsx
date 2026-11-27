import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { birthdayDetails } from './data/birthday.js';
import { fetchBirthdayDetails } from './services/api.js';
import Cake from './components/Cake.jsx';
import SectionHeading from './components/SectionHeading.jsx';
import Welcome from './sections/Welcome.jsx';
import Celebration from './sections/Celebration.jsx';
import Memories from './sections/Memories.jsx';
import Letter from './sections/Letter.jsx';
import FinalSurprise from './sections/FinalSurprise.jsx';

export default function App() {
  const [details, setDetails] = useState(birthdayDetails);
  const [apiStatus, setApiStatus] = useState('loading');
  const [opened, setOpened] = useState(false);
  const [wishMessage, setWishMessage] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    let active = true;
    fetchBirthdayDetails()
      .then((data) => {
        if (active) {
          setDetails((current) => ({
            ...current,
            ...data,
            finalMessage: data.message || current.finalMessage,
            photos: current.photos,
          }));
          setApiStatus('ready');
        }
      })
      .catch(() => {
        if (active) setApiStatus('fallback');
      });
    return () => { active = false; };
  }, []);

  const openExperience = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.5;
      audio.play().catch(() => setMusicError(true));
    }
    setOpened(true);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  };

  const makeWish = () => {
    setWishMessage(true);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      confetti({ particleCount: 110, spread: 75, origin: { y: 0.6 }, colors: ['#e8c99a', '#edb9c5', '#fff1d2'], disableForReducedMotion: true });
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/nastelbom-happy-birthday-471481.mp3"
        loop
        preload="auto"
        onError={() => setMusicError(true)}
      />
      {musicError && <span className="sr-only" role="status">Birthday music could not be played.</span>}
      {!opened && <Welcome details={details} onOpen={openExperience} />}
      {opened && <motion.div className="experience" id="top" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
        <header className="site-header">
          <a href="#top" className="brand-mark" aria-label="Back to the beginning"><span className="brand-icon"><img src="/images/brand-photo.jpg" alt="" /></span><span>for baba</span></a>
          <nav aria-label="Main navigation">
            <a href="#celebrate">Celebrate</a><a href="#cake">Make a wish</a><a href="#memories">Memories</a><a href="#letter">A letter</a>
          </nav>
        </header>

        <main>
          <Celebration greeting={details.greeting} />
          <section className="cake-section section-pad" id="cake">
            <SectionHeading eyebrow="CHAPTER ONE · A WISH JUST FOR YOU" title="Make a Wish">
              A little moment to pause, dream, and let the magic find you.
            </SectionHeading>
            <Cake onWish={makeWish} />
            {wishMessage && <motion.p className="wish-message" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><Heart size={15} fill="currentColor" /> {details.wish}</motion.p>}
          </section>
          <Memories photos={details.photos} />
          <Letter message={details.letter} />
          <FinalSurprise details={details} />
        </main>
        <footer className="site-footer">
          <span>MADE WITH <Heart size={12} fill="currentColor" /> FOR {details.name.toUpperCase()}</span>
          <span className="footer-flourish">✦</span>
          <span>YOUR DAY. YOUR STORY. ALWAYS.</span>
        </footer>
        {apiStatus === 'fallback' && <span className="sr-only" role="status">Birthday details could not load from the server. Showing the included birthday message.</span>}
      </motion.div>}
    </>
  );
}
