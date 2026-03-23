import { renderHook, act } from '@testing-library/react';
import { useCart } from '../use-cart';

describe('useCart Store', () => {
  beforeEach(() => {
    act(() => {
      useCart.getState().clearCart();
    });
  });

  it('adds an item to the cart', () => {
    const { result } = renderHook(() => useCart());
    const item = {
      id: 'prod_01',
      title: 'Ethiopian Yirgacheffe',
      handle: 'ethiopian-yirgacheffe',
      thumbnail: 'thumb.jpg',
      variantTitle: '250g',
      price: 2200,
    };

    act(() => {
      result.current.addItem(item);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0]).toEqual({ ...item, quantity: 1 });
    expect(result.current.totalAmount).toBe(2200);
  });

  it('increments quantity when adding the same item', () => {
    const { result } = renderHook(() => useCart());
    const item = {
      id: 'prod_01',
      title: 'Ethiopian Yirgacheffe',
      handle: 'ethiopian-yirgacheffe',
      thumbnail: 'thumb.jpg',
      variantTitle: '250g',
      price: 2200,
    };

    act(() => {
      result.current.addItem(item);
      result.current.addItem(item);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].quantity).toBe(2);
    expect(result.current.totalAmount).toBe(4400);
  });

  it('removes an item from the cart', () => {
    const { result } = renderHook(() => useCart());
    const item = {
      id: 'prod_01',
      title: 'Ethiopian Yirgacheffe',
      handle: 'ethiopian-yirgacheffe',
      thumbnail: 'thumb.jpg',
      variantTitle: '250g',
      price: 2200,
    };

    act(() => {
      result.current.addItem(item);
      result.current.removeItem(item.id, item.variantTitle);
    });

    expect(result.current.items).toHaveLength(0);
    expect(result.current.totalAmount).toBe(0);
  });

  it('updates item quantity', () => {
    const { result } = renderHook(() => useCart());
    const item = {
      id: 'prod_01',
      title: 'Ethiopian Yirgacheffe',
      handle: 'ethiopian-yirgacheffe',
      thumbnail: 'thumb.jpg',
      variantTitle: '250g',
      price: 2200,
    };

    act(() => {
      result.current.addItem(item);
      result.current.updateQuantity(item.id, item.variantTitle, 5);
    });

    expect(result.current.items[0].quantity).toBe(5);
    expect(result.current.totalAmount).toBe(11000);
  });

  it('removes item when quantity set to zero', () => {
    const { result } = renderHook(() => useCart());
    const item = {
      id: 'prod_01',
      title: 'Ethiopian Yirgacheffe',
      handle: 'ethiopian-yirgacheffe',
      thumbnail: 'thumb.jpg',
      variantTitle: '250g',
      price: 2200,
    };

    act(() => {
      result.current.addItem(item);
      result.current.updateQuantity(item.id, item.variantTitle, 0);
    });

    expect(result.current.items).toHaveLength(0);
    expect(result.current.totalAmount).toBe(0);
  });
});