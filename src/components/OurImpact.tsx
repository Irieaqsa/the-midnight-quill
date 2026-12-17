import { Heart, Users, Headphones, BookOpen } from 'lucide-react';

export function OurImpact() {
  const stats = [
    {
      value: '29',
      label: 'Active Writers',
      icon: Users,
      color: 'text-primary',
      bg: 'bg-primary/10 border-primary/20'
    },
    {
      value: '1',
      label: 'Podcast Season',
      icon: Headphones,
      color: 'text-pink-400',
      bg: 'bg-pink-400/10 border-pink-400/20'
    },
    {
      value: '20+',
      label: 'Published Works',
      icon: BookOpen,
      color: 'text-amber-400',
      bg: 'bg-amber-400/10 border-amber-400/20'
    },
    {
      value: '100%',
      label: 'Human Written',
      icon: Heart,
      color: 'text-emerald-400',
      bg: 'bg-emerald-400/10 border-emerald-400/20'
    }
  ];

  return (
    <div className="stats stats-vertical md:stats-horizontal w-full max-w-4xl mx-auto bg-card/65 backdrop-blur-md border border-white/[0.07] shadow-elevated rounded-2xl overflow-hidden">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="stat place-items-center py-8 px-6 border-white/[0.06] hover:bg-white/[0.02] transition-colors duration-300"
          >
            <div className={`p-3 rounded-full mb-3 border ${stat.bg} ${stat.color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div className="stat-value font-display text-4xl sm:text-5xl font-bold text-foreground mb-1">
              {stat.value}
            </div>
            <div className="stat-title text-xs font-semibold text-muted-foreground uppercase tracking-widest opacity-100">
              {stat.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}
export default OurImpact;
