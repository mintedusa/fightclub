import { CLUB_ADVANTAGES } from '../../data/clubInfo';

export default function WhyFightClubSection() {
  return (
    <section id="avantaje" className="py-20 lg:py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
        <div>
          <h2 className="text-4xl sm:text-5xl leading-tight font-medium text-white leading-tight text-balance">
            Aer curat și loc să te miști
          </h2>
          <p className="text-white/75 leading-relaxed mt-4 max-w-md">
            Un studio pentru clase, o zonă separată de fitness și antrenori care îți corectează execuția.
          </p>
        </div>

        <dl className="border-y border-white/10 divide-y divide-white/10">
          {CLUB_ADVANTAGES.map((adv) => (
            <div key={adv.id} className="py-5 grid sm:grid-cols-[2fr_3fr] gap-1 sm:gap-8">
              <dt className="text-white text-lg font-medium leading-snug">{adv.title}</dt>
              <dd className="text-white/75 text-sm leading-relaxed">{adv.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
