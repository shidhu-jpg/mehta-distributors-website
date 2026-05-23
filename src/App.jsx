import { useEffect, useRef, useState, useCallback } from 'react';
import Navbar       from './components/Navbar.jsx';
import Hero         from './components/Hero.jsx';
import Brands       from './components/Brands.jsx';
import WhyUs        from './components/WhyUs.jsx';
import Catalogue    from './components/Catalogue.jsx';
import CartDrawer   from './components/CartDrawer.jsx';
import OrderForm    from './components/OrderForm.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact      from './components/Contact.jsx';
import Footer       from './components/Footer.jsx';

const WA_NUMBER = '919341784664';

export default function App() {
  const catalogueRef = useRef(null);
  const contactRef   = useRef(null);

  const scrollTo = (ref) => ref.current?.scrollIntoView({ behavior: 'smooth' });

  // ── Cart state ──────────────────────────────────────────
  const [cart,          setCart]          = useState([]);
  const [cartOpen,      setCartOpen]      = useState(false);
  const [orderFormOpen, setOrderFormOpen] = useState(false);

  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { id: product.id, product_name: product.product_name, category: product.category, unit: product.unit, quantity: 1 }];
    });
    setCartOpen(true);
  }, []);

  const updateCartQty = useCallback((productId, qty) => {
    if (qty < 1) setCart((prev) => prev.filter((i) => i.id !== productId));
    else         setCart((prev) => prev.map((i) => i.id === productId ? { ...i, quantity: qty } : i));
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((i) => i.id !== productId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const openOrderForm = () => {
    setCartOpen(false);
    setOrderFormOpen(true);
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  // ────────────────────────────────────────────────────────

  // Intersection observer for fade-in-up elements
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    document.querySelectorAll('.fade-in-up').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-surface text-on-surface font-body-md overflow-x-hidden">
      <Navbar
        onCatalogue={() => scrollTo(catalogueRef)}
        onOrder={openOrderForm}
        onContact={() => scrollTo(contactRef)}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
      />

      {/* Cart drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
        onCheckout={openOrderForm}
      />

      {/* Order form modal — hidden until triggered */}
      <OrderForm
        isOpen={orderFormOpen}
        onClose={() => setOrderFormOpen(false)}
        cart={cart}
        onCartOrdered={() => { clearCart(); setOrderFormOpen(false); }}
      />

      <section id="home">
        <Hero
          onCatalogue={() => scrollTo(catalogueRef)}
          onOrder={openOrderForm}
        />
      </section>

      <Brands onCatalogue={() => scrollTo(catalogueRef)} />

      <WhyUs />

      <section id="products" ref={catalogueRef}>
        <Catalogue
          cart={cart}
          onAddToCart={addToCart}
          onUpdateCartQty={updateCartQty}
        />
      </section>

      <Testimonials />

      <section id="contact" ref={contactRef}>
        <Contact />
      </section>

      <Footer
        onCatalogue={() => scrollTo(catalogueRef)}
        onOrder={openOrderForm}
        onContact={() => scrollTo(contactRef)}
      />

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${WA_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-xl right-xl w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-[80] group"
        aria-label="Chat on WhatsApp"
      >
        <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
        <span className="absolute right-full mr-4 bg-white text-on-surface px-md py-sm rounded-lg shadow-xl font-body-sm text-body-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Chat with us!
        </span>
      </a>
    </div>
  );
}
