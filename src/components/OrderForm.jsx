import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const initialForm = { shop_name: '', contact_person: '', phone: '', delivery_address: '', extra_note: '' };

function formatCartForNote(cart) {
  if (!cart || cart.length === 0) return '';
  return cart.map((i) => `• ${i.product_name} (${i.category}, per ${i.unit}) — Qty: ${i.quantity}`).join('\n');
}

function detectBrand(cart) {
  const hasParle  = cart.some((i) => /parle|monaco|krackjack/i.test(i.product_name));
  const hasBikaji = cart.some((i) => /bikaji|bhujia|namkeen/i.test(i.product_name));
  if (hasParle && hasBikaji) return 'Both Brands';
  if (hasParle)  return 'Parle';
  if (hasBikaji) return 'Bikaji';
  return 'Both Brands';
}

export default function OrderForm({ isOpen, onClose, cart, onCartOrdered }) {
  const [form,      setForm]      = useState(initialForm);
  const [errors,    setErrors]    = useState({});
  const [status,    setStatus]    = useState('idle');
  const [submitted, setSubmitted] = useState(null);

  if (!isOpen) return null;

  const validate = () => {
    const e = {};
    if (!form.shop_name.trim()) e.shop_name = 'Shop name is required';
    if (!form.phone.trim())     e.phone     = 'Phone number is required';
    else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = 'Enter a valid 10-digit Indian mobile number';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((ev) => ({ ...ev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStatus('loading');

    const cartNote  = formatCartForNote(cart);
    const totalQty  = cart.reduce((s, i) => s + i.quantity, 0) || 1;
    const brand     = cart.length > 0 ? detectBrand(cart) : 'Both Brands';
    const note      = [
      form.contact_person  && `Contact Person: ${form.contact_person}`,
      form.delivery_address && `Delivery Address: ${form.delivery_address}`,
      cartNote             && `Order Items:\n${cartNote}`,
      form.extra_note      && `Notes: ${form.extra_note}`,
    ].filter(Boolean).join('\n\n');

    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          retailer_name: form.shop_name.trim(),
          phone:         form.phone.trim(),
          product:       brand,
          quantity:      totalQty,
          note:          note || null,
        }),
      });
      if (!res.ok) throw new Error();
      setSubmitted({ name: form.shop_name.trim(), phone: form.phone.trim() });
      setStatus('success');
      onCartOrdered?.();
    } catch {
      setStatus('error');
    }
  };

  const handleClose = () => {
    setForm(initialForm);
    setErrors({});
    setStatus('idle');
    setSubmitted(null);
    onClose();
  };

  const inputCls = (field) =>
    `w-full border rounded-lg p-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-body-md text-body-md ${
      errors[field] ? 'border-error bg-error-container/10' : 'border-outline-variant/30 bg-white'
    }`;

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-[95] bg-black/50 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto"
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-8 relative">
        {/* Modal header */}
        <div className="flex items-center justify-between px-xl pt-xl pb-md border-b border-outline-variant/20">
          <div>
            <h2 className="font-headline-md text-headline-md text-primary">Place Your Wholesale Order</h2>
            <p className="text-on-surface-variant font-body-sm text-body-sm mt-xs">We'll contact you to confirm details.</p>
          </div>
          <button
            onClick={handleClose}
            className="text-on-surface-variant hover:text-primary transition-colors p-1 shrink-0"
            aria-label="Close"
          >
            <span className="material-symbols-outlined text-[28px]">close</span>
          </button>
        </div>

        {/* Modal body */}
        <div className="px-xl pb-xl pt-lg">
          {status === 'success' && submitted ? (
            <div className="text-center py-xl">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-md">
                <span className="material-symbols-outlined text-emerald-600 text-[36px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-sm">Order Received!</h3>
              <p className="text-on-surface-variant font-body-md mb-xl">
                Thank you <strong>{submitted.name}</strong>. We'll call you on <strong>{submitted.phone}</strong> to confirm.
              </p>
              <button onClick={handleClose} className="bg-secondary text-white px-xl py-md rounded-lg font-headline-sm hover:brightness-110 transition-all">
                Done
              </button>
            </div>
          ) : (
            <>
              {/* Cart summary */}
              {cart.length > 0 && (
                <div className="mb-lg bg-surface-container-low rounded-xl p-lg border border-primary/20">
                  <div className="flex items-center gap-2 mb-md">
                    <span className="material-symbols-outlined text-primary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_cart</span>
                    <span className="font-headline-sm text-[16px] text-primary">
                      Your Cart — {cart.reduce((s, i) => s + i.quantity, 0)} item{cart.reduce((s, i) => s + i.quantity, 0) !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="space-y-xs">
                    {cart.map((item) => (
                      <div key={item.id} className="flex justify-between font-body-sm text-body-sm text-on-surface-variant">
                        <span>{item.product_name}</span>
                        <span className="font-semibold text-primary">×{item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-lg">
                <div className="grid sm:grid-cols-2 gap-lg">
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">Shop/Business Name <span className="text-error">*</span></label>
                    <input name="shop_name" value={form.shop_name} onChange={handleChange} placeholder="Enter shop name" className={inputCls('shop_name')} />
                    {errors.shop_name && <p className="text-error font-body-sm text-body-sm mt-1">{errors.shop_name}</p>}
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">Contact Person</label>
                    <input name="contact_person" value={form.contact_person} onChange={handleChange} placeholder="Your name" className={inputCls('contact_person')} />
                  </div>
                </div>

                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">Mobile Number (WhatsApp) <span className="text-error">*</span></label>
                  <input name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit number" type="tel" className={inputCls('phone')} />
                  {errors.phone && <p className="text-error font-body-sm text-body-sm mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">Delivery Address</label>
                  <textarea name="delivery_address" value={form.delivery_address} onChange={handleChange} placeholder="Full shop address in Mumbai" rows={2} className={`${inputCls('delivery_address')} resize-none`} />
                </div>

                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">
                    {cart.length > 0 ? 'Additional Notes / Special Instructions' : 'Order Requirements (Products & Quantities)'}
                  </label>
                  <textarea
                    name="extra_note"
                    value={form.extra_note}
                    onChange={handleChange}
                    placeholder={cart.length > 0 ? 'Any special instructions...' : 'Example: 10 cases Parle-G 5/-, 5 cases Bikaji Aloo Bhujia 10/-...'}
                    rows={3}
                    className={`${inputCls('extra_note')} resize-none`}
                  />
                </div>

                {status === 'error' && (
                  <div className="bg-error-container/20 border border-error/30 rounded-lg p-md">
                    <p className="text-error font-body-sm font-semibold mb-2">Something went wrong. Try WhatsApp instead.</p>
                    <a href="https://wa.me/919341784664" target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-lg font-body-sm font-semibold hover:brightness-110">
                      <span className="material-symbols-outlined text-[18px]">chat</span>
                      Order on WhatsApp
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-secondary text-white py-md rounded-lg font-headline-sm hover:brightness-110 transition-all shadow-lg active:scale-95 disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {status === 'loading' ? (
                    <>
                      <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : 'Submit Order Request'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
