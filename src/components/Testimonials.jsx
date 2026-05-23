const testimonials = [
  {
    quote: 'The consistency of supply from Mehta Traders is remarkable. I never have to worry about stockouts during peak festival seasons.',
    name: 'Sharma General Store',
    location: 'Areraj Market',
  },
  {
    quote: 'Same day dispatch actually happens here. It has significantly improved my cash flow by allowing lower inventory holding.',
    name: 'Gupta Sweets & Snacks',
    location: 'Main Road, Areraj',
  },
  {
    quote: 'Switching to Mehta Traders for my Parle orders was the best decision. Professional, honest, and very helpful staff.',
    name: 'Prakash Provision Store',
    location: 'Local Colony',
  },
];

export default function Testimonials() {
  return (
    <section className="py-2xl bg-surface-container-high">
      <div className="max-w-7xl mx-auto px-margin">
        <h2 className="font-headline-lg text-headline-lg text-primary text-center mb-xl">Retailer Stories</h2>
        <div className="grid md:grid-cols-3 gap-xl">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white p-xl rounded-xl shadow-sm border border-outline-variant/10 flex flex-col">
              <div className="flex text-secondary mb-md">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
              <p className="italic text-on-surface-variant font-body-md mb-xl flex-1">&ldquo;{t.quote}&rdquo;</p>
              <div>
                <div className="font-headline-sm text-headline-sm text-primary">{t.name}</div>
                <div className="font-body-sm text-body-sm text-outline">{t.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
