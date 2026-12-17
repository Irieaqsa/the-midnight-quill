import { useEffect, useState } from 'react';
import Rellax from 'rellax';
import { Layout } from '@/components/layout/Layout';
import { SEOHead } from '@/components/SEOHead';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { PenLine, BookOpen, ArrowRight, Sparkles, Users, Feather, Quote, Calendar } from 'lucide-react';
import { OurImpact } from '@/components/OurImpact';
import { SubstackFeed } from '@/components/SubstackFeed';
import { InstagramGallery } from '@/components/InstagramGallery';
import { SanctuaryStory } from '@/components/SanctuaryStory';

interface PoemOfDay {
  id: string;
  title: string;
  excerpt: string | null;
  body: string;
  category: string;
  publishedAt: string | null;
  author: {
    id: string;
    name: string;
    avatarUrl: string | null;
  };
}

export default function Index() {
  const { user, loading } = useAuth();
  const [poemOfDay, setPoemOfDay] = useState<PoemOfDay | null>(null);

  useEffect(() => {
    async function fetchPoemOfDay() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/content/poem-of-day`);
        if (res.ok) {
          const data = await res.json();
          if (data.poem) setPoemOfDay(data.poem);
        }
      } catch {
        // Silent fail so landing hero never blocks on optional featured piece
      }
    }
    fetchPoemOfDay();
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const rellax = new Rellax('.tmq-rellax', {
      center: false,
      vertical: true,
      horizontal: false,
    });

    return () => {
      rellax.destroy();
    };
  }, []);

  const poemPreview = poemOfDay
    ? (poemOfDay.excerpt || poemOfDay.body.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 220))
    : '';

  return (
    <Layout>
      <SEOHead />
      <div className="landing-page min-h-[calc(100vh-4rem)] flex flex-col">
        {/* Hero Section */}
        <section className="hero relative flex-1 flex items-center justify-center px-4 py-20 sm:py-28 overflow-hidden">
          {/* Ambient radial parallax orbs (Rellax) */}
          <div className="tmq-rellax absolute top-1/4 left-1/5 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-25 pointer-events-none" data-rellax-speed="-3" />
          <div className="tmq-rellax absolute bottom-1/4 right-1/5 w-80 h-80 bg-rose-500/15 rounded-full blur-3xl opacity-20 pointer-events-none" data-rellax-speed="2" />

          <div className="hero-content relative max-w-4xl mx-auto text-center z-10 flex-col p-0">
            {/* Pill Badges */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-7 animate-fade-up">
              <span className="landing-pill">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                The Midnight Quill
              </span>
              <span className="landing-pill">
                <Users className="h-3.5 w-3.5 text-primary" />
                A Zero-AI Literary Community
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold leading-[1.03] mb-6 animate-fade-up text-foreground tracking-tight" style={{ animationDelay: '100ms' }}>
              The Midnight
              <br />
              <span className="landing-gradient-text italic font-medium">Quill</span>
            </h1>

            {/* Subtitle */}
            <p className="font-serif text-lg sm:text-xl md:text-2xl text-foreground/85 max-w-2xl mx-auto mb-4 animate-fade-up leading-relaxed" style={{ animationDelay: '200ms' }}>
              A literary sanctuary for raw, human emotional expression.
            </p>

            {/* Supporting Description */}
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto mb-10 animate-fade-up leading-relaxed" style={{ animationDelay: '300ms' }}>
              No algorithms, no automated polishing, no AI writing. Every word here is authentic and human-crafted.
            </p>

            {/* CTA Buttons */}
            {!loading && (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '400ms' }}>
                {user ? (
                  <>
                    <Button size="lg" className="cta-primary gap-2 group px-7 h-12 rounded-xl text-sm" asChild>
                      <Link to="/write">
                        <PenLine className="h-4 w-4" />
                        Submit Your Work
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                    <Button variant="outline" size="lg" className="cta-secondary gap-2 px-7 h-12 rounded-xl text-sm" asChild>
                      <Link to="/feed">
                        <BookOpen className="h-4 w-4" />
                        Browse Archive
                      </Link>
                    </Button>
                  </>
                ) : (
                  <>
                    <Button size="lg" className="cta-primary gap-2 group px-7 h-12 rounded-xl text-sm" asChild>
                      <Link to="/auth?mode=signup">
                        Submit Your Work
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                    <Button variant="outline" size="lg" className="cta-secondary gap-2 px-7 h-12 rounded-xl text-sm" asChild>
                      <Link to="/feed">
                        <BookOpen className="h-4 w-4" />
                        Browse Archive
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            )}

            {/* Featured Piece of the Day Spotlight */}
            {poemOfDay && (
              <div className="w-full max-w-2xl mx-auto mt-14 animate-fade-up" style={{ animationDelay: '500ms' }}>
                <Link
                  to={`/post/${poemOfDay.id}`}
                  className="card block text-left bg-card/75 backdrop-blur-md border border-primary/25 hover:border-primary/50 shadow-elevated transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="card-body p-6 sm:p-7 gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="badge badge-sm h-6 px-3 gap-1.5 bg-primary/15 text-primary border border-primary/30 text-[10px] font-semibold uppercase tracking-widest">
                        <Feather className="h-3 w-3" />
                        Featured Selection
                      </span>
                      <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-primary/70" />
                        {poemOfDay.category.replace(/_/g, ' ')}
                      </span>
                    </div>

                    <div className="flex items-start gap-3 pt-1">
                      <Quote className="h-5 w-5 text-primary/50 shrink-0 mt-1" />
                      <div className="space-y-1.5 min-w-0">
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-foreground group-hover:text-primary transition-colors leading-tight">
                          {poemOfDay.title}
                        </h3>
                        {poemPreview && (
                          <p className="font-serif italic text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                            “{poemPreview}{poemPreview.length >= 218 ? '…' : ''}”
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs text-muted-foreground">
                      <span>Written by <strong className="text-foreground font-medium">{poemOfDay.author.name}</strong></span>
                      <span className="inline-flex items-center gap-1 text-primary font-medium group-hover:translate-x-0.5 transition-transform">
                        Read Piece <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Features Section */}
        <section className="relative py-20 sm:py-24 border-t border-white/[0.06]">
          <div className="container relative mx-auto px-4 z-10">
            <div className="grid sm:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
              {/* Feature 1 */}
              <div className="landing-feature-card" data-aos="fade-up" data-aos-delay="0">
                <div className="landing-feature-icon">
                  <PenLine className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                  Authentic & Human-Written
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Strict zero-AI-writing policy. Every submission undergoes human attestation and editorial review.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="landing-feature-card" data-aos="fade-up" data-aos-delay="120">
                <div className="landing-feature-icon">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                  Editorial Mentorship
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Receive feedback and curation from core team members. Selected pieces are featured in our podcast and Substack.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="landing-feature-card" data-aos="fade-up" data-aos-delay="240">
                <div className="landing-feature-icon">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                  The Road Which Is Taken
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our community podcast on Spotify where editors and guest casting voices perform readings of accepted spoken-word scripts and poetry.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Scrollama Scrollytelling Chapter Section */}
        <section className="relative py-20 sm:py-28 border-t border-white/[0.06] bg-card-alt/30">
          <div className="container relative mx-auto px-4 z-10">
            <SanctuaryStory />
          </div>
        </section>

        {/* Our Impact Section */}
        <section className="relative py-20 border-t border-white/[0.06] bg-card-alt/40">
          <div className="container relative mx-auto px-4 z-10">
            <div className="text-center mb-12" data-aos="fade-up">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/80 block mb-2">Community Pulse</span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-foreground mb-3">Our Impact</h2>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">
                A growing circle of creative individuals working together to celebrate the spoken and written word.
              </p>
            </div>
            <div data-aos="fade-up" data-aos-delay="100">
              <OurImpact />
            </div>
          </div>
        </section>

        {/* Substack Feed Section */}
        <section className="relative py-20 border-t border-white/[0.06]">
          <div className="container relative mx-auto px-4 z-10">
            <div className="text-center mb-12" data-aos="fade-up">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/80 block mb-2">Weekly Dispatch</span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-foreground mb-3">From the Substack</h2>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">
                Dive deeper with weekly essays, member highlights, and featured prompts.
              </p>
            </div>
            <div data-aos="fade-up" data-aos-delay="100">
              <SubstackFeed />
            </div>
          </div>
        </section>

        {/* Instagram Highlights Section */}
        <section className="relative py-20 border-t border-white/[0.06] bg-card-alt/40">
          <div className="container relative mx-auto px-4 z-10">
            <div className="text-center mb-12" data-aos="fade-up">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/80 block mb-2">Visual Verses</span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-foreground mb-3">Curated Highlights</h2>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">
                Artistic verses, quotes, and visual reels from our active Instagram feed.
              </p>
            </div>
            <div data-aos="fade-up" data-aos-delay="100">
              <InstagramGallery />
            </div>
          </div>
        </section>

      </div>
    </Layout>
  );
}
