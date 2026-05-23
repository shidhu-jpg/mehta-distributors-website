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

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQty, onRemove, onCheckout }) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-[90] backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-[95] shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-lg py-md border-b border-outline-variant/30">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_cart</span>
            <h2 className="font-headline-sm text-headline-sm text-primary">Your Cart</h2>
            {totalItems > 0 && (
              <span className="bg-secondary text-white text-[12px] font-bold px-2 py-0.5 rounded-full">{totalItems} item{totalItems !== 1 ? 's' : ''}</span>
            )}
          </div>
          <button onClick={onClose} className="text-on-surface-variant hover:text-primary transition-colors p-1">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-lg py-md">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-on-surface-variant">
              <span className="material-symbols-outlined text-[64px] opacity-30 mb-md">shopping_cart</span>
              <p className="font-body-md text-body-md">Your cart is empty</p>
              <p className="font-body-sm text-body-sm mt-sm opacity-70">Browse the catalogue and add products</p>
              <button onClick={onClose} className="mt-lg text-secondary font-semibold font-body-sm hover:underline">
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-md">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-md bg-surface-container-low rounded-xl p-md">
                  {/* Emoji */}
                  <div className="w-12 h-12 bg-surface-container rounded-lg flex items-center justify-center shrink-0 text-2xl">
                    {getProductEmoji(item.product_name, item.category)}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-headline-sm text-[15px] text-primary truncate">{item.product_name}</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{item.category} · Per {item.unit}</p>
                  </div>

                  {/* Qty controls + remove */}
                  <div className="flex flex-col items-end gap-sm shrink-0">
                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-outline hover:text-error transition-colors"
                      aria-label="Remove item"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                    </button>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full bg-surface-container hover:bg-outline-variant/40 flex items-center justify-center transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]">remove</span>
                      </button>
                      <span className="w-8 text-center font-semibold font-body-md text-on-surface">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full bg-secondary text-white hover:brightness-110 flex items-center justify-center transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]">add</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-outline-variant/30 px-lg py-md space-y-md">
            <div className="flex justify-between items-center">
              <span className="font-body-md text-on-surface-variant">Total items:</span>
              <span className="font-headline-sm text-primary">{totalItems} unit{totalItems !== 1 ? 's' : ''}</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant/70">
              Prices will be confirmed by our team after you place the order.
            </p>
            <button
              onClick={onCheckout}
              className="w-full bg-secondary text-white py-md rounded-lg font-headline-sm hover:brightness-110 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">receipt_long</span>
              Proceed to Order
            </button>
          </div>
        )}
      </div>
    </>
  );
}
