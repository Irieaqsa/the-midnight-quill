import { useEffect, useState } from 'react';
import scrollama from 'scrollama';
import { Layout } from '@/components/layout/Layout';
import { SEOHead } from '@/components/SEOHead';
import { ShieldCheck, Heart, Users, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const STORY_BEATS = [
  {
    year: 'July 2025 · Bhubaneswar',
    heading: 'The Spark of Rebellion',
    text: 'Three friends—Imran Ali, Ritashree Das, and Shagnik Bhattacharya—gathered in Bhubaneswar with a shared frustration. The internet was becoming flooded with synthetic, machine-generated poetry. Meters were technically perfect, metaphors were mathematically optimized, but the soul was missing.',
  },
  {
    year: 'The Sanctuary',
    heading: 'A Virtual Notebook for Human Hearts',
    text: 'They founded The Midnight Quill (TMQ) as a rebellion. It wasn’t designed as a software-as-a-service or a polished publishing tool. It was built as a sanctuary—a virtual notebook where writers could submit their raw verses and trust that everything they read was written by another human heart.',
  },
  {
    year: 'Today · 29+ Voices',
    heading: '100% Human, 100% Raw, 100% Authentic',
    text: 'Today, TMQ has expanded to 29 writers, crafters, scriptwriters, and designers—and a growing community podcast—while the core promise remains unchanged: every word carries a real pulse.',
  },
];

export default function AboutPage() {
  const [activeBeat, setActiveBeat] = useState(0);

  useEffect(() => {
    const scroller = scrollama();
    scroller
      .setup({
        step: '.tmq-manifesto-beat',
        offset: 0.6,
      })
      .onStepEnter((res) => {
        setActiveBeat(res.index);
      });

    const handleResize = () => scroller.resize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      scroller.destroy();
    };
  }, []);

  return (
    <Layout>
      <SEOHead 
        title="Our Story & Manifesto — The Midnight Quill"
        description="Read about The Midnight Quill's founding values, history, and our strict zero-AI honor declaration."
      />
      
      <div className="min-h-[calc(100vh-4rem)] container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto space-y-16">
          
          {/* Hero Manifesto */}
          <div className="text-center space-y-5 animate-fade-up">
            <span className="landing-pill">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              Our Philosophy
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-foreground tracking-tight">
              The Manifesto
            </h1>
            <p className="text-xl sm:text-2xl text-primary font-serif font-medium italic">
              “We write because we must. Not because an algorithm told us to.”
            </p>
            <div className="divider before:bg-primary/20 after:bg-primary/20 max-w-xs mx-auto text-primary/50 text-xs">✦</div>
          </div>

          {/* Core Values */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card p-6 bg-card/75 backdrop-blur-md border border-white/[0.07] hover:border-primary/25 transition-all space-y-3" data-aos="fade-up" data-aos-delay="0">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 w-fit">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-foreground">Zero-AI Policy</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every line, spacing, and metered verse on TMQ is 100% human-crafted. We strictly forbid any generative AI text, metaphor suggestions, or automated rephrasing.
              </p>
            </div>

            <div className="card p-6 bg-card/75 backdrop-blur-md border border-white/[0.07] hover:border-primary/25 transition-all space-y-3" data-aos="fade-up" data-aos-delay="100">
              <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20 w-fit">
                <Heart className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-foreground">Raw Expression</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We value raw emotions and unfiltered human experiences. Art doesn't need to be perfect or machine-optimized; it needs to be honest.
              </p>
            </div>

            <div className="card p-6 bg-card/75 backdrop-blur-md border border-white/[0.07] hover:border-primary/25 transition-all space-y-3" data-aos="fade-up" data-aos-delay="150">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/25 w-fit">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-foreground">Active Roster</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                What started as a small Bhubaneswar circle in July 2025 has grown into a community of 29 dedicated members across writing, design, and performance.
              </p>
            </div>

            <div className="card p-6 bg-card/75 backdrop-blur-md border border-white/[0.07] hover:border-primary/25 transition-all space-y-3" data-aos="fade-up" data-aos-delay="200">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 w-fit">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-foreground">The Spoken Word</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Through our audio podcast, "The Road Which Is Taken", we bring scripts and poetry to life, maintaining a legacy of traditional performance recitation.
              </p>
            </div>
          </div>

          {/* Founding Story (Scrollama Chronicle) */}
          <div className="space-y-6" data-aos="fade-up">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl font-semibold text-foreground">Our Story</h2>
              <span className="font-mono text-xs text-primary/80">
                0{activeBeat + 1} / 0{STORY_BEATS.length}
              </span>
            </div>

            <div className="space-y-5 border-l border-primary/25 pl-6">
              {STORY_BEATS.map((beat, index) => {
                const isActive = index === activeBeat;
                return (
                  <div
                    key={beat.year}
                    data-step={index}
                    className={`tmq-manifesto-beat card relative p-6 sm:p-7 border transition-all duration-500 ${
                      isActive
                        ? 'bg-card/90 border-primary/35 shadow-elevated opacity-100'
                        : 'bg-card/50 border-white/[0.06] opacity-70'
                    }`}
                  >
                    <span
                      className={`absolute -left-[31px] top-8 w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? 'bg-primary border-primary shadow-[0_0_12px_hsl(38_66%_70%/0.8)] scale-110'
                          : 'bg-background border-primary/40'
                      }`}
                    />
                    <span className="text-[11px] font-mono uppercase tracking-widest text-primary font-semibold block mb-1.5">
                      {beat.year}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-foreground mb-2">
                      {beat.heading}
                    </h3>
                    <p className="font-serif text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {beat.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center space-y-4 animate-fade-up">
            <h3 className="font-display text-xl font-semibold text-foreground">Have a piece you'd like to share?</h3>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto">
              Register an account, sign our Zero-AI declaration, and send your piece to the editors.
            </p>
            <div className="flex justify-center gap-3">
              <Button asChild variant="outline" className="cta-secondary">
                <Link to="/feed">Browse Archive</Link>
              </Button>
              <Button asChild className="cta-primary">
                <Link to="/write">Submit Your Work</Link>
              </Button>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
