import { CSSProperties, useMemo } from 'react';
import { WeatherEffectType } from '../../utils/weatherCondition';

interface WeatherEffectProps {
  type: WeatherEffectType;
  isDay: boolean;
}

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export function WeatherEffect({ type, isDay }: WeatherEffectProps) {
  const drops = useMemo(
    () =>
      Array.from({ length: 70 }, () => ({
        left: randomBetween(0, 100),
        duration: randomBetween(0.5, 1.1),
        delay: randomBetween(0, 2.5),
        opacity: randomBetween(0.25, 0.6),
        height: randomBetween(40, 80),
      })),
    []
  );

  const flakes = useMemo(
    () =>
      Array.from({ length: 55 }, () => ({
        left: randomBetween(0, 100),
        duration: randomBetween(6, 13),
        delay: randomBetween(0, 8),
        size: randomBetween(4, 10),
        drift: randomBetween(-60, 60),
        opacity: randomBetween(0.5, 1),
      })),
    []
  );

  const stars = useMemo(
    () =>
      Array.from({ length: 80 }, () => ({
        left: randomBetween(0, 100),
        top: randomBetween(0, 75),
        size: randomBetween(1, 3),
        duration: randomBetween(2, 5.5),
        delay: randomBetween(0, 5),
      })),
    []
  );

  if (type === 'rain' || type === 'thunder') {
    return (
      <div className="wfx" aria-hidden="true">
        {type === 'thunder' && <div className="wfx-lightning" />}
        {drops.map((d, i) => (
          <span
            key={i}
            className="wfx-drop"
            style={
              {
                left: `${d.left}%`,
                height: `${d.height}px`,
                opacity: d.opacity,
                animationDuration: `${d.duration}s`,
                animationDelay: `${d.delay}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    );
  }

  if (type === 'snow') {
    return (
      <div className="wfx" aria-hidden="true">
        {flakes.map((f, i) => (
          <span
            key={i}
            className="wfx-flake"
            style={
              {
                left: `${f.left}%`,
                width: `${f.size}px`,
                height: `${f.size}px`,
                opacity: f.opacity,
                animationDuration: `${f.duration}s`,
                animationDelay: `${f.delay}s`,
                '--drift': `${f.drift}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    );
  }

  if (type === 'clouds' || type === 'fog') {
    return (
      <div className="wfx" aria-hidden="true">
        <span className="wfx-cloud wfx-cloud--1" />
        <span className="wfx-cloud wfx-cloud--2" />
        <span className="wfx-cloud wfx-cloud--3" />
        {type === 'fog' && <span className="wfx-fog" />}
      </div>
    );
  }

  if (isDay) {
    return (
      <div className="wfx" aria-hidden="true">
        <span className="wfx-sun" />
      </div>
    );
  }

  return (
    <div className="wfx" aria-hidden="true">
      <span className="wfx-moon" />
      {stars.map((s, i) => (
        <span
          key={i}
          className="wfx-star"
          style={
            {
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}