import React from 'react';
import { ArrowLeft, ShieldCheck, MessageCircle, Mail, MapPin, Phone } from 'lucide-react';

export default function PrivacyPolicyPage({ siteStore, onBackHome }) {
  const settings = siteStore.settings || {};
  const hostWa = settings.whatsapp || '919495012345';
  const hostPhone = settings.phone || '+91 94950 12345';
  const hostEmail = settings.email || 'stay@perchbythesea.com';
  const hostAddress =
    settings.address || 'Adikadalayi Beach Road, Burnacherry, Kannur, Kerala 670007, India';

  const sections = [
    {
      title: '1. Information We Collect',
      body: 'When you inquire about a stay or submit a booking request on Perch by the Sea, we only collect the details you voluntarily share with us—such as your name, phone or WhatsApp number, email address, preferred check-in and check-out dates, room selection, and number of guests.'
    },
    {
      title: '2. How We Use Your Information',
      body: 'Your information is used strictly to confirm room availability, prepare for your arrival and Malabar breakfast preferences, coordinate local Kannur travel or airport pickup requests, and communicate important check-in details for your stay.'
    },
    {
      title: '3. Direct WhatsApp Inquiries',
      body: 'Choosing "Book on WhatsApp" or using the WhatsApp concierge opens a direct conversation with the host through WhatsApp. Any messages or booking details you send there are handled directly by the property host and are also subject to WhatsApp’s privacy policy.'
    },
    {
      title: '4. Local Browser Storage',
      body: 'This website uses your browser’s localStorage to remember your selected search dates, guest count, and host portal preferences so the page feels responsive. We do not use third-party advertising trackers or sell or rent guest data to marketers.'
    },
    {
      title: '5. Data Retention & Your Rights',
      body: 'We retain reservation inquiry details only as long as needed to manage your stay and comply with local hospitality record-keeping requirements in Kerala, India. You may request to review, update, or delete your personal contact details at any time.'
    }
  ];

  return (
    <section className="py-12 sm:py-16 bg-[#FAF7F2] min-h-[75vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-laterite transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Perch by the Sea
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-sand-300 shadow-sm p-6 sm:p-10 space-y-8">
          <div className="border-b border-sand-200 pb-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal/10 text-teal text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              Guest Privacy & Data Protection
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              Privacy Policy
            </h1>
            <p className="text-sm text-charcoal-muted">
              Effective Date: November 2026 • Perch by the Sea, Adikadalayi, Kannur, Kerala
            </p>
          </div>

          <div className="space-y-6">
            {sections.map((section) => (
              <div key={section.title} className="space-y-2">
                <h2 className="font-serif text-xl font-bold text-teal">{section.title}</h2>
                <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-sand-100 border border-sand-300 p-5 sm:p-6 space-y-3">
            <h2 className="font-serif text-lg font-bold text-charcoal">
              6. Contact Us About Privacy
            </h2>
            <p className="text-sm text-charcoal-muted">
              If you have any questions about this Privacy Policy or wish to update or remove your inquiry details, please reach out directly:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-charcoal pt-1">
              <a
                href={`https://wa.me/${hostWa}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-800 font-semibold"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp: {hostPhone}
              </a>
              <a
                href={`mailto:${hostEmail}`}
                className="inline-flex items-center gap-2 text-teal hover:text-laterite font-medium"
              >
                <Mail className="w-4 h-4" /> {hostEmail}
              </a>
              <p className="inline-flex items-center gap-2 text-charcoal-muted">
                <Phone className="w-4 h-4" /> {hostPhone}
              </p>
              <p className="inline-flex items-start gap-2 text-charcoal-muted sm:col-span-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" /> {hostAddress}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
