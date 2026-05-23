import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function stockLabel(qty) {
  if (qty === 0) return { text: 'Out of Stock', cls: 'bg-red-100 text-red-700' };
  if (qty < 20)  return { text: 'Low Stock',    cls: 'bg-orange-100 text-orange-700' };
  return              { text: 'In Stock',     cls: 'bg-green-100 text-green-700' };
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-3">
      <div className="skeleton h-5 w-3/4" />
      <div className="skeleton h-4 w-1/2" />
      <div className="skeleton h-4 w-1/3" />
      <div className="skeleton h-10 w-full mt-4" />
    </div>
  );
}

export default function Catalogue({ onOrder }) {
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/inventory`)
      .then((r) => {
        if (!r.ok) throw new Error('Failed to fetch catalogue');
        return r.json();
      })
      .then((data) => { setProducts(data); setLoading(false); })
      .catch(() => { setError('Unable to load products right now.'); setLoading(false); });
  }, []);

  const handleOrderNow = (product) => {
    // Store selected product so OrderForm can pick it up
    window.__selectedProduct = product.product_name;
    onOrder();
  };

  return (
    <div className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 fade-in-up">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-3">
            Our Product Catalogue
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Browse our full range of wholesale products. Real-time stock levels shown below.
          </p>
        </div>

        {error && (
          <div className="text-center py-12 text-red-500">{error}</div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : products.map((p) => {
                const badge = stockLabel(p.stock_quantity);
                const available = p.stock_quantity > 0;
                return (
                  <div
                    key={p.id}
                    className="bg-white rounded-2xl shadow hover:shadow-md transition-shadow p-6 flex flex-col cursor-pointer group"
                    onClick={() => available && handleOrderNow(p)}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                      </div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${badge.cls}`}>
                        {badge.text}
                      </span>
                    </div>
                    <h3 className="font-heading font-semibold text-gray-900 text-lg mb-1 group-hover:text-primary transition-colors">
                      {p.product_name}
                    </h3>
                    <p className="text-gray-500 text-sm mb-1">{p.category}</p>
                    <p className="text-gray-400 text-xs capitalize mb-auto">Sold in {p.unit}</p>
                    <button
                      onClick={(e) => { e.stopPropagation(); available && handleOrderNow(p); }}
                      disabled={!available}
                      className={`mt-5 w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${
                        available
                          ? 'bg-accent text-white hover:bg-orange-600'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {available ? 'Order Now' : 'Out of Stock'}
                    </button>
                  </div>
                );
              })}
        </div>
      </div>
    </div>
  );
}
