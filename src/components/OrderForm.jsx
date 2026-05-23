import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const initialForm = { retailer_name: '', phone: '', product: '', quantity: '', note: '' };

export default function OrderForm() {
  const [products,  setProducts]  = useState([]);
  const [form,      setForm]      = useState(initialForm);
  const [errors,    setErrors]    = useState({});
  const [status,    setStatus]    = useState('idle'); // idle | loading | success | error
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/inventory`)
      .then((r) => r.json())
      .then((data) => {
        const available = data.filter((p) => p.stock_quantity > 0);
        setProducts(available);
        // Pre-fill from catalogue click
        if (window.__selectedProduct) {
          setForm((f) => ({ ...f, product: window.__selectedProduct }));
          window.__selectedProduct = null;
        }
      })
      .catch(() => {});
  }, []);

  // Re-check for catalogue pre-fill after scrolling
  useEffect(() => {
    const interval = setInterval(() => {
      if (window.__selectedProduct) {
        setForm((f) => ({ ...f, product: window.__selectedProduct }));
        window.__selectedProduct = null;
      }
    }, 300);
    return () => clearInterval(interval);
  }, []);

  const validate = () => {
    const e = {};
    if (!form.retailer_name.trim()) e.retailer_name = 'Shop name is required';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = 'Enter a valid 10-digit Indian mobile number';
    if (!form.product) e.product = 'Please select a product';
    if (!form.quantity || Number(form.quantity) < 1) e.quantity = 'Quantity must be at least 1';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((ev) => ({ ...ev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setStatus('loading');
    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          retailer_name: form.retailer_name.trim(),
          phone: form.phone.trim(),
          product: form.product,
          quantity: Number(form.quantity),
          note: form.note.trim() || null,
        }),
      });
      if (!res.ok) throw new Error('Server error');
      setSubmitted({ name: form.retailer_name.trim(), phone: form.phone.trim() });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    setStatus('idle');
    setSubmitted(null);
  };

  const inputCls = (field) =>
    `w-full px-4 py-3 border rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'
    }`;

  return (
    <div className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10 fade-in-up">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-3">
            Place Your Order
          </h2>
          <p className="text-gray-500">
            Fill in the details below and we'll get back to you shortly.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
          {status === 'success' && submitted ? (
            <div className="text-center py-6 fade-in-up">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-heading text-2xl font-bold text-gray-900 mb-2">Order Received!</h3>
              <p className="text-gray-600 mb-6">
                Thank you <strong>{submitted.name}</strong>. We'll contact you on{' '}
                <strong>{submitted.phone}</strong> within a few hours to confirm your order.
              </p>
              <button
                onClick={handleReset}
                className="bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-900 transition-colors"
              >
                Place Another Order
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Retailer / Shop Name <span className="text-red-500">*</span>
                </label>
                <input
                  name="retailer_name"
                  value={form.retailer_name}
                  onChange={handleChange}
                  placeholder="Your shop name"
                  className={inputCls('retailer_name')}
                />
                {errors.retailer_name && <p className="text-red-500 text-xs mt-1">{errors.retailer_name}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Your WhatsApp number"
                  className={inputCls('phone')}
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Product <span className="text-red-500">*</span>
                </label>
                <select
                  name="product"
                  value={form.product}
                  onChange={handleChange}
                  className={inputCls('product')}
                >
                  <option value="">Select a product</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.product_name}>
                      {p.product_name} ({p.unit})
                    </option>
                  ))}
                </select>
                {errors.product && <p className="text-red-500 text-xs mt-1">{errors.product}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Quantity <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  placeholder="Enter quantity"
                  min="1"
                  className={inputCls('quantity')}
                />
                {errors.quantity && <p className="text-red-500 text-xs mt-1">{errors.quantity}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Note <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <textarea
                  name="note"
                  value={form.note}
                  onChange={handleChange}
                  placeholder="Any special instructions or delivery notes"
                  rows={3}
                  className={`${inputCls('note')} resize-none`}
                />
              </div>

              {status === 'error' && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                  <p className="text-red-600 text-sm font-medium mb-2">
                    Something went wrong. Please try WhatsApp instead.
                  </p>
                  <a
                    href="https://wa.me/919341784664"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Order on WhatsApp
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-accent hover:bg-orange-600 disabled:bg-orange-300 text-white font-semibold py-4 rounded-xl text-lg transition-all duration-200 flex items-center justify-center gap-2"
              >
                {status === 'loading' ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  'Send Order →'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
