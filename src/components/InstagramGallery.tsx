import { useEffect, useState } from 'react';
import { Loader2, Instagram, ArrowUpRight } from 'lucide-react';

interface IGHighlight {
  id: string;
  imageUrl: string;
  caption: string | null;
  linkUrl: string;
}

export function InstagramGallery() {
  const [highlights, setHighlights] = useState<IGHighlight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInstagram() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/content/instagram`);
        const data = await res.json();
        if (res.ok) {
          setHighlights(data.highlights || []);
        }
      } catch (err) {
        console.error('Error fetching Instagram highlights:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchInstagram();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-10">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (highlights.length === 0) {
    return null;
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {highlights.slice(0, 9).map((hl, index) => (
          <a
            key={hl.id}
            href={hl.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card relative group block rounded-2xl overflow-hidden border border-white/[0.07] bg-card/55 aspect-square hover:border-primary/35 shadow-subtle hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Curated Post Image */}
            {hl.imageUrl && (
              <img
                src={hl.imageUrl}
                alt={hl.caption || 'Instagram Post'}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-50 group-hover:opacity-75"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            )}

            {/* Subtle gradient backdrop to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-transparent z-10 opacity-85 group-hover:opacity-90 transition-opacity" />

            {/* Fallback pattern when image is loading or missing */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-950/15 via-background to-rose-950/15 flex items-center justify-center opacity-40">
              <Instagram className="h-10 w-10 text-muted-foreground/20" />
            </div>

            {/* Curated Post Details overlay */}
            <div className="absolute inset-x-0 bottom-0 p-5 z-20 flex flex-col justify-end gap-3 h-full">
              <div className="flex items-center justify-between text-xs text-primary font-semibold tracking-wider uppercase">
                <span className="badge badge-sm h-6 px-2.5 bg-background/60 backdrop-blur-md border border-primary/25 text-primary flex items-center gap-1.5">
                  <Instagram className="h-3 w-3" />
                  @the_midnight_quilll
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              {hl.caption && (
                <p className="text-sm text-foreground line-clamp-3 leading-relaxed font-display text-base font-medium">
                  {hl.caption}
                </p>
              )}
            </div>
          </a>
        ))}
      </div>

      <div className="flex justify-center pt-2">
        <a
          href="https://www.instagram.com/the_midnight_quilll/"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-secondary inline-flex items-center gap-2 text-sm px-5 py-2.5 rounded-xl"
        >
          <Instagram className="h-4 w-4 text-pink-400" />
          View More on Instagram
        </a>
      </div>
    </div>
  );
}
export default InstagramGallery;
