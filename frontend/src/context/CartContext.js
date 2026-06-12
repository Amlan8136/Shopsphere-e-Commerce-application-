import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from './AuthContext';
import { toast } from 'react-toastify';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [cartTotal, setCartTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    if (!user) { setCart({ items: [] }); setCartTotal(0); return; }
    try {
      const { data } = await api.get('/cart');
      setCart(data.cart);
      setCartTotal(data.total);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchCart(); }, [user]);

  const addToCart = async (productId, quantity = 1) => {
    if (!user) { toast.error('Please login to add items'); return; }
    setLoading(true);
    try {
      const { data } = await api.post('/cart', { productId, quantity });
      setCart(data.cart);
      setCartTotal(data.total);
      toast.success('Added to cart!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add');
    } finally { setLoading(false); }
  };

  const updateQuantity = async (itemId, quantity) => {
    try {
      const { data } = await api.put(`/cart/${itemId}`, { quantity });
      setCart(data.cart);
      setCartTotal(data.total);
    } catch (err) { toast.error('Update failed'); }
  };

  const removeItem = async (itemId) => {
    try {
      const { data } = await api.delete(`/cart/${itemId}`);
      setCart(data.cart);
      setCartTotal(data.total);
      toast.success('Removed from cart');
    } catch (err) { toast.error('Remove failed'); }
  };

  const clearCart = async () => {
    try { await api.delete('/cart'); setCart({ items: [] }); setCartTotal(0); }
    catch (err) { console.error(err); }
  };

  const itemCount = cart?.items?.reduce((sum, i) => sum + i.quantity, 0) || 0;

  return (
    <CartContext.Provider value={{ cart, cartTotal, loading, itemCount, addToCart, updateQuantity, removeItem, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};
