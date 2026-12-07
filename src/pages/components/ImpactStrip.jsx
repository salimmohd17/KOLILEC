import { useEffect, useRef, useState } from 'react';
import { impactStats } from '../../data/content';

function AnimatedStat({ target, label, active }) {
  const [value, setValue] = useState(0);
  const numericTarget = parseInt(target, 10) || 0;

  useEffect(() => {
    if (!active) {
      setValue(0);
      return;
    }

    let frameId;
    const duration = 1100;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * numericTarget));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, numericTarget]);

  return (
    <div className="impact-item">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

export default function ImpactStrip() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="impact-strip" aria-label="KOLILEC impact">
      <div className="page-width impact-grid">
        {impactStats.map(([number, label]) => (
          <AnimatedStat key={label} target={number} label={label} active={visible} />
        ))}
      </div>
    </section>
  );
}
