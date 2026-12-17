import { useEffect, useState } from 'react';
import { Loader2, ArrowUpRight } from 'lucide-react';

interface SubstackItem {
  title: string;
  link: string;
  pubDate: string;
  excerpt: string;
  author: string;
}

export function SubstackFeed() {
  const [items, setItems] = useState<SubstackItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSubstack() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/content/substack`);
        const data = await res.json();
        if (res.ok) {
          setItems(data.items || []);
        }
      } catch (err) {
        console.error('Error fetching Substack RSS:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchSubstack();
  }, []);

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-10">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
      {items.map((item, index) => (
        <a
          key={index}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="card bg-card/75 backdrop-blur-md border border-white/[0.07] hover:border-primary/35 shadow-subtle hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 group"
        >
          <div className="card-body p-6 justify-between gap-4">
            <div className="space-y-3">
              <span className="badge badge-sm h-6 px-2.5 bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[10px] uppercase tracking-wider font-semibold">
                Substack Essay
              </span>
              <h4 className="font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2">
                {item.title}
              </h4>
              <p className="font-serif text-xs text-muted-foreground leading-relaxed line-clamp-3">
                {item.excerpt.replace(/<[^>]*>/g, '')}
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.06] pt-3 text-[11px] text-muted-foreground">
              <span className="font-medium">By {item.author}</span>
              <span className="flex items-center gap-1 group-hover:text-primary transition-colors">
                {formatDate(item.pubDate)}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}
