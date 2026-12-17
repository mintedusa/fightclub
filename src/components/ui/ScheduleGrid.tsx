import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, MessageCircle } from 'lucide-react';
import {
  scheduleClasses,
  scheduleEntries,
  categoryColors,
  activeCategoryColors,
  type ScheduleClass,
} from '../../data/schedule';
import { getClassById } from '../../data/classes';
import { getWhatsAppUrl } from '../../data/clubInfo';
import { trackEvent } from '../../lib/analytics';
import NativeDialog from './NativeDialog';
import type { DayKey, ScheduleEntry } from '../../types';

const DAYS: { key: DayKey; label: string; short: string }[] = [
  { key: 'luni', label: 'Luni', short: 'L' },
  { key: 'marti', label: 'Marți', short: 'M' },
  { key: 'miercuri', label: 'Miercuri', short: 'Mi' },
  { key: 'joi', label: 'Joi', short: 'J' },
  { key: 'vineri', label: 'Vineri', short: 'V' },
  { key: 'sambata', label: 'Sâmbătă', short: 'S' },
  { key: 'duminica', label: 'Duminică', short: 'D' },
];

const DAY_LABEL_MAP = Object.fromEntries(DAYS.map((d) => [d.key, d.label])) as Record<DayKey, string>;
const classMap = Object.fromEntries(scheduleClasses.map((c) => [c.id, c]));
const activeSlots = [...new Set(scheduleEntries.map((e) => e.startTime))].sort();

const JS_DAY_TO_KEY: Record<number, DayKey> = {
  0: 'duminica',
  1: 'luni',
  2: 'marti',
  3: 'miercuri',
  4: 'joi',
  5: 'vineri',
  6: 'sambata',
};

function getSlotLabel(time: string): string {
  if (time === '16:30') return 'Începători';
  if (time === '08:30') return 'Toate nivelele';
  return 'Intermediar / Avansați';
}

interface SelectedSlot {
  entry: ScheduleEntry;
  scheduleClass: ScheduleClass;
}

export default function ScheduleGrid() {
  const [activeDay, setActiveDay] = useState<DayKey>('luni');
  const [todayKey, setTodayKey] = useState<DayKey>('luni');
  const [selected, setSelected] = useState<SelectedSlot | null>(null);

  useEffect(() => {
    const today = JS_DAY_TO_KEY[new Date().getDay()];
    setTodayKey(today);
    setActiveDay(today);
  }, []);

  const todayClasses = scheduleEntries
    .filter((e) => e.day === todayKey)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const selectedGymClass = selected ? getClassById(selected.scheduleClass.classSlug) : undefined;

  return (
    <div className="space-y-8">
      {/* Today's schedule highlight */}
      <div className="bg-dark border border-white/10 rounded-2xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <p className="text-gold text-xs font-bold uppercase tracking-widest">
              Astăzi ({DAY_LABEL_MAP[todayKey]})
            </p>
            <h3 className="text-white text-lg font-bold mt-0.5">
              {todayClasses.length > 0
                ? 'Clase programate azi — apasă pe o oră pentru detalii'
                : 'Duminică nu sunt clase de grup (zona de fitness este deschisă 08:00–20:00)'}
            </h3>
          </div>
          <Link
            to="/experience"
            className="text-gold text-xs font-semibold hover:underline shrink-0"
          >
            Prima dată? Încearcă 7 zile (59 RON) →
          </Link>
        </div>

        {todayClasses.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {todayClasses.map((entry) => {
              const cls = classMap[entry.classId];
              if (!cls) return null;
              return (
                <button
                  key={`today-${entry.classId}-${entry.startTime}`}
                  type="button"
                  onClick={() => setSelected({ entry, scheduleClass: cls })}
                  className="text-left bg-surface hover:bg-surface-2 border border-white/10 hover:border-gold/50 rounded-xl p-3.5 transition-colors"
                >
                  <p className="text-gold text-xs font-bold">
                    {entry.startTime}–{entry.endTime}
                  </p>
                  <p className="text-white font-bold text-sm mt-0.5">{cls.title}</p>
                  <p className="text-white/65 text-[11px] mt-1">{getSlotLabel(entry.startTime)}</p>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Desktop grid */}
      <div className="hidden md:block overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full border-collapse">
          <caption className="visually-hidden">
            Orarul săptămânal al claselor de grup FightClub Galați
          </caption>
          <thead>
            <tr className="bg-surface border-b border-white/10">
              <th scope="col" className="w-28 py-3.5 text-xs font-bold text-white/60 text-center">
                Ora
              </th>
              {DAYS.map((day) => (
                <th
                  key={day.key}
                  scope="col"
                  className={`py-3.5 text-xs font-bold text-center ${
                    day.key === todayKey ? 'text-gold' : 'text-white/80'
                  }`}
                >
                  {day.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activeSlots.map((slot, rowIdx) => {
              const sampleEntry = scheduleEntries.find((e) => e.startTime === slot);
              const endTime = sampleEntry?.endTime ?? '';

              return (
                <tr
                  key={slot}
                  className={`border-b border-white/5 ${rowIdx % 2 === 0 ? 'bg-dark' : 'bg-surface/30'}`}
                >
                  <th scope="row" className="py-4 px-2 text-center font-normal">
                    <span className="text-xs font-bold text-gold block">{slot}</span>
                    {endTime && (
                      <span className="text-[11px] text-white/60 block">–{endTime}</span>
                    )}
                    <span
                      className={`text-[10px] font-semibold mt-1 inline-block ${
                        slot === '16:30' ? 'text-emerald-400' : 'text-white/55'
                      }`}
                    >
                      {slot === '16:30' ? 'Începători' : slot === '08:30' ? 'Toate niv.' : 'Avansați'}
                    </span>
                  </th>

                  {DAYS.map((day) => {
                    const isSunday = day.key === 'duminica';
                    const entry = scheduleEntries.find(
                      (e) => e.day === day.key && e.startTime === slot,
                    );
                    const cls = entry ? classMap[entry.classId] : null;
                    const color = cls ? categoryColors[cls.category] : null;

                    return (
                      <td key={day.key} className="py-2 px-1.5 align-middle">
                        {isSunday ? (
                          rowIdx === Math.floor(activeSlots.length / 2) ? (
                            <div className="text-center text-white/50 text-xs font-medium px-1">
                              Fără clase
                            </div>
                          ) : null
                        ) : cls && color && entry ? (
                          <button
                            type="button"
                            onClick={() => setSelected({ entry, scheduleClass: cls })}
                            className="w-full text-left rounded-lg px-2.5 py-2.5 transition-transform hover:scale-[1.02] focus-visible:outline-gold"
                            style={{ backgroundColor: color + 'CC' }}
                          >
                            <span className="block text-white text-xs font-bold leading-tight">
                              {cls.title}
                            </span>
                            <span className="block text-white/85 text-[11px] mt-0.5">
                              {entry.startTime}–{entry.endTime}
                            </span>
                          </button>
                        ) : null}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile: day tabs */}
      <div className="md:hidden">
        <div className="flex gap-1.5 mb-4 flex-wrap" role="tablist" aria-label="Zilele săptămânii">
          {DAYS.map((day) => (
            <button
              key={day.key}
              type="button"
              role="tab"
              aria-selected={activeDay === day.key}
              onClick={() => setActiveDay(day.key)}
              className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-colors ${
                activeDay === day.key
                  ? 'bg-gold text-dark'
                  : 'bg-dark text-white/75 hover:text-white border border-white/10'
              }`}
            >
              {day.short}
            </button>
          ))}
        </div>

        {activeDay === 'duminica' ? (
          <div className="text-center text-white/75 py-10 px-4 rounded-xl bg-dark border border-white/10 text-sm">
            Duminică nu sunt clase de grup. Zona de fitness este deschisă între 08:00 și 20:00.
          </div>
        ) : (
          <MobileDayList
            day={activeDay}
            onSelect={(entry, scheduleClass) => setSelected({ entry, scheduleClass })}
          />
        )}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs text-white/75">
        <div className="flex flex-wrap gap-4">
          {Object.entries(activeCategoryColors).map(([category, color]) => (
            <div key={category} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: color }} />
              <span>{category}</span>
            </div>
          ))}
        </div>
        <p>
          Clasele de la <strong className="text-emerald-400">16:30</strong> sunt dedicate începătorilor.
          Zona de fitness este deschisă zilnic (L–V 06:00–22:00, S–D 08:00–20:00).
        </p>
      </div>

      {/* Interactive Native Dialog for class slot details */}
      <NativeDialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        labelledBy="schedule-dialog-title"
      >
        {selected && (
          <div className="space-y-4">
            <p className="text-gold text-xs font-bold uppercase tracking-widest">
              {DAY_LABEL_MAP[selected.entry.day]} · {selected.entry.startTime}–{selected.entry.endTime}
            </p>
            <h2 id="schedule-dialog-title" className="text-3xl font-black text-white">
              {selected.scheduleClass.title}
            </h2>
            <div className="flex items-center gap-3 text-sm text-white/75">
              <Clock className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
              <span>
                {selected.scheduleClass.category} · {getSlotLabel(selected.entry.startTime)}
              </span>
            </div>
            {selectedGymClass && (
              <>
                <p className="text-white/80 text-sm leading-relaxed">
                  {selectedGymClass.description}
                </p>
                <div className="bg-dark/60 rounded-xl p-4 border border-white/10">
                  <p className="text-white text-xs font-bold uppercase tracking-wider mb-2">
                    Ce să aduci cu tine
                  </p>
                  <p className="text-white/75 text-sm">
                    {selectedGymClass.whatToBring.join(' · ')}
                  </p>
                </div>
              </>
            )}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={getWhatsAppUrl(
                  `Bună! Aș dori să particip la clasa ${selected.scheduleClass.title} (${DAY_LABEL_MAP[selected.entry.day]} ${selected.entry.startTime}).`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', {
                    location: 'schedule_dialog',
                    class_name: selected.scheduleClass.title,
                  })
                }
                className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 bg-gold text-dark font-bold text-sm px-5 py-3 rounded-xl hover:bg-gold-dark transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Rezervă / Întreabă</span>
              </a>
              <Link
                to={`/clase/${selected.scheduleClass.classSlug}`}
                onClick={() => setSelected(null)}
                className="inline-flex items-center justify-center gap-1.5 border border-white/20 hover:border-gold text-white hover:text-gold font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <span>Detalii clasă</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </NativeDialog>
    </div>
  );
}

function MobileDayList({
  day,
  onSelect,
}: {
  day: DayKey;
  onSelect: (entry: ScheduleEntry, scheduleClass: ScheduleClass) => void;
}) {
  const dayEntries = scheduleEntries
    .filter((e) => e.day === day)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  if (dayEntries.length === 0) {
    return <div className="text-center text-white/70 py-10">Nicio clasă programată</div>;
  }

  return (
    <div className="space-y-3">
      {dayEntries.map((entry) => {
        const cls = classMap[entry.classId];
        if (!cls) return null;
        const color = categoryColors[cls.category] ?? '#F5C518';
        return (
          <button
            key={`${entry.day}-${entry.classId}-${entry.startTime}`}
            type="button"
            onClick={() => onSelect(entry, cls)}
            className="w-full text-left flex items-center justify-between gap-3 p-4 rounded-xl bg-dark border border-white/10"
            style={{ borderLeft: `4px solid ${color}` }}
          >
            <div>
              <p className="text-white font-bold">{cls.title}</p>
              <p className="text-white/75 text-sm">
                {entry.startTime} – {entry.endTime} · {getSlotLabel(entry.startTime)}
              </p>
            </div>
            <span className="text-gold text-xs font-semibold shrink-0">Detalii →</span>
          </button>
        );
      })}
    </div>
  );
}
