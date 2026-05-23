export default function Brands({ onCatalogue }) {
  const brands = [
    {
      name: 'Parle',
      tagline: 'Parle Category Range',
      accent: '#f97316',
      badge: 'Parle Authorised',
      items: ['Biscuits & Cookies', 'Confectionery & Candies', 'Snacks & Rusks'],
      iconColor: 'text-[#f97316]',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoNItdnS0Fw7_TaUZnwpqY0wfUOv_v2NXGxMqMUNQof2A40gd6D4dKCQt9_RsQGPB61c8h-VO5_HymF9KuA0Yw99tXwkCg3UUM3_fOb-t7x5WDGmfsKzogSWyvPNhJOw-r4DBY1TwG8wQJJDIhQBL1Ooq0kH4i7K1WnG5io2wz13bEPjo18oU3A0TUXO6Q3enKJ0VuG2aGavdOYDEWuiFEkOs-9xbHmhNZyBUxtRTQQzqW5AHZaYqYI4t3q9sSEQpkybWQpLPrfIU',
      imgAlt: 'Parle products',
    },
    {
      name: 'Bikaji',
      tagline: 'Bikaji Savory Delights',
      accent: '#ef4444',
      badge: 'Bikaji Authorised',
      items: ['Traditional Bhujia & Namkeen', 'Sweets & Rasgullas', 'Papad & Snacks'],
      iconColor: 'text-error',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMD-S7mwxBKtvp9GKGyALGo6gTeiVNfKrQD0ffQYXCAuI_--x2XhuC0jgTdcbrHbZsNSnRbLq2rkdLZ_gJMVLBqlHxRVNohXarWfoNm1JKWPFlSN_U3kM8QsLk0-xvoaSZwiXRw1jz4exmRK3QWFb8DnA9Emyk6dHkLGY9cuFo3pAb_8vpyq7lDWd2IIMhiNCmzrGbBqyKkwYYiE9u1JMxppe4wzvdkmij2WEY4nZr-4pw2JI3tCzRG170n9yYn_O2AiOojw_EOoQ',
      imgAlt: 'Bikaji products',
    },
  ];

  return (
    <section className="py-2xl max-w-7xl mx-auto px-margin">
      <h2 className="font-headline-lg text-headline-lg text-primary text-center mb-xl">Brands We Distribute</h2>
      <div className="grid md:grid-cols-2 gap-xl">
        {brands.map((brand) => (
          <div
            key={brand.name}
            className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-outline-variant/30 flex flex-col"
          >
            <div className="h-1.5 w-full" style={{ backgroundColor: brand.accent }} />
            <div className="p-xl flex-grow">
              <div className="flex justify-between items-start mb-md">
                <img
                  src={brand.img}
                  alt={brand.imgAlt}
                  className="h-16 w-32 object-contain"
                />
                <span
                  className="text-white px-md py-1 rounded-full font-label-md text-label-md font-semibold"
                  style={{ backgroundColor: brand.accent }}
                >
                  {brand.badge}
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md text-primary mb-sm">{brand.tagline}</h3>
              <ul className="space-y-sm text-on-surface-variant font-body-md mb-xl">
                {brand.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className={`material-symbols-outlined text-sm ${brand.iconColor}`} style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
              <button
                onClick={onCatalogue}
                className="text-secondary font-bold flex items-center gap-2 group-hover:gap-4 transition-all"
              >
                View {brand.name} Products
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
