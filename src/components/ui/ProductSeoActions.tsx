'use client';

import { useMemo, useState } from 'react';
import { Product } from '@/data/products';
import { getDefaultColor, getDefaultSize, getSelectedColor, stockLevel } from '@/lib/utils';

interface ProductSeoActionsProps {
  product: Product;
}

export default function ProductSeoActions({ product }: ProductSeoActionsProps) {
  const defaultSize = useMemo(() => getDefaultSize(product), [product]);
  const [selectedSize, setSelectedSize] = useState(defaultSize);
  const [selectedColor, setSelectedColor] = useState(getDefaultColor(product, defaultSize)?.name || '');
  const [notice, setNotice] = useState('');

  const colors = product.variants[selectedSize] || [];
  const activeColor = getSelectedColor(product, selectedSize, selectedColor);
  const selectedStock = stockLevel(product, selectedSize, activeColor?.name) || 0;

  const saveCart = () => {
    if (!activeColor || selectedStock === 0) {
      setNotice('Choose an in-stock color before adding this tall-fit piece.');
      return;
    }

    const key = `${product.id}-${selectedSize}-${activeColor.name}`;
    const stored = window.localStorage.getItem('altitude-cart');
    const cart = stored ? JSON.parse(stored) : [];
    const existing = cart.find((item: { _k: string }) => item._k === key);

    const nextCart = existing
      ? cart.map((item: { _k: string; qty: number }) => item._k === key ? { ...item, qty: item.qty + 1 } : item)
      : [...cart, {
        ...product,
        _k: key,
        size: selectedSize,
        color: activeColor.name,
        colorValue: activeColor.value,
        images: activeColor.images,
        qty: 1,
      }];

    window.localStorage.setItem('altitude-cart', JSON.stringify(nextCart));
    setNotice(`${product.name} was added to your wardrobe.`);
  };

  const saveWishlist = () => {
    const stored = window.localStorage.getItem('altitude-wishlist');
    const wishlist: number[] = stored ? JSON.parse(stored) : [];
    const nextWishlist = wishlist.includes(product.id)
      ? wishlist.filter(id => id !== product.id)
      : [...wishlist, product.id];

    window.localStorage.setItem('altitude-wishlist', JSON.stringify(nextWishlist));
    setNotice(nextWishlist.includes(product.id) ? 'Saved to your wishlist.' : 'Removed from your wishlist.');
  };

  return (
    <div style={{ display: 'grid', gap: '22px' }}>
      <div>
        <div className="mi-slbl">Select Size</div>
        <div className="mi-sizes">
          {product.sizes.map(size => {
            const qty = stockLevel(product, size) || 0;

            return (
              <button
                key={size}
                className={`msb${selectedSize === size ? ' sa' : ''}`}
                disabled={qty === 0}
                onClick={() => {
                  const nextColor = getDefaultColor(product, size);
                  setSelectedSize(size);
                  setSelectedColor(nextColor?.name || '');
                }}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mi-slbl">Select Color</div>
        <div className="mi-colors">
          {colors.map(color => (
            <button
              key={color.name}
              className={`color-swatch${activeColor?.name === color.name ? ' act' : ''}`}
              disabled={color.stock === 0}
              title={color.name}
              onClick={() => setSelectedColor(color.name)}
            >
              <span style={{ background: color.value }} />
            </button>
          ))}
        </div>
        {activeColor && <div className="mi-color-name">{activeColor.name} / {selectedStock} available</div>}
      </div>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button className="btn-p" onClick={saveCart}>Add to Cart</button>
        <button className="btn-g" onClick={saveWishlist}>Save to Wishlist</button>
      </div>

      {notice && <div className="stock-txt in">{notice}</div>}
    </div>
  );
}
