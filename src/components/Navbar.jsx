import { useState, useEffect } from 'react';

const WA_NUMBER = '919341784664';

export default function Navbar({ onCatalogue, onOrder, onContact, cartCount, onCartOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLink = (action) => { action(); setMenuOpen(false); };

  return (
    <header className={`sticky top-0 z-50 shadow-md transition-colors duration-300 ${scrolled ? 'bg-surface' : 'bg-surface/95 backdrop-blur-sm'}`}>
      <nav className="flex justify-between items-center w-full px-margin py-md max-w-7xl mx-auto">
        {/* Logo */}
        <div
          className="flex items-center gap-2 font-headline-md text-headline-md text-primary cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span className="material-symbols-outlined text-secondary text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>storefront</span>
          Mehta Traders
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-xl">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="font-label-md text-label-md text-secondary border-b-2 border-secondary pb-1">Home</button>
          <button onClick={onCatalogue} className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">Products</button>
          <button onClick={onOrder} className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">Order Now</button>
          <button onClick={onContact} className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">Contact</button>
        </div>

        {/* Right: Cart + WhatsApp + Hamburger */}
        <div className="flex items-center gap-3">
          {/* Cart button */}
          <button
            onClick={onCartOpen}
            className="relative flex items-center justify-center w-10 h-10 rounded-full hover:bg-surface-container transition-colors text-primary"
            aria-label="Open cart"
          >
            <span className="material-symbols-outlined text-[24px]">shopping_cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center leading-none">
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </button>

          <a
            href={`https://wa.me/${WA_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-secondary text-white px-lg py-sm rounded-full font-label-md text-label-md hover:brightness-110 transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">chat</span>
            Order on WhatsApp
          </a>

          <button
            className="md:hidden text-primary p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-[32px]">{menuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-surface border-t border-outline-variant/30 px-margin py-md space-y-1">
          {[
            { label: 'Home',      action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
            { label: 'Products',  action: onCatalogue },
            { label: 'Order Now', action: onOrder },
            { label: 'Contact',   action: onContact },
          ].map((l) => (
            <button
              key={l.label}
              onClick={() => handleLink(l.action)}
              className="block w-full text-left py-3 px-2 font-label-md text-label-md text-on-surface-variant hover:text-primary border-b border-outline-variant/20 last:border-0"
            >
              {l.label}
            </button>
          ))}
          <a
            href={`https://wa.me/${WA_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 mt-3 bg-[#25D366] text-white px-4 py-3 rounded-lg font-label-md justify-center"
          >
            <span className="material-symbols-outlined">chat</span>
            Chat on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
