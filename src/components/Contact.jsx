const WA_NUMBER = '919341784664';

const details = [
  { icon: 'location_on',  label: 'Warehouse Address', value: '123 Market Road, Andheri East, Mumbai — 400069' },
  { icon: 'phone',        label: 'Phone Numbers',     value: '+91 93417 84664' },
  { icon: 'mail',         label: 'Email Support',     value: 'info@mehtadistributors.com' },
  { icon: 'schedule',     label: 'Business Hours',    value: 'Mon – Sat: 9:00 AM – 8:00 PM | Sun: Closed' },
];

export default function Contact() {
  return (
    <section className="py-2xl max-w-7xl mx-auto px-margin">
      <div className="grid lg:grid-cols-2 gap-2xl">
        {/* Left: Details */}
        <div>
          <h2 className="font-headline-lg text-headline-lg text-primary mb-md">Get In Touch</h2>
          <p className="text-on-surface-variant font-body-md mb-xl">
            Visit our warehouse or contact us through any of these channels for partnership queries.
          </p>

          <div className="space-y-lg">
            {details.map((d) => (
              <div key={d.label} className="flex items-start gap-md">
                <div className="bg-primary-container text-white p-sm rounded-lg shrink-0">
                  <span className="material-symbols-outlined">{d.icon}</span>
                </div>
                <div>
                  <div className="font-headline-sm text-headline-sm text-primary">{d.label}</div>
                  <p className="font-body-md text-body-md text-on-surface-variant">{d.value}</p>
                </div>
              </div>
            ))}
          </div>

          <a
            href={`https://wa.me/${WA_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2xl inline-flex items-center gap-md bg-[#25D366] text-white px-xl py-md rounded-xl font-headline-sm hover:brightness-110 transition-all shadow-lg"
          >
            <span className="material-symbols-outlined">chat</span>
            Chat on WhatsApp
          </a>
        </div>

        {/* Right: Map placeholder */}
        <div className="rounded-2xl overflow-hidden shadow-lg border border-outline-variant/30 min-h-[400px] bg-surface-container-low flex items-center justify-center">
          <div className="text-center p-xl">
            <span className="material-symbols-outlined text-on-surface-variant/30 text-[64px]">location_on</span>
            <p className="font-headline-sm text-headline-sm text-on-surface-variant mt-md">Visit our warehouse</p>
            <p className="font-body-md text-body-md text-outline mt-sm">Andheri East, Mumbai</p>
          </div>
        </div>
      </div>
    </section>
  );
}
