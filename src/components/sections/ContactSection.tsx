import { useEffect, useId, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { MapPin, Phone, Mail, Clock, ExternalLink, MessageCircle, Navigation } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { CLUB_INFO, getWhatsAppUrl } from '../../data/clubInfo';
import { trackEvent } from '../../lib/analytics';

const INTEREST_OPTIONS = [
  'Ofertă 7 zile Experience (59 RON)',
  'Ofertă 14 zile Experience (119 RON)',
  'Abonament Fitness (179 RON / lună)',
  'Clase de Grup (8 / 12 ședințe sau Full Access)',
  'Clase de Grup + Fitness',
  'Ofertă Elevi și Studenți (149 RON / lună)',
  'Ofertă Family (149 RON / lună)',
  'Personal Training & Kinetoterapie (Ionuț Cocoș)',
  'Altă întrebare',
];

interface ContactSectionProps {
  hideHeader?: boolean;
}

export default function ContactSection({ hideHeader = false }: ContactSectionProps) {
  const [searchParams] = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const titleRef = useScrollAnimation<HTMLDivElement>();

  const formId = useId();
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const planParam = searchParams.get('plan') || searchParams.get('clasa');
    if (planParam) {
      setSelectedPlan(planParam);
    }
  }, [searchParams]);

  const validateField = (field: 'from_name' | 'from_email' | 'message', value: string): string => {
    const trimmed = value.trim();
    if (field === 'from_name') {
      return trimmed.length < 2 ? 'Introdu numele tău (minim 2 caractere).' : '';
    }
    if (field === 'from_email') {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
        ? ''
        : 'Introdu o adresă de email validă.';
    }
    if (field === 'message') {
      return trimmed.length < 5 ? 'Scrie un mesaj scurt (minim 5 caractere).' : '';
    }
    return '';
  };

  const handleBlur = (field: 'from_name' | 'from_email' | 'message', value: string) => {
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const clearError = (field: string) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current || loading) return;

    const formData = new FormData(formRef.current);
    const name = String(formData.get('from_name') || '');
    const email = String(formData.get('from_email') || '');
    const phone = String(formData.get('phone') || '');
    const plan = String(formData.get('interest') || '');
    const rawMessage = String(formData.get('message') || '');

    const nextErrors = {
      from_name: validateField('from_name', name),
      from_email: validateField('from_email', email),
      message: validateField('message', rawMessage),
    };
    setErrors(nextErrors);

    if (nextErrors.from_name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.from_email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    const composedMessage = plan ? `[Interes: ${plan}]\n\n${rawMessage.trim()}` : rawMessage.trim();

    setLoading(true);
    setStatusMessage('');
    try {
      const res = await fetch('/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          from_name: name.trim(),
          from_email: email.trim(),
          phone: phone.trim(),
          message: composedMessage,
        }).toString(),
      });
      const json = await res.json();
      if (!res.ok || json.error) throw new Error(json.error || 'Trimiterea a eșuat.');

      trackEvent('contact_form_submit', { interest: plan || 'general' });
      toast.success('Mesaj trimis cu succes! Te vom contacta în curând.');
      setStatusMessage('Mesajul a fost trimis cu succes. Îți răspundem în cel mai scurt timp.');
      formRef.current.reset();
      setSelectedPlan('');
      setErrors({});
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Eroare la trimitere. Încearcă din nou sau scrie-ne pe WhatsApp.';
      toast.error(errMsg);
      setStatusMessage(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full bg-surface-2 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/45 text-base focus:outline-none focus:border-gold transition-colors min-h-[48px]';

  return (
    <section id="contact" className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {!hideHeader && (
          <div ref={titleRef} className="text-center mb-12 max-w-2xl mx-auto">
            <span className="text-gold text-sm font-bold uppercase tracking-widest">
              Contactează-ne
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mt-2">
              Hai la <span className="text-gold">FightClub</span>
            </h2>
            <p className="text-white/75 text-base mt-3 leading-relaxed">
              Scrie-ne pe WhatsApp pentru răspuns rapid, sună-ne sau completează formularul de mai jos.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-dark/60 border border-emerald-500/30 rounded-2xl p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  Cel mai rapid răspuns
                </p>
                <p className="text-white font-semibold text-sm mt-0.5">
                  Ai o întrebare despre clase sau abonamente?
                </p>
              </div>
              <a
                href={getWhatsAppUrl(
                  selectedPlan
                    ? `Bună! Vreau detalii despre: ${selectedPlan}.`
                    : undefined,
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'contact_section' })}
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-5 py-3 rounded-xl transition-colors shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Scrie pe WhatsApp</span>
              </a>
            </div>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              aria-label="Formular de contact FightClub Galați"
              className="space-y-5"
            >
              <div>
                <label htmlFor={`${formId}-name`} className="block text-white text-sm font-semibold mb-1.5">
                  Nume complet <span className="text-gold" aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id={`${formId}-name`}
                  type="text"
                  name="from_name"
                  autoComplete="name"
                  placeholder="Ex: Maria Popescu"
                  className={inputClass}
                  aria-invalid={Boolean(errors.from_name)}
                  aria-describedby={errors.from_name ? `${formId}-name-err` : undefined}
                  onBlur={(e) => handleBlur('from_name', e.target.value)}
                  onChange={() => clearError('from_name')}
                  required
                />
                {errors.from_name && (
                  <p id={`${formId}-name-err`} className="text-red-400 text-xs mt-1.5">
                    {errors.from_name}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`${formId}-email`} className="block text-white text-sm font-semibold mb-1.5">
                    Email <span className="text-gold" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={emailRef}
                    id={`${formId}-email`}
                    type="email"
                    name="from_email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="nume@exemplu.ro"
                    className={inputClass}
                    aria-invalid={Boolean(errors.from_email)}
                    aria-describedby={errors.from_email ? `${formId}-email-err` : undefined}
                    onBlur={(e) => handleBlur('from_email', e.target.value)}
                    onChange={() => clearError('from_email')}
                    required
                  />
                  {errors.from_email && (
                    <p id={`${formId}-email-err`} className="text-red-400 text-xs mt-1.5">
                      {errors.from_email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor={`${formId}-phone`} className="block text-white text-sm font-semibold mb-1.5">
                    Telefon (opțional)
                  </label>
                  <input
                    id={`${formId}-phone`}
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="07xx xxx xxx"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor={`${formId}-interest`} className="block text-white text-sm font-semibold mb-1.5">
                  Ce te interesează? (opțional)
                </label>
                <select
                  id={`${formId}-interest`}
                  name="interest"
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                  className={inputClass}
                >
                  <option value="">Alege o opțiune...</option>
                  {selectedPlan && !INTEREST_OPTIONS.includes(selectedPlan) && (
                    <option value={selectedPlan}>{selectedPlan}</option>
                  )}
                  {INTEREST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor={`${formId}-msg`} className="block text-white text-sm font-semibold mb-1.5">
                  Mesajul tău <span className="text-gold" aria-hidden="true">*</span>
                </label>
                <textarea
                  ref={messageRef}
                  id={`${formId}-msg`}
                  name="message"
                  placeholder="Spune-ne obiectivul tău sau întrebarea pe care o ai..."
                  rows={4}
                  className={`${inputClass} resize-y`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? `${formId}-msg-err` : undefined}
                  onBlur={(e) => handleBlur('message', e.target.value)}
                  onChange={() => clearError('message')}
                  required
                />
                {errors.message && (
                  <p id={`${formId}-msg-err`} className="text-red-400 text-xs mt-1.5">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gold text-dark font-bold py-3.5 rounded-xl hover:bg-gold-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed min-h-[48px]"
              >
                {loading ? 'Se trimite...' : 'Trimite Mesaj'}
              </button>

              <p role="status" aria-live="polite" className="text-xs text-white/80 min-h-[1rem]">
                {statusMessage}
              </p>
            </form>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-dark/50 rounded-2xl p-5 border border-white/10">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-white text-xs font-bold uppercase tracking-wider">Adresă</p>
                  <p className="text-white/80 text-sm mt-0.5">{CLUB_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-white text-xs font-bold uppercase tracking-wider">Telefon</p>
                  <a
                    href={CLUB_INFO.phoneHref}
                    onClick={() => trackEvent('phone_click', { location: 'contact_section' })}
                    className="text-white/80 hover:text-gold text-sm mt-0.5 block transition-colors"
                  >
                    {CLUB_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-white text-xs font-bold uppercase tracking-wider">Email</p>
                  <a
                    href={`mailto:${CLUB_INFO.email}`}
                    className="text-white/80 hover:text-gold text-sm mt-0.5 block transition-colors break-all"
                  >
                    {CLUB_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-white text-xs font-bold uppercase tracking-wider">Program Fitness</p>
                  <p className="text-white/80 text-sm mt-0.5">{CLUB_INFO.hoursSummary}</p>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-white/10 h-64 lg:h-80 bg-dark">
              <iframe
                src={CLUB_INFO.maps.embedUrl}
                width="100%"
                height="100%"
                className="w-full h-full block border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Locația FightClub Galați — Strada Saturn 34"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={CLUB_INFO.maps.placeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-dark hover:bg-surface-2 border border-white/15 hover:border-gold/50 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>Deschide în Google Maps</span>
              </a>
              <a
                href={CLUB_INFO.maps.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-dark hover:bg-surface-2 border border-white/15 hover:border-gold/50 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
              >
                <Navigation className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>Navighează cu Waze</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
