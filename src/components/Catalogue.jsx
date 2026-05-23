import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function getBrandInfo(productName, category) {
  const n = (productName || '').toLowerCase();
  if (n.includes('parle') || n.includes('monaco') || n.includes('hide&seek') || n.includes('krackjack')) {
    return { label: 'PARLE', color: '#f97316' };
  }
  if (n.includes('bikaji') || n.includes('bhujia') || n.includes('namkeen') || n.includes('rasgulla')) {
    return { label: 'BIKAJI', color: '#ef4444' };
  }
  return { label: (category || 'PRODUCT').toUpperCase(), color: '#1e3a5f' };
}

function getProductEmoji(name, category) {
  const n = (name || '').toLowerCase();
  if (n.includes('biscuit') || n.includes('parle') || n.includes('monaco') || n.includes('krackjack')) return '🍪';
  if (n.includes('bhujia') || n.includes('namkeen')) return '🥜';
  if (n.includes('candy') || n.includes('toffee') || n.includes('confection')) return '🍬';
  if (n.includes('snack') || n.includes('chips')) return '🍿';
  if (n.includes('rusk')) return '🍞';
  if (n.includes('sweet') || n.includes('rasgulla') || n.includes('mithai')) return '🍮';
  if (n.includes('papad')) return '🫓';
  const catEmojis = { Grocery: '🌾', 'Personal Care': '✨', 'Instant Food': '🍜', Snacks: '🍿', Cleaning: '🫧', Dairy: '🥛', Beverages: '☕', Hygiene: '🧼' };
  return catEmojis[category] || '📦';
}

function stockBadge(qty) {
  if (qty === 0) return { text: 'Out of Stock', cls: 'bg-red-500'    };
  if (qty < 20)  return { text: 'Low Stock',    cls: 'bg-orange-500' };
  return              { text: 'In Stock',     cls: 'bg-emerald-500' };
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-outline-variant/20 overflow-hidden">
      <div className="skeleton aspect-square w-full" />
      <div className="p-lg space-y-3">
        <div className="skeleton h-5 w-3/4" />
        <div className="skeleton h-4 w-1/2" />
        <div className="skeleton h-10 w-full mt-2" />
      </div>
    </div>
  );
}

export default function Catalogue({ cart, onAddToCart, onUpdateCartQty }) {
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/inventory`)
      .then((r) => { if (!r.ok) throw new Error('Failed'); return r.json(); })
      .then((data) => { setProducts(data); setLoading(false); })
      .catch(() => { setError('Unable to load products right now.'); setLoading(false); });
  }, []);

  return (
    <section className="py-2xl max-w-7xl mx-auto px-margin">
      <div className="flex justify-between items-end mb-xl">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-primary">Wholesale Catalog</h2>
          <p className="text-on-surface-variant font-body-md">High-demand items currently in stock.</p>
        </div>
      </div>

      {error && <div className="text-center py-12 text-error font-body-md">{error}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-xl">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          : products.map((p) => {
              const badge     = stockBadge(p.stock_quantity);
              const available = p.stock_quantity > 0;
              const brand     = getBrandInfo(p.product_name, p.category);
              const emoji     = getProductEmoji(p.product_name, p.category);
              const cartItem  = cart.find((c) => c.id === p.id);

              return (
                <div
                  key={p.id}
                  className="bg-white rounded-xl shadow-sm border border-outline-variant/20 overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-lg"
                >
                  {/* Image area */}
                  <div className="relative bg-gray-50 aspect-square flex items-center justify-center p-xl overflow-hidden">
                    {p.image_url
                      ? <img src={p.image_url} alt={p.product_name} className="absolute inset-0 w-full h-full object-cover" />
                      : <span className="text-7xl select-none">{emoji}</span>
                    }
                    <div className="absolute top-md left-md flex flex-col gap-sm">
                      <span className="text-white px-md py-1 rounded-full text-[12px] font-bold" style={{ backgroundColor: brand.color }}>
                        {brand.label}
                      </span>
                      <span className={`text-white px-md py-1 rounded-full text-[12px] font-bold ${badge.cls}`}>
                        {badge.text}
                      </span>
                    </div>
                    {/* In-cart badge */}
                    {cartItem && (
                      <div className="absolute top-md right-md bg-primary text-white text-[11px] font-bold px-2 py-1 rounded-full">
                        ×{cartItem.quantity} in cart
                      </div>
                    )}
                  </div>

                  {/* Card body */}
                  <div className="p-lg flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h5 className="font-headline-sm text-headline-sm text-primary leading-snug">{p.product_name}</h5>
                      {p.price && (
                        <span className="text-secondary font-bold text-sm whitespace-nowrap">₹{Number(p.price).toLocaleString('en-IN')}</span>
                      )}
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-md">{p.category} · Per {p.unit}</p>

                    <div className="mt-auto">
                      {!available ? (
                        <button disabled className="w-full py-sm rounded-lg bg-gray-100 text-gray-400 cursor-not-allowed font-label-md text-label-md">
                          Out of Stock
                        </button>
                      ) : cartItem ? (
                        /* Quantity controls */
                        <div className="flex items-center justify-between bg-surface-container-low rounded-lg px-md py-sm">
                          <button
                            onClick={() => onUpdateCartQty(p.id, cartItem.quantity - 1)}
                            className="w-8 h-8 rounded-full bg-white shadow-sm hover:bg-outline-variant/30 flex items-center justify-center transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]">remove</span>
                          </button>
                          <span className="font-headline-sm text-primary">{cartItem.quantity}</span>
                          <button
                            onClick={() => onUpdateCartQty(p.id, cartItem.quantity + 1)}
                            className="w-8 h-8 rounded-full bg-secondary text-white hover:brightness-110 flex items-center justify-center transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]">add</span>
                          </button>
                        </div>
                      ) : (
                        /* Add to Cart */
                        <button
                          onClick={() => onAddToCart(p)}
                          className="w-full py-sm rounded-lg bg-primary text-white hover:bg-primary-container font-label-md text-label-md transition-colors flex items-center justify-center gap-2"
                        >
                          <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                          Add to Cart
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
      </div>
    </section>
  );
}
