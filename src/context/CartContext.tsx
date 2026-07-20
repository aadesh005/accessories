import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product } from '../types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, color?: string) => void;
  removeFromCart: (productId: string, color?: string) => void;
  updateQuantity: (productId: string, quantity: number, color?: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
  coupon: string;
  discount: number;
  applyCouponCode: (code: string) => boolean;
  removeCouponCode: () => void;
  toasts: { id: string; message: string; type: 'success' | 'info' | 'error' }[];
  addToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('electro_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [coupon, setCoupon] = useState<string>(() => {
    return localStorage.getItem('electro_coupon') || '';
  });

  const [discount, setDiscount] = useState<number>(() => {
    const savedDiscount = localStorage.getItem('electro_discount');
    return savedDiscount ? parseFloat(savedDiscount) : 0;
  });

  const [toasts, setToasts] = useState<{ id: string; message: string; type: 'success' | 'info' | 'error' }[]>([]);

  useEffect(() => {
    localStorage.setItem('electro_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('electro_coupon', coupon);
    localStorage.setItem('electro_discount', discount.toString());
  }, [coupon, discount]);

  const addToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (product: Product, quantity = 1, color = 'Default') => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === color
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        const newQty = newCart[existingItemIndex].quantity + quantity;
        if (newQty > product.stock) {
          addToast(`Only ${product.stock} items available in stock.`, 'error');
          newCart[existingItemIndex].quantity = product.stock;
        } else {
          newCart[existingItemIndex].quantity = newQty;
          addToast(`Updated quantity of ${product.name} in cart!`, 'success');
        }
        return newCart;
      } else {
        if (quantity > product.stock) {
          addToast(`Only ${product.stock} items available in stock.`, 'error');
          return [...prevCart, { product, quantity: product.stock, selectedColor: color }];
        }
        addToast(`Added ${product.name} to cart!`, 'success');
        return [...prevCart, { product, quantity, selectedColor: color }];
      }
    });
  };

  const removeFromCart = (productId: string, color = 'Default') => {
    setCart((prevCart) => {
      const item = prevCart.find((i) => i.product.id === productId && i.selectedColor === color);
      if (item) {
        addToast(`Removed ${item.product.name} from cart.`, 'info');
      }
      return prevCart.filter((item) => !(item.product.id === productId && item.selectedColor === color));
    });
  };

  const updateQuantity = (productId: string, quantity: number, color = 'Default') => {
    if (quantity <= 0) {
      removeFromCart(productId, color);
      return;
    }

    setCart((prevCart) => {
      return prevCart.map((item) => {
        if (item.product.id === productId && item.selectedColor === color) {
          if (quantity > item.product.stock) {
            addToast(`Only ${item.product.stock} units available in stock.`, 'error');
            return { ...item, quantity: item.product.stock };
          }
          return { ...item, quantity };
        }
        return item;
      });
    });
  };

  const clearCart = () => {
    setCart([]);
    setCoupon('');
    setDiscount(0);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const applyCouponCode = (code: string) => {
    const uppercaseCode = code.toUpperCase().trim();
    if (uppercaseCode === 'ELECTRO20') {
      setCoupon('ELECTRO20');
      setDiscount(0.20); // 20% discount
      addToast('Promo code ELECTRO20 applied! 20% discount saved.', 'success');
      return true;
    } else if (uppercaseCode === 'WELCOME10') {
      setCoupon('WELCOME10');
      setDiscount(0.10); // 10% discount
      addToast('Welcome promo WELCOME10 applied! 10% discount saved.', 'success');
      return true;
    } else if (uppercaseCode === 'FREESHIP') {
      setCoupon('FREESHIP');
      setDiscount(0.05); // Let's give 5% discount + free shipping simulation
      addToast('Promo FREESHIP applied! Free shipping active.', 'success');
      return true;
    } else {
      addToast('Invalid coupon code!', 'error');
      return false;
    }
  };

  const removeCouponCode = () => {
    setCoupon('');
    setDiscount(0);
    addToast('Coupon code removed.', 'info');
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        coupon,
        discount,
        applyCouponCode,
        removeCouponCode,
        toasts,
        addToast,
        removeToast,
      }}
    >
      {children}
      
      {/* Toast Alert Container */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-center justify-between p-4 rounded-lg shadow-lg border text-white transform transition-all duration-300 translate-y-0 opacity-100 ${
              toast.type === 'success'
                ? 'bg-emerald-600 border-emerald-500'
                : toast.type === 'error'
                ? 'bg-rose-600 border-rose-500'
                : 'bg-blue-600 border-blue-500'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-white hover:text-gray-200 transition-colors ml-3 font-bold text-lg leading-none"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
