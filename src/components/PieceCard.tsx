import { Link, useNavigate } from 'react-router-dom';
import { Feather, BookOpen, BookMarked, ArrowUpRight, Award, Clock } from 'lucide-react';

export interface PieceCardProps {
  piece: {
    id: string;
    title: string;
    excerpt: string | null;
    body?: string;
    category: 'POETRY' | 'PROSE' | 'SPOKEN_WORD_SCRIPT' | 'ESSAY' | 'OTHER' | string;
    publishedAt: string;
    score?: string | null;
    author: {
      id: string;
      name: string;
      avatarUrl: string | null;
    };
    tags?: {
      tag: {
        name: string;
      };
    }[];
  };
  index?: number;
}

export function PieceCard({ piece, index = 0 }: PieceCardProps) {
  const navigate = useNavigate();

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Pending';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getReadingTime = (htmlBody?: string) => {
    if (!htmlBody) return null;
    const text = htmlBody.replace(/<[^>]*>/g, ' ').trim();
    if (!text) return null;
    const words = text.split(/\s+/).length;
    const mins = Math.max(1, Math.ceil(words / 180));
    return `${mins} min read`;
  };

  const getCategoryMeta = (category: string) => {
    switch (category) {
      case 'POETRY':
        return {
          icon: <Feather className="h-3 w-3 text-rose-400" />,
          pill: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
          bar: 'from-rose-400/60 via-rose-400/20 to-transparent',
        };
      case 'PROSE':
        return {
          icon: <BookOpen className="h-3 w-3 text-amber-400" />,
          pill: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
          bar: 'from-amber-400/60 via-amber-400/20 to-transparent',
        };
      case 'SPOKEN_WORD_SCRIPT':
        return {
          icon: <BookMarked className="h-3 w-3 text-primary" />,
          pill: 'bg-primary/10 text-primary border-primary/25',
          bar: 'from-primary/60 via-primary/20 to-transparent',
        };
      default:
        return {
          icon: <BookOpen className="h-3 w-3 text-indigo-300" />,
          pill: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
          bar: 'from-indigo-400/60 via-indigo-400/20 to-transparent',
        };
    }
  };

  const catMeta = getCategoryMeta(piece.category);
  const readingTime = getReadingTime(piece.body);

  return (
    <div
      onClick={() => navigate(`/post/${piece.id}`)}
      className="group block animate-fade-up cursor-pointer"
      style={{ animationDelay: `${index * 35}ms` }}
    >
      <article className="card relative overflow-hidden bg-card/75 backdrop-blur-md border border-white/[0.07] hover:border-primary/35 shadow-subtle hover:shadow-elevated transition-all duration-300 hover:-translate-y-0.5">
        {/* Subtle category accent hairline */}
        <div className={`h-[2px] w-full bg-gradient-to-r ${catMeta.bar} opacity-60 group-hover:opacity-100 transition-opacity`} />

        <div className="card-body p-6 gap-3">
          {/* Meta Category & Score Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`badge badge-sm h-6 px-2.5 gap-1.5 text-[10px] font-semibold uppercase tracking-wider border ${catMeta.pill}`}>
                {catMeta.icon}
                <span>{piece.category.replace(/_/g, ' ')}</span>
              </span>

              {piece.score && (
                <span className={`badge badge-sm h-6 px-2.5 gap-1 text-[10px] font-bold uppercase tracking-wider border ${
                  piece.score === 'MASTERWORK'
                    ? 'bg-amber-500/15 text-amber-300 border-amber-400/30'
                    : piece.score === 'FEATURED_STANDARD'
                    ? 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30'
                    : 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                }`}>
                  <Award className="h-3 w-3" />
                  {piece.score.replace(/_/g, ' ')}
                </span>
              )}
            </div>

            {readingTime && (
              <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground/80">
                <Clock className="h-3 w-3" />
                {readingTime}
              </span>
            )}
          </div>

          {/* Title */}
          <h2 className="font-display text-2xl sm:text-[1.65rem] font-semibold text-foreground group-hover:text-primary transition-colors leading-snug tracking-tight">
            {piece.title}
          </h2>

          {/* Excerpt */}
          {piece.excerpt && (
            <p className="font-serif text-muted-foreground text-sm leading-relaxed line-clamp-3 italic border-l-2 border-primary/25 pl-3.5 my-0.5">
              “{piece.excerpt}”
            </p>
          )}

          {/* Tag list */}
          {piece.tags && piece.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {piece.tags.map((pt) => (
                <span
                  key={pt.tag.name}
                  className="badge badge-ghost badge-sm text-[11px] bg-white/[0.04] border border-white/[0.08] text-muted-foreground hover:text-foreground"
                >
                  #{pt.tag.name}
                </span>
              ))}
            </div>
          )}

          {/* Bottom Row: Author & Date */}
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 mt-1 border-t border-white/[0.06]">
            <div
              className="flex items-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              <Link
                to={`/author/${piece.author.id}`}
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-secondary ring-1 ring-white/10 flex items-center justify-center overflow-hidden">
                  {piece.author.avatarUrl ? (
                    <img
                      src={piece.author.avatarUrl}
                      alt=""
                      className="w-6 h-6 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="text-[10px] font-bold text-primary">
                      {piece.author.name.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <span className="font-medium">By {piece.author.name}</span>
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-muted-foreground/75">{formatDate(piece.publishedAt)}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-primary opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
