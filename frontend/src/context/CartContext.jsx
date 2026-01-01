import { createContext, useState, useContext, useEffect } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("cartItems");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, qty = 1, variant = null) => {
    setCartItems((prev) => {
      // Unique Item Key: Product ID + (Variant ID if exists)
      const exist = prev.find(
        (x) =>
          x.product._id === product._id &&
          (variant ? x.variant?._id === variant._id : !x.variant)
      );

      if (exist) {
        return prev.map((x) =>
          x.product._id === product._id &&
          (variant ? x.variant?._id === variant._id : !x.variant)
            ? { ...x, qty: x.qty + qty }
            : x
        );
      } else {
        return [...prev, { product, qty, variant }];
      }
    });
  };

  const removeFromCart = (productId, variantId = null) => {
    setCartItems((prev) =>
      prev.filter(
        (x) =>
          !(
            x.product._id === productId &&
            (variantId ? x.variant?._id === variantId : !x.variant)
          )
      )
    );
  };

  const updateQty = (productId, qty, variantId = null) => {
    setCartItems((prev) =>
      prev.map((x) =>
        x.product._id === productId &&
        (variantId ? x.variant?._id === variantId : !x.variant)
          ? { ...x, qty: Math.max(1, qty) }
          : x
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQty, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
