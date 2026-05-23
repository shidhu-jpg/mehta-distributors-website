export default function Footer({ onCatalogue, onOrder, onContact }) {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-navy text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-heading font-bold text-sm">MD</span>
              </div>
              <span className="font-heading font-bold text-white text-lg">Mehta Distributors</span>
            </div>
            <p className="text-sm leading-relaxed">Reliable distribution. Real results.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Home',      action: scrollTop },
                { label: 'Catalogue', action: onCatalogue },
                { label: 'Order Now', action: onOrder },
                { label: 'Contact',   action: onContact },
              ].map((l) => (
                <li key={l.label}>
                  <button onClick={l.action} className="hover:text-white transition-colors">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>+91 93417 84664</li>
              <li>
                <a
                  href="https://wa.me/919341784664"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>info@mehtadistributors.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs gap-2">
          <p>© 2025 Mehta Distributors. All rights reserved.</p>
          <p>
            Powered by{' '}
            <span className="text-accent font-medium">buildwithshidhu.online</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
