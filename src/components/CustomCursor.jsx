import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  useEffect(() => {
    // Only enable on fine pointer desktop devices
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return undefined;
    }

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        const interactive = target.closest('a, button, input, textarea, [role="button"]');
        setHoveringInteractive(Boolean(interactive));
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!visible) return null;

  const size = hoveringInteractive ? 62 : 44;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-[80] hidden rounded-full md:block"
      style={{
        left: pos.x,
        top: pos.y,
        width: size,
        height: size,
        transform: 'translate(-50%, -50%)',
        backgroundColor: '#e6c3ff',
        boxShadow: '0 0 28px rgba(175, 131, 255, 0.55)',
        mixBlendMode: 'difference',
        opacity: 0.42,
        transition: 'width 0.25s ease-out, height 0.25s ease-out, opacity 0.2s ease-out',
      }}
    />
  );
}
