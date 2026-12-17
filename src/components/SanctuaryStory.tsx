import { useEffect, useRef, useState } from 'react';
import scrollama from 'scrollama';
import { Feather, ShieldCheck, Headphones, BookOpen, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

interface StoryChapter {
  roman: string;
  label: string;
  title: string;
  epigraph: string;
  body: string;
  accentGlow: string;
  badgeStyle: string;
  icon: typeof Feather;
}

const CHAPTERS: StoryChapter[] = [
  {
    roman: 'I',
    label: 'The Quiet Hour',
    title: 'When the noise fades, the honest line begins.',
    epigraph: '“Write hard and clear about what hurts.”',
    body: 'Most corners of the internet reward speed and volume. The Midnight Quill slows time down—giving poets, essayists, and scriptwriters a calm, nocturnal desk where raw emotion comes first.',
    accentGlow: 'from-amber-400/20 via-primary/10 to-transparent',
    badgeStyle: 'bg-primary/15 text-primary border-primary/30',
    icon: Feather,
  },
  {
    roman: 'II',
    label: 'Zero-AI Honor',
    title: 'Every cadence, pause, and imperfection is human.',
    epigraph: '“A machine can mimic meter, never a pulse.”',
    body: 'Every submission carries a solemn Zero-AI Honor Declaration. No synthetic phrasing, no automated rewrites—only lived human experience preserved word for word.',
    accentGlow: 'from-emerald-400/20 via-emerald-500/10 to-transparent',
    badgeStyle: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    icon: ShieldCheck,
  },
  {
    roman: 'III',
    label: 'Curation & Voice',
    title: 'Read by human editors. Spoken aloud on air.',
    epigraph: '“Words meant to be felt in the room.”',
    body: 'Our editorial circle reads every draft with care, offering thoughtful feedback, curation badges, and opportunities to be performed on our podcast, The Road Which Is Taken.',
    accentGlow: 'from-rose-400/20 via-pink-500/10 to-transparent',
    badgeStyle: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
    icon: Headphones,
  },
  {
    roman: 'IV',
    label: 'The Living Archive',
    title: 'Your body of work, preserved beyond the feed.',
    epigraph: '“Leave something true behind.”',
    body: 'Accepted pieces live permanently in The Midnight Archive and on your public author portfolio—complete with revision snapshots, RSS distribution, and curated highlights.',
    accentGlow: 'from-indigo-400/20 via-indigo-500/10 to-transparent',
    badgeStyle: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30',
    icon: BookOpen,
  },
];

export function SanctuaryStory() {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollama();
    scroller
      .setup({
        step: '.tmq-story-step',
        offset: 0.5,
      })
      .onStepEnter((response) => {
        setActiveStep(response.index);
      });

    const handleResize = () => scroller.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      scroller.destroy();
    };
  }, []);

  const current = CHAPTERS[activeStep] || CHAPTERS[0];
  const ActiveIcon = current.icon;

  return (
    <div ref={containerRef} className="max-w-5xl mx-auto">
      <div className="text-center mb-14" data-aos="fade-up">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary/85 block mb-2">
          Scrollytelling
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground mb-3">
          Four Chapters of Midnight Ink
        </h2>
        <p className="font-serif italic text-muted-foreground text-sm sm:text-base max-w-lg mx-auto">
          Scroll through how an unpolished thought becomes a permanent human work in our sanctuary.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Sticky Illuminated Manuscript Display */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="card relative overflow-hidden bg-card/85 backdrop-blur-xl border border-white/[0.08] shadow-elevated rounded-2xl transition-all duration-500">
            <div className={`absolute inset-0 bg-gradient-to-br ${current.accentGlow} pointer-events-none transition-all duration-500`} />

            <div className="card-body p-7 sm:p-8 relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <span className={`badge badge-sm h-6 px-3 gap-1.5 text-[10px] font-semibold uppercase tracking-widest border ${current.badgeStyle}`}>
                  <ActiveIcon className="h-3 w-3" />
                  Chapter {current.roman}
                </span>
                <span className="font-mono text-xs text-muted-foreground/70">
                  0{activeStep + 1} / 0{CHAPTERS.length}
                </span>
              </div>

              <div className="py-2 space-y-3">
                <p className="text-xs uppercase tracking-[0.18em] text-primary/80 font-semibold">
                  {current.label}
                </p>
                <h3 className="font-display text-3xl sm:text-[2rem] font-semibold text-foreground leading-tight">
                  {current.title}
                </h3>
                <p className="font-serif italic text-base text-primary/90 border-l-2 border-primary/35 pl-3.5 py-0.5">
                  {current.epigraph}
                </p>
              </div>

              {/* Chapter Progress Dots */}
              <div className="flex items-center justify-between pt-4 border-t border-white/[0.07]">
                <div className="flex items-center gap-2">
                  {CHAPTERS.map((chap, idx) => (
                    <button
                      key={chap.roman}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      aria-label={`Jump to Chapter ${chap.roman}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === activeStep ? 'w-7 bg-primary' : 'w-2 bg-white/15 hover:bg-white/30'
                      }`}
                    />
                  ))}
                </div>

                <Button size="sm" variant="ghost" asChild className="text-xs text-primary hover:bg-primary/10 gap-1">
                  <Link to="/write">
                    Begin Writing <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling Narrative Steps */}
        <div className="lg:col-span-7 space-y-6">
          {CHAPTERS.map((chap, index) => {
            const StepIcon = chap.icon;
            const isActive = index === activeStep;
            return (
              <div
                key={chap.roman}
                data-step={index}
                className={`tmq-story-step card p-6 sm:p-8 border transition-all duration-500 ${
                  isActive
                    ? 'bg-card/90 border-primary/40 shadow-elevated translate-x-0 opacity-100'
                    : 'bg-card/45 border-white/[0.06] opacity-65 hover:opacity-90'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl border shrink-0 transition-colors ${
                    isActive ? chap.badgeStyle : 'bg-white/[0.04] text-muted-foreground border-white/[0.08]'
                  }`}>
                    <StepIcon className="h-5 w-5" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                      <span className="font-mono text-primary font-semibold">Chapter {chap.roman}</span>
                      <span>·</span>
                      <span>{chap.label}</span>
                    </div>
                    <h4 className="font-display text-2xl font-semibold text-foreground leading-snug">
                      {chap.title}
                    </h4>
                    <p className="font-serif text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {chap.body}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
