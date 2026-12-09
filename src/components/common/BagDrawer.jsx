import { useState } from 'react';
import { CheckCircle2, CreditCard, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/dresses';
import './BagDrawer.css';

const INITIAL_CUSTOMER = {
  fullName: '',
  phone: '',
  address: '',
  paymentMethod: 'UPI / GPay',
};

export function BagDrawer() {
  const {
    items,
    subtotal,
    isBagOpen,
    checkoutStep,
    lastOrder,
    setCheckoutStep,
    closeBag,
    updateQuantity,
    removeItem,
    completeOrder,
  } = useCart();

  const [customer, setCustomer] = useState(INITIAL_CUSTOMER);
  const [formError, setFormError] = useState('');

  if (!isBagOpen) return null;

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!customer.fullName.trim() || !customer.phone.trim() || !customer.address.trim()) {
      setFormError('Please enter your name, phone number, and delivery address.');
      return;
    }
    completeOrder({ ...customer });
    setCustomer(INITIAL_CUSTOMER);
    setFormError('');
  };

  return (
    <div className="bag-overlay" role="dialog" aria-modal="true" aria-label="Shopping Bag & Checkout">
      <div className="bag-backdrop" onClick={closeBag} />

      <aside className="bag-drawer">
        <header className="bag-drawer__header">
          <div className="bag-drawer__title">
            <ShoppingBag size={19} aria-hidden="true" />
            <span>
              {checkoutStep === 'bag' && 'Your Elyra Bag'}
              {checkoutStep === 'checkout' && 'Quick Checkout'}
              {checkoutStep === 'success' && 'Order Confirmed'}
            </span>
          </div>
          <button type="button" className="bag-close-btn" onClick={closeBag} aria-label="Close bag">
            <X size={20} />
          </button>
        </header>

        <div className="bag-drawer__body">
          {checkoutStep === 'success' && lastOrder && (
            <div className="bag-success">
              <CheckCircle2 size={46} className="bag-success__icon" aria-hidden="true" />
              <h3>Thank you, {lastOrder.customer.fullName}!</h3>
              <p>
                Order <strong>{lastOrder.orderId}</strong> ({lastOrder.itemCount}{' '}
                {lastOrder.itemCount === 1 ? 'item' : 'items'}) has been placed via{' '}
                <strong>{lastOrder.customer.paymentMethod}</strong>.
              </p>
              <div className="bag-success__total">
                <span>Total Paid / Payable</span>
                <strong>{formatPrice(lastOrder.total)}</strong>
              </div>
              <p className="bag-success__address">
                Delivering to: {lastOrder.customer.address} ({lastOrder.customer.phone})
              </p>
              <button type="button" className="bag-primary-btn" onClick={closeBag}>
                Continue Shopping
              </button>
            </div>
          )}

          {checkoutStep === 'bag' && items.length === 0 && (
            <div className="bag-empty">
              <ShoppingBag size={36} aria-hidden="true" />
              <p>Your shopping bag is currently empty.</p>
              <button type="button" className="bag-secondary-btn" onClick={closeBag}>
                Browse Products
              </button>
            </div>
          )}

          {checkoutStep === 'bag' && items.length > 0 && (
            <ul className="bag-items">
              {items.map((item) => (
                <li key={`${item.id}-${item.size}`} className="bag-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="bag-item__img"
                    decoding="async"
                  />
                  <div className="bag-item__info">
                    <span className="bag-item__name">{item.name}</span>
                    <span className="bag-item__meta">
                      {item.colorName} &bull; Size {item.size}
                    </span>
                    <span className="bag-item__price">{formatPrice(item.price)}</span>

                    <div className="bag-item__controls">
                      <div className="qty-box">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.size, -1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.size, 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="bag-remove-btn"
                        onClick={() => removeItem(item.id, item.size)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {checkoutStep === 'checkout' && (
            <form id="bag-checkout-form" className="bag-checkout-form" onSubmit={handlePlaceOrder}>
              <div className="bag-summary-mini">
                <span>{items.reduce((sum, i) => sum + i.quantity, 0)} item(s)</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>

              <div className="bag-field">
                <label htmlFor="checkout-name">Full Name</label>
                <input
                  id="checkout-name"
                  name="fullName"
                  type="text"
                  placeholder="Priya Sharma"
                  value={customer.fullName}
                  onChange={handleFieldChange}
                  required
                />
              </div>

              <div className="bag-field">
                <label htmlFor="checkout-phone">Phone Number</label>
                <input
                  id="checkout-phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={customer.phone}
                  onChange={handleFieldChange}
                  required
                />
              </div>

              <div className="bag-field">
                <label htmlFor="checkout-address">Delivery Address</label>
                <textarea
                  id="checkout-address"
                  name="address"
                  rows={3}
                  placeholder="Flat, Street, City, PIN Code"
                  value={customer.address}
                  onChange={handleFieldChange}
                  required
                />
              </div>

              <div className="bag-field">
                <label htmlFor="checkout-payment">Payment Method</label>
                <select
                  id="checkout-payment"
                  name="paymentMethod"
                  value={customer.paymentMethod}
                  onChange={handleFieldChange}
                >
                  <option value="UPI / GPay">UPI / Google Pay / PhonePe</option>
                  <option value="Credit / Debit Card">Credit / Debit Card</option>
                  <option value="Cash on Delivery">Cash on Delivery</option>
                </select>
              </div>

              {formError && <p className="bag-error">{formError}</p>}
            </form>
          )}
        </div>

        {items.length > 0 && checkoutStep !== 'success' && (
          <footer className="bag-drawer__footer">
            <div className="bag-subtotal">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            {checkoutStep === 'bag' ? (
              <button
                type="button"
                className="bag-primary-btn"
                onClick={() => setCheckoutStep('checkout')}
              >
                <CreditCard size={17} aria-hidden="true" />
                <span>Proceed to Buy</span>
              </button>
            ) : (
              <div className="bag-checkout-actions">
                <button
                  type="button"
                  className="bag-secondary-btn"
                  onClick={() => setCheckoutStep('bag')}
                >
                  Back
                </button>
                <button type="submit" form="bag-checkout-form" className="bag-primary-btn">
                  Place Order &bull; {formatPrice(subtotal)}
                </button>
              </div>
            )}
          </footer>
        )}
      </aside>
    </div>
  );
}
