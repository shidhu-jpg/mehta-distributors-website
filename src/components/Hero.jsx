const WA_NUMBER = '919341784664';

const stats = [
  { value: '500+',     label: 'Retailers Served' },
  { value: '2',        label: 'Premium Brands' },
  { value: 'Same Day', label: 'Dispatch' },
  { value: '15+ Yrs',  label: 'Experience' },
];

export default function Hero({ onCatalogue, onOrder }) {
  return (
    <section className="relative bg-gradient-to-br from-[#1e3a5f] to-[#0f2744] pt-2xl pb-xl overflow-hidden">
      <div className="absolute inset-0 hero-pattern opacity-50 pointer-events-none" />
      <div className="absolute inset-0 diagonal-lines pointer-events-none" />

      <div className="max-w-7xl mx-auto px-margin relative z-10 grid lg:grid-cols-2 gap-xl items-center">
        {/* Left: Text */}
        <div>
          <h1 className="font-headline-xl text-headline-xl text-white mb-md leading-tight">
            Mumbai's Trusted <br />
            <span className="text-primary-fixed-dim">Wholesale Distributor</span>
          </h1>
          <p className="font-body-lg text-body-lg text-surface-variant/80 mb-xl max-w-lg">
            Reliable supply chain solutions for Parle and Bikaji products. We bridge the gap between premium brands and local retailers with unmatched efficiency.
          </p>
          <div className="flex flex-wrap gap-md">
            <button
              onClick={onCatalogue}
              className="bg-secondary text-white px-xl py-md rounded-lg font-headline-sm flex items-center gap-2 hover:bg-[#b84e00] transition-all shadow-lg"
            >
              Browse Products
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            <button
              onClick={onOrder}
              className="bg-transparent border border-surface-variant/30 text-white px-xl py-md rounded-lg font-headline-sm hover:bg-white/10 transition-all"
            >
              Place an Order
            </button>
          </div>
        </div>

        {/* Right: Warehouse image */}
        <div className="relative hidden lg:block">
          <div className="bg-white/5 backdrop-blur-sm p-sm rounded-xl border border-white/10 shadow-2xl overflow-hidden">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcqHGaWydM6dRoCtfCm4B-PNscPEbnrCPFZVv2zMEBNgauzof54o_KfJZ2OSW-cRyVgMu2DhS-L0dQ2IuZDIXKd11H14cpWK3lilhzDkrUZATrXBDdRC20ip3SA90CnJVb5P9HnSR2MZnQb_6EC-Nbq9Ej0MQUUI4WhFl7iyTVHnxA6xESnyypF06B0xHPAATQp-V1-6OwKKwWuTmTexFG8mcayvduFxEVKJV6AmzBgswdObVMl0AHgnaz6rBZQR_SL2d_cgbFtAQ"
              alt="Wholesale Warehouse"
              className="rounded-lg w-full object-cover aspect-video"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-secondary p-lg rounded-xl shadow-xl text-white">
            <span className="font-headline-lg block">99.9%</span>
            <span className="font-label-md text-label-md opacity-80">Supply Accuracy</span>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="max-w-7xl mx-auto px-margin mt-2xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter bg-white/10 backdrop-blur-md rounded-xl p-lg border border-white/10">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-white font-headline-md">{s.value}</div>
              <div className="text-primary-fixed-dim font-label-md text-label-md">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
