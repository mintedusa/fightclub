import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import type { GymClass } from '../../types';

interface ClassCardProps {
  gymClass: GymClass;
}

export default function ClassCard({ gymClass }: ClassCardProps) {
  return (
    <article className="bg-surface rounded-2xl overflow-hidden border border-white/10 flex flex-col h-full group hover:border-gold/40 transition-colors">
      <div className="aspect-[16/10] overflow-hidden bg-surface-2">
        <img
          src={gymClass.image}
          alt={`${gymClass.title} — clasă ${gymClass.category} la FightClub Galați`}
          width={600}
          height={375}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-gold uppercase tracking-wider mb-1">
            {gymClass.category} · {gymClass.level}
          </p>
          <h3 className="text-white font-bold text-xl leading-tight mb-2">
            {gymClass.title}
          </h3>
          <p className="text-white/75 text-sm leading-relaxed line-clamp-2">
            {gymClass.description}
          </p>
        </div>

        <div className="space-y-3 pt-3 border-t border-white/10">
          <div className="flex items-center gap-2 text-white/75 text-xs">
            <Clock className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
            <span>{gymClass.schedule}</span>
          </div>
          <Link
            to={`/clase/${gymClass.id}`}
            className="inline-flex items-center gap-1.5 text-gold hover:text-white font-semibold text-sm transition-colors"
          >
            <span>Vezi detalii & beneficii</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
