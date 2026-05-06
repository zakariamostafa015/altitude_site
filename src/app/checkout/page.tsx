'use client';

import Link from 'next/link';
import { useMemo, useState, useEffect } from 'react';
import ProductVisual from '@/components/visuals/ProductVisual';

interface CheckoutItem {
  _k: string;
  id: number;
  name: string;
  price: number;
  size: string;
  color: string;
  colorValue?: string;
  qty: number;
}

interface CheckoutForm {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  notes: string;
  delivery: 'standard' | 'express';
  payment: 'card' | 'cash';
}

const emptyForm: CheckoutForm = {
  email: '',
  firstName: '',
  lastName: '',
  phone: '',
  address: '',
  city: '',
  country: 'Egypt',
  notes: '',
  delivery: 'standard',
  payment: 'card',
};

export default function CheckoutPage() {
  const [items, setItems] = useState<CheckoutItem[]>([]);
  const [form, setForm] = useState<CheckoutForm>(emptyForm);
  const [placedOrder, setPlacedOrder] = useState<{ id: string; total: number } | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const storedCart = window.localStorage.getItem('altitude-cart');
    if (!storedCart) return;

    try {
      const parsed = JSON.parse(storedCart);
      setItems(Array.isArray(parsed) ? parsed : []);
    } catch {
      window.localStorage.removeItem('altitude-cart');
    }
  }, []);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.qty, 0), [items]);
  const deliveryFee = form.delivery === 'express' ? 18 : 0;
  const total = subtotal + deliveryFee;

  const updateForm = (field: keyof CheckoutForm, value: string) => {
    setForm(current => ({ ...current, [field]: value }));
  };

  const placeOrder = () => {
    if (!items.length) {
      setError('Your wardrobe is empty.');
      return;
    }

    const required: (keyof CheckoutForm)[] = ['email', 'firstName', 'lastName', 'phone', 'address', 'city'];
    const missing = required.some(field => !form[field]);

    if (missing) {
      setError('Please complete your contact and shipping details.');
      return;
    }

    const orderId = `ALT-${Date.now().toString().slice(-6)}`;
    const order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      customer: form,
      items,
      subtotal,
      deliveryFee,
      total,
      status: 'Demo order placed',
    };

    const storedOrders = window.localStorage.getItem('altitude-orders');
    const orders = storedOrders ? JSON.parse(storedOrders) : [];

    window.localStorage.setItem('altitude-orders', JSON.stringify([order, ...orders]));
    window.localStorage.removeItem('altitude-cart');
    setItems([]);
    setPlacedOrder({ id: orderId, total });
    setError('');
  };

  if (placedOrder) {
    return (
      <main className="app-shell theme-dark seo-page checkout-page">
        <section className="checkout-confirm">
          <div className="sec-lbl">Order Confirmed</div>
          <h1 className="sec-ttl">Your altitude<br /><em>is reserved</em></h1>
          <p className="mi-desc">
            Demo order {placedOrder.id} was saved locally. Total: ${placedOrder.total.toLocaleString()}.
          </p>
          <div className="checkout-actions">
            <Link href="/" className="btn-p">Back to Store</Link>
            <Link href="/#shop" className="btn-g">Keep Shopping</Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell theme-dark seo-page checkout-page">
      <section className="sec checkout-shell">
        <div>
          <Link href="/" className="btn-g" style={{ marginBottom: '42px' }}>Back to Store</Link>
          <div className="sec-head au">
            <div className="sec-lbl">Checkout</div>
            <h1 className="sec-ttl">Complete your<br /><em>tall-fit order</em></h1>
          </div>

          <div className="checkout-stack">
            <div className="checkout-panel">
              <div className="checkout-panel-title">Contact</div>
              <div className="checkout-form-grid">
                <label className="checkout-wide">
                  <span>Email</span>
                  <input value={form.email} type="email" onChange={event => updateForm('email', event.target.value)} />
                </label>
                <label>
                  <span>First name</span>
                  <input value={form.firstName} onChange={event => updateForm('firstName', event.target.value)} />
                </label>
                <label>
                  <span>Last name</span>
                  <input value={form.lastName} onChange={event => updateForm('lastName', event.target.value)} />
                </label>
                <label className="checkout-wide">
                  <span>Phone</span>
                  <input value={form.phone} onChange={event => updateForm('phone', event.target.value)} />
                </label>
              </div>
            </div>

            <div className="checkout-panel">
              <div className="checkout-panel-title">Shipping</div>
              <div className="checkout-form-grid">
                <label className="checkout-wide">
                  <span>Address</span>
                  <input value={form.address} onChange={event => updateForm('address', event.target.value)} />
                </label>
                <label>
                  <span>City</span>
                  <input value={form.city} onChange={event => updateForm('city', event.target.value)} />
                </label>
                <label>
                  <span>Country</span>
                  <input value={form.country} onChange={event => updateForm('country', event.target.value)} />
                </label>
                <label className="checkout-wide">
                  <span>Fit notes for packing</span>
                  <textarea rows={3} value={form.notes} placeholder="Optional: gifting, delivery notes, or fit concern." onChange={event => updateForm('notes', event.target.value)} />
                </label>
              </div>
            </div>

            <div className="checkout-panel">
              <div className="checkout-panel-title">Delivery</div>
              <div className="checkout-options">
                <button className={form.delivery === 'standard' ? 'selected' : ''} onClick={() => updateForm('delivery', 'standard')}>
                  <span>Standard</span>
                  <strong>Free</strong>
                </button>
                <button className={form.delivery === 'express' ? 'selected' : ''} onClick={() => updateForm('delivery', 'express')}>
                  <span>Express</span>
                  <strong>$18</strong>
                </button>
              </div>
            </div>

            <div className="checkout-panel">
              <div className="checkout-panel-title">Payment</div>
              <div className="checkout-options">
                <button className={form.payment === 'card' ? 'selected' : ''} onClick={() => updateForm('payment', 'card')}>
                  <span>Card placeholder</span>
                  <strong>Demo</strong>
                </button>
                <button className={form.payment === 'cash' ? 'selected' : ''} onClick={() => updateForm('payment', 'cash')}>
                  <span>Cash on delivery</span>
                  <strong>Local</strong>
                </button>
              </div>
              <p className="checkout-note">No real payment is collected. This saves a demo order in your browser only.</p>
            </div>
          </div>
        </div>

        <aside className="checkout-summary">
          <div className="checkout-panel-title">Order Review</div>
          {items.length === 0 ? (
            <div className="dr-empty">Your cart is beautifully empty</div>
          ) : (
            <div className="checkout-items">
              {items.map((item, index) => (
                <div key={item._k} className="checkout-item">
                  <div className="checkout-item-img">
                    <ProductVisual product={item} index={index} color={item.colorValue} colorName={item.color} />
                  </div>
                  <div>
                    <div className="dr-iname">{item.name}</div>
                    <div className="dr-imeta">Size {item.size} / {item.color} / Qty {item.qty}</div>
                    <div className="dr-iprice">${(item.price * item.qty).toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="checkout-totals">
            <div><span>Subtotal</span><strong>${subtotal.toLocaleString()}</strong></div>
            <div><span>Delivery</span><strong>{deliveryFee ? `$${deliveryFee}` : 'Free'}</strong></div>
            <div className="checkout-total"><span>Total</span><strong>${total.toLocaleString()}</strong></div>
          </div>

          {error && <div className="checkout-error">{error}</div>}
          <button className="btn-p" style={{ width: '100%', justifyContent: 'center' }} onClick={placeOrder}>Place Demo Order</button>
          <p className="checkout-note">ALTITUDE fit promise: free returns if the promised length is wrong.</p>
        </aside>
      </section>
    </main>
  );
}
