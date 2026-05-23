const WA_NUMBER   = '919341784664';
const DASHBOARD_URL = 'https://mehta-distributors-dashboard.pages.dev';

export default function Footer({ onCatalogue, onOrder, onContact }) {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-primary text-on-primary py-2xl border-t border-white/5">
      <div className="max-w-7xl mx-auto px-margin grid grid-cols-1 md:grid-cols-3 gap-xl">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-md">
            <span className="material-symbols-outlined text-secondary text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>storefront</span>
            <span className="font-headline-sm text-headline-sm text-white">Mehta Traders</span>
          </div>
          <p className="text-primary-fixed-dim/80 font-body-sm text-body-sm max-w-xs">
            Empowering local businesses in Mumbai with premium brand distribution and reliable supply chain logistics.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <div className="font-label-md text-label-md text-white mb-md uppercase tracking-wider">Quick Links</div>
          <div className="flex flex-col gap-sm">
            {[
              { label: 'Home',      action: scrollTop },
              { label: 'Products',  action: onCatalogue },
              { label: 'Order Now', action: onOrder },
              { label: 'Contact',   action: onContact },
            ].map((l) => (
              <button key={l.label} onClick={l.action} className="text-left text-primary-fixed-dim/80 hover:text-white transition-colors font-body-sm text-body-sm hover:underline">
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Connect */}
        <div>
          <div className="font-label-md text-label-md text-white mb-md uppercase tracking-wider">Connect With Us</div>
          <a
            href={`https://wa.me/${WA_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-lg py-sm rounded-lg font-label-md text-label-md hover:brightness-110 transition-all mb-md"
          >
            <span className="material-symbols-outlined text-[18px]">chat</span>
            WhatsApp
          </a>
          <p className="font-body-sm text-body-sm text-primary-fixed-dim/60 mt-sm">info@mehtadistributors.com</p>
          <p className="font-body-sm text-body-sm text-primary-fixed-dim/60 mt-xs">+91 93417 84664</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-margin mt-xl pt-lg border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-sm text-primary-fixed-dim/60 font-body-sm text-body-sm">
        <p>© 2025 Mehta Traders. All rights reserved.</p>
        <a
          href={DASHBOARD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg border border-white/20 hover:text-white hover:border-white/40 transition-all"
        >
          <span className="material-symbols-outlined text-[16px]">lock</span>
          Partner Login
        </a>
        <p>Powered by <span className="text-secondary font-semibold">buildwithshidhu.online</span></p>
      </div>
    </footer>
  );
}
