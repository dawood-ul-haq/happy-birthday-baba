import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';

export default function Letter({ message }) {
  const [open, setOpen] = useState(false);
  const [visibleText, setVisibleText] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    let index = 0;
    const timer = window.setInterval(() => {
      index += 2;
      setVisibleText(message.slice(0, index));
      if (index >= message.length) window.clearInterval(timer);
    }, 22);
    return () => window.clearInterval(timer);
  }, [open, message]);

  return (
    <section className="letter-section section-pad" id="letter">
      <SectionHeading eyebrow="CHAPTER THREE · FROM THE HEART" title="A Little Message For You ❤️">
        Some things are better said slowly, and from the heart.
      </SectionHeading>
      <button className={`envelope ${open ? 'envelope-open' : ''}`} type="button" onClick={() => setOpen(true)} aria-label={open ? 'Birthday letter opened' : 'Open your birthday letter'}>
        <span className="envelope-back" />
        <span className="letter-paper">
          <span className="letter-date">FOR YOU, WITH LOVE</span>
          <span className="letter-copy">{visibleText}{open && visibleText.length < message.length && <i className="type-cursor" />}</span>
          {open && visibleText.length >= message.length && <Heart className="letter-heart" fill="currentColor" size={20} />}
        </span>
        <span className="envelope-front" />
        <span className="envelope-flap" />
        {!open && <span className="envelope-seal">♥</span>}
      </button>
      {!open && <motion.span className="letter-prompt" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>TAP TO OPEN YOUR LETTER</motion.span>}
    </section>
  );
}
