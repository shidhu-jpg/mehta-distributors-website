import { useRef } from 'react';
import Navbar   from './components/Navbar.jsx';
import Hero     from './components/Hero.jsx';
import Catalogue from './components/Catalogue.jsx';
import OrderForm from './components/OrderForm.jsx';
import Contact  from './components/Contact.jsx';
import Footer   from './components/Footer.jsx';

export default function App() {
  const catalogueRef = useRef(null);
  const orderRef     = useRef(null);
  const contactRef   = useRef(null);

  const scrollTo = (ref) => ref.current?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="font-body">
      <Navbar
        onCatalogue={() => scrollTo(catalogueRef)}
        onOrder={() => scrollTo(orderRef)}
        onContact={() => scrollTo(contactRef)}
      />
      <section id="home">
        <Hero onCatalogue={() => scrollTo(catalogueRef)} onOrder={() => scrollTo(orderRef)} />
      </section>
      <section id="catalogue" ref={catalogueRef}>
        <Catalogue onOrder={() => scrollTo(orderRef)} />
      </section>
      <section id="order" ref={orderRef}>
        <OrderForm />
      </section>
      <section id="contact" ref={contactRef}>
        <Contact />
      </section>
      <Footer
        onCatalogue={() => scrollTo(catalogueRef)}
        onOrder={() => scrollTo(orderRef)}
        onContact={() => scrollTo(contactRef)}
      />
    </div>
  );
}
