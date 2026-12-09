import { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('bag'); // 'bag' | 'checkout' | 'success'
  const [lastOrder, setLastOrder] = useState(null);

  const openBag = (step = 'bag') => {
    setCheckoutStep(step);
    setIsBagOpen(true);
  };

  const closeBag = () => {
    setIsBagOpen(false);
    if (checkoutStep === 'success') {
      setCheckoutStep('bag');
    }
  };

  const addItem = (product, size = 'M') => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.id === product.id && entry.size === size);
      if (existing) {
        return prev.map((entry) =>
          entry.id === product.id && entry.size === size
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { ...product, size, quantity: 1 }];
    });
    setCheckoutStep('bag');
  };

  const buyNow = (product, size = 'M') => {
    addItem(product, size);
    setCheckoutStep('checkout');
    setIsBagOpen(true);
  };

  const updateQuantity = (id, size, delta) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.id === id && entry.size === size
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeItem = (id, size) => {
    setItems((prev) => prev.filter((entry) => !(entry.id === id && entry.size === size)));
  };

  const completeOrder = (customer) => {
    const orderTotal = items.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);
    setLastOrder({
      orderId: `AV-${Math.floor(100000 + Math.random() * 900000)}`,
      customer,
      itemCount: items.reduce((sum, entry) => sum + entry.quantity, 0),
      total: orderTotal,
    });
    setItems([]);
    setCheckoutStep('success');
  };

  const value = useMemo(() => {
    const totalItems = items.reduce((sum, entry) => sum + entry.quantity, 0);
    const subtotal = items.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);

    return {
      items,
      totalItems,
      subtotal,
      isBagOpen,
      checkoutStep,
      lastOrder,
      setCheckoutStep,
      openBag,
      closeBag,
      addItem,
      buyNow,
      updateQuantity,
      removeItem,
      completeOrder,
    };
  }, [items, isBagOpen, checkoutStep, lastOrder]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
