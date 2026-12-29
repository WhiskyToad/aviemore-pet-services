import { useEffect, useRef } from 'react';

const SkyeBallChase = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const skyeRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const scene = track?.parentElement;
    const skye = skyeRef.current;
    const ball = ballRef.current;
    if (!track || !scene || !skye || !ball) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const draw = () => {
      frame = 0;
      if (reducedMotion.matches) return;

      const { top, width } = track.getBoundingClientRect();
      const start = window.innerHeight * 0.85;
      const travelHeight = window.innerHeight * 0.65;
      const progress = Math.min(1, Math.max(0, (start - top) / travelHeight));

      const lead = 8;
      const skyeWidth = skye.offsetWidth;
      const ballWidth = ball.offsetWidth;
      const distance = Math.max(0, width - skyeWidth - ballWidth - lead);
      const easeLifts = Math.sin(progress * Math.PI);
      const skyeX = distance * progress;
      const ballX = skyeWidth + lead + distance * (progress + easeLifts * 0.08);
      const stride = (skyeX / (skyeWidth * 0.64)) % 1;
      const strideFrame = progress === 1 ? 1 : Math.floor(stride * 4);
      const skyeLift = Math.max(0, Math.cos(stride * Math.PI * 4)) * easeLifts;
      const ballLift =
        Math.abs(Math.sin(progress * Math.PI * 4)) * (1 - progress);
      const roll = ((ballX - skyeWidth - lead) / (ballWidth * Math.PI)) * 360;

      if (skye.dataset.stride !== String(strideFrame)) {
        skye.dataset.stride = String(strideFrame);
      }
      scene.style.setProperty(
        '--chase-ridge-shift',
        `${-progress * Math.min(width * 0.055, 64)}px`,
      );
      scene.style.setProperty(
        '--chase-scree-shift',
        `${-progress * Math.min(width * 0.16, 160)}px`,
      );
      skye.style.transform = `translate(${skyeX}px, ${-skyeLift * 3}px)`;
      ball.style.transform = `translate(${ballX}px, ${-ballLift * 20}px)`;
      ball.style.setProperty('--chase-ball-roll', `${roll}deg`);
    };

    const scheduleDraw = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };

    scheduleDraw();
    window.addEventListener('scroll', scheduleDraw, { passive: true });
    window.addEventListener('resize', scheduleDraw);
    reducedMotion.addEventListener('change', scheduleDraw);

    return () => {
      window.removeEventListener('scroll', scheduleDraw);
      window.removeEventListener('resize', scheduleDraw);
      reducedMotion.removeEventListener('change', scheduleDraw);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="pet-ball-chase" aria-hidden="true">
      <div className="pet-container pet-chase-track" ref={trackRef}>
        <div className="pet-chase-skye" ref={skyeRef} />
        <div className="pet-chase-ball" ref={ballRef} />
      </div>
    </div>
  );
};

export { SkyeBallChase };
