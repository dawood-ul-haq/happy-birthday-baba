import { motion } from 'framer-motion';
import { ArrowDown, Heart } from 'lucide-react';

export default function Welcome({ details, onOpen }) {
  return (
    <section className="welcome" id="top">
      <div className="welcome-photo" aria-hidden="true" />
      <div className="welcome-grain" />
      <span className="floating-heart heart-one"><Heart /></span>
      <span className="floating-heart heart-two"><Heart /></span>
      <span className="sparkle sparkle-one">✦</span>
      <span className="sparkle sparkle-two">✧</span>
      <motion.div className="welcome-content" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1 }}>
        <span className="welcome-kicker"><span /> A day made just for you <span /></span>
        <h1>Happy Birthday<br /><em>{details.name}</em> <span className="title-heart">♥</span></h1>
        <p>{details.intro}</p>
        <motion.div className="gift" animate={{ y: [0, -8, 0], rotate: [0, 1, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}>
          <div className="gift-bow"><span /><i /></div>
          <div className="gift-lid"><span /></div>
          <div className="gift-box"><span className="gift-ribbon" /></div>
          <span className="gift-sparkle">✧</span>
        </motion.div>
        <motion.button className="button button-gold" type="button" onClick={onOpen} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
          Open Your Surprise <span aria-hidden="true">🎁</span>
        </motion.button>
        <span className="welcome-hint"><ArrowDown size={14} /> A little story awaits</span>
      </motion.div>
      <div className="welcome-bottom"><span>MADE WITH LOVE</span><Heart size={12} fill="currentColor" /><span>JUST FOR YOU</span></div>
    </section>
  );
}
