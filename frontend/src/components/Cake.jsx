import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Cake({ onWish }) {
  const [wished, setWished] = useState(false);

  const makeWish = () => {
    if (wished) return;
    setWished(true);
    onWish();
  };

  return (
    <div className={`cake-scene ${wished ? 'cake-wished' : ''}`}>
      <motion.div className="cake-glow" animate={{ opacity: [0.35, 0.7, 0.35], scale: [0.95, 1.08, 0.95] }} transition={{ duration: 3, repeat: Infinity }} />
      <div className="candles" aria-label={wished ? 'Candles are out' : 'Lit birthday candles'}>
        {[0, 1, 2, 3, 4].map((candle) => (
          <div className="candle" key={candle}>
            <span className="candle-flame" />
            <span className="candle-wick" />
            <span className="candle-stick" />
          </div>
        ))}
      </div>
      <div className="cake-top"><span className="icing-drip" /></div>
      <div className="cake-layer cake-layer-top" />
      <div className="cake-layer cake-layer-middle" />
      <div className="cake-layer cake-layer-bottom" />
      <div className="cake-plate" />
      <motion.button className="button button-outline wish-button" type="button" onClick={makeWish} disabled={wished} whileTap={{ scale: 0.96 }}>
        {wished ? 'Wish sent with love ✨' : 'Make a Wish ✨'}
      </motion.button>
    </div>
  );
}
