const features = [
  {
    icon: 'verified',
    title: 'Authorised Distributor',
    desc: 'Direct sourcing from brands ensures genuine products every time.',
    iconBg: 'bg-primary-container/10',
    iconColor: 'text-primary',
  },
  {
    icon: 'inventory',
    title: 'Fresh Stock Guaranteed',
    desc: 'We maintain strict FIFO protocols to deliver the freshest batches.',
    iconBg: 'bg-secondary-container/10',
    iconColor: 'text-secondary',
  },
  {
    icon: 'local_shipping',
    title: 'Same Day Dispatch',
    desc: 'Efficient logistics ensuring your orders leave our warehouse quickly.',
    iconBg: 'bg-primary-container/10',
    iconColor: 'text-primary',
  },
  {
    icon: 'smartphone',
    title: 'Easy Ordering',
    desc: 'Place orders via WhatsApp or our online portal with zero hassle.',
    iconBg: 'bg-secondary-container/10',
    iconColor: 'text-secondary',
  },
];

export default function WhyUs() {
  return (
    <section className="bg-surface-container-low py-2xl">
      <div className="max-w-7xl mx-auto px-margin">
        <div className="text-center mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-primary">Why Choose Piyush Agency?</h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto mt-sm">
            Built on a decade of trust and excellence in wholesale distribution.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white p-xl rounded-xl shadow-sm border border-outline-variant/10 text-center fade-in-up"
            >
              <div className={`w-12 h-12 ${f.iconBg} rounded-full flex items-center justify-center mx-auto mb-md`}>
                <span className={`material-symbols-outlined ${f.iconColor}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                  {f.icon}
                </span>
              </div>
              <h4 className="font-headline-sm text-headline-sm text-primary mb-sm">{f.title}</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
