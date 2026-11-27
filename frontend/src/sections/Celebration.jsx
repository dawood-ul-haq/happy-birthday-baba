import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import SectionHeading from '../components/SectionHeading.jsx';

export default function Celebration({ greeting }) {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
      confetti({ particleCount: 85, spread: 72, origin: { y: 0.65 }, colors: ['#e8c99a', '#edb9c5', '#a94b68', '#fff1d2'], disableForReducedMotion: true });
    }
  }, []);

  return (
    <section className="celebration section-pad" id="celebrate">
      <div className="celebration-halo" />
      <span className="balloon balloon-a" /><span className="balloon balloon-b" /><span className="balloon balloon-c" />
      <div className="celebration-content">
        <SectionHeading eyebrow="TODAY, WE CELEBRATE YOU" title={greeting}>
          A whole day to celebrate the person who makes every day a little brighter.
        </SectionHeading>
        <span className="celebration-footnote">TODAY IS YOURS &nbsp;·&nbsp; MAKE IT BEAUTIFUL</span>
      </div>
    </section>
  );
}
