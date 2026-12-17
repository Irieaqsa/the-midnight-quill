import { useEffect, useMemo, useState } from 'react';
import Particles, { ParticlesProvider } from '@tsparticles/react';
import type { Engine, ISourceOptions } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';

// Module-level stable callback required by ParticlesProvider v4
const initParticlesEngine = async (engine: Engine) => {
  await loadSlim(engine);
};

export function FloatingParticles() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 768px)');

    const updatePrefs = () => {
      setPrefersReducedMotion(motionQuery.matches);
      setIsMobile(mobileQuery.matches);
    };

    updatePrefs();
    motionQuery.addEventListener('change', updatePrefs);
    mobileQuery.addEventListener('change', updatePrefs);
    return () => {
      motionQuery.removeEventListener('change', updatePrefs);
      mobileQuery.removeEventListener('change', updatePrefs);
    };
  }, []);

  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      pauseOnBlur: true,
      pauseOnOutsideViewport: true,
      detectRetina: true,
      background: {
        color: { value: 'transparent' },
      },
      particles: {
        number: {
          value: isMobile ? 22 : 48,
          density: {
            enable: true,
            width: 1200,
            height: 800,
          },
        },
        color: {
          value: ['#e5c17d', '#f5e6c8', '#e88b6b', '#a5b4fc'],
        },
        shape: {
          type: 'circle',
        },
        opacity: {
          value: { min: 0.08, max: 0.42 },
          animation: {
            enable: true,
            speed: 0.45,
            sync: false,
          },
        },
        size: {
          value: { min: 1, max: 2.8 },
          animation: {
            enable: true,
            speed: 0.8,
            sync: false,
          },
        },
        links: {
          enable: !isMobile,
          distance: 135,
          color: '#e5c17d',
          opacity: 0.06,
          width: 1,
        },
        move: {
          enable: true,
          speed: { min: 0.15, max: 0.55 },
          direction: 'top',
          random: true,
          straight: false,
          outModes: {
            default: 'out',
          },
        },
      },
      interactivity: {
        detectsOn: 'window',
        events: {
          onHover: {
            enable: !isMobile,
            mode: 'grab',
          },
          resize: {
            enable: true,
          },
        },
        modes: {
          grab: {
            distance: 140,
            links: {
              opacity: 0.18,
            },
          },
        },
      },
    }),
    [isMobile]
  );

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      <ParticlesProvider init={initParticlesEngine}>
        <Particles
          id="tmq-midnight-particles"
          className="h-full w-full"
          options={options}
        />
      </ParticlesProvider>
    </div>
  );
}
