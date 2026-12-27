import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  ExternalLink,
} from 'lucide-react';
import { BRAND_INFO, SERVICES, WASH_TIERS } from '../data/services';

interface VisitSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

const ALL_SERVICE_OPTIONS = [
  ...WASH_TIERS.map((t) => `${t.name} Car Wash`),
  ...SERVICES.map((s) => s.name),
];

export function VisitSection({
  selectedService,
  onServiceChange,
}: VisitSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (!cleanedName) {
      setError('Please enter your name so we can address your inquiry.');
      return;
    }

    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    [
      `Hi Auto Brews! I'd like to book an inquiry.`,
      name.trim() ? `Name: ${name.trim()}` : '',
      phone.trim() ? `Phone: ${phone.trim()}` : '',
      vehicle.trim() ? `Vehicle: ${vehicle.trim()}` : '',
      selectedService ? `Service: ${selectedService}` : '',
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  );

  const whatsappHref = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section
      id="visit"
      className="bg-[#101014] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Studio Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#F5D012]">
              Visit Auto Brews
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight text-white text-balance">
              Drop in for a wash, stay for a brew.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              Reach us directly by phone or WhatsApp to check bay availability
              for car washes, detailing sessions, ceramic coatings, or PPF
              consultations.
            </p>

            <div className="mt-10 space-y-6 border-t border-white/10 pt-8">
              <div className="flex items-start gap-3.5">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#F5D012]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-zinc-400">
                    Studio Phone
                  </p>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="mt-1 block font-display text-xl font-semibold text-white hover:text-[#F5D012] transition-colors tabular-nums"
                  >
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#F5D012]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-zinc-400">
                    Studio Address
                  </p>
                  <p className="mt-1 text-base font-medium text-white">
                    {BRAND_INFO.address}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-[#F5D012] transition-colors cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#F5D012]" aria-hidden="true" />
                          <span>Address copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy address</span>
                        </>
                      )}
                    </button>

                    <a
                      href={BRAND_INFO.mapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-[#F5D012] transition-colors"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-white/5 border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:border-[#F5D012] hover:text-[#F5D012] whitespace-nowrap transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Studio
              </a>
              <a
                href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-white/5 border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:border-[#F5D012] hover:text-[#F5D012] whitespace-nowrap transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Right: Validated Inquiry Builder */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-white/10 bg-[#15151A] p-7 sm:p-9">
              <h3 className="font-display text-2xl font-semibold text-white">
                Request a Slot or Quote
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">
                Prepare your vehicle and service details to send directly to our
                studio on WhatsApp or by phone.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-md border border-[#F5D012]/40 bg-[#1D1D24] p-6">
                  <p className="font-display text-xl font-semibold text-white">
                    Inquiry ready to send
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    Thank you, <span className="text-white font-medium">{name.trim()}</span>. Your request for{' '}
                    <span className="text-[#F5D012] font-medium">
                      {selectedService || 'Auto Brews detailing'}
                    </span>{' '}
                    is ready. Send it directly on WhatsApp or call us to confirm
                    a bay time.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#F5D012] px-5 py-2.5 text-sm font-semibold text-[#0B0B0D] hover:bg-[#E5C10B] whitespace-nowrap transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send on WhatsApp
                    </a>
                    <a
                      href={BRAND_INFO.phoneHref}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:border-[#F5D012] whitespace-nowrap transition-colors"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call {BRAND_INFO.phoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex min-h-[44px] items-center px-3 text-sm font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Karthik Raman"
                        className="mt-1.5 w-full min-h-[44px] rounded-md border border-white/15 bg-[#0E0E12] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F5D012] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Phone Number
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 w-full min-h-[44px] rounded-md border border-white/15 bg-[#0E0E12] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F5D012] focus:outline-none transition-colors tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-vehicle"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Car Make &amp; Model
                      </label>
                      <input
                        id="inquiry-vehicle"
                        type="text"
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                        placeholder="e.g. Hyundai Creta / VW Virtus"
                        className="mt-1.5 w-full min-h-[44px] rounded-md border border-white/15 bg-[#0E0E12] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F5D012] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-service"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Service of Interest
                      </label>
                      <select
                        id="inquiry-service"
                        value={selectedService}
                        onChange={(e) => onServiceChange(e.target.value)}
                        className="mt-1.5 w-full min-h-[44px] rounded-md border border-white/15 bg-[#0E0E12] px-3.5 py-2.5 text-sm text-white focus:border-[#F5D012] focus:outline-none transition-colors"
                      >
                        {ALL_SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-notes"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Additional Notes (optional)
                    </label>
                    <textarea
                      id="inquiry-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Preferred day, under-chassis check, paint condition, or interior requests..."
                      className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0E0E12] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F5D012] focus:outline-none transition-colors"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-[#F5D012]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#F5D012] px-6 py-3 text-sm font-semibold text-[#0B0B0D] hover:bg-[#E5C10B] whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D012]"
                    >
                      Prepare Inquiry
                    </button>
                    <span className="text-xs text-zinc-400">
                      No online payment required. Confirm directly with the studio.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
