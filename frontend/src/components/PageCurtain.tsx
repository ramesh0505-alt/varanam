import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { PeriyarMark } from './PeriyarWordmark';

export function PageCurtain() {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [animKey, setAnimKey] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    setVisible(true);
    setAnimKey((k) => k + 1);

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1150);

    return () => window.clearTimeout(timer);
  }, [pathname, prefersReducedMotion]);

  if (!visible || prefersReducedMotion) return null;

  return (
    <div key={animKey} className="cur cur-in" aria-hidden="true">
      <PeriyarMark />
    </div>
  );
}
