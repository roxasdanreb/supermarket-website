// ShopNest storefront and checkout page.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { GROCERY_ITEMS } from './products.js';
import SiteHeader from './SiteHeader.jsx';

const categories = ['Fruits', 'Vegetables', 'Drinks', 'Breads & Biscuits', 'Meats'];
const paymentMethodLabels = {
  cash_on_delivery: 'Cash & Delivery',
  gcash: 'GCash',
  maya: 'Maya',
  credit_debit_card: 'Credit / Debit Card',
  online_banking_instapay: 'Online Banking / InstaPay',
  qr_ph: 'QR Ph',
};
const cartKey = (email) => `shopnest_cart_${encodeURIComponent(email.toLowerCase())}`;
const ordersKey = (email) => `shopnest_orders_${encodeURIComponent(email.toLowerCase())}`;
const profileKey = (email) => `shopnest_profile_${encodeURIComponent(email.toLowerCase())}`;

function readCart(email) {
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey(email)) || '[]');
    if (!Array.isArray(saved)) throw new Error('Saved cart must be a list.');
    const itemsById = new Map();
    let invalid = false;
    saved.forEach((entry) => {
      const product = GROCERY_ITEMS.find((item) => item.id === Number(entry && entry.id));
      if (product && Number.isInteger(entry.qty) && entry.qty > 0 && entry.qty <= 99) {
        const existing = itemsById.get(product.id);
        const quantity = Math.min(99, (existing?.qty || 0) + entry.qty);
        itemsById.set(product.id, { ...product, qty: quantity });
      } else {
        invalid = true;
      }
    });
    const items = Array.from(itemsById.values());
    return {
      items,
      error: !invalid && items.length === saved.length
        ? ''
        : 'Some saved cart items were invalid or duplicated and have been corrected.',
    };
  } catch (error) {
    console.error('Unable to load the ShopNest cart.', error);
    return {
      items: [],
      error: 'Your saved cart could not be loaded. You can still add items to a new cart.',
    };
  }
}

function currency(amount) {
  return window.ShopNestI18n
    ? window.ShopNestI18n.formatCurrency(amount)
    : `₱ ${Number(amount).toFixed(2)}`;
}

function createBrowserQuote(customer, cart) {
  const items = cart.map((item) => ({
    id: item.id,
    name: item.name,
    category: item.category,
    price: item.price,
    image: item.image,
    qty: item.qty,
  }));
  return {
    id: globalThis.crypto?.randomUUID?.() || `SN-${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: 'received',
    total: Math.round(items.reduce((sum, item) => sum + item.price * item.qty, 0) * 100) / 100,
    customer,
    paymentMethod: 'cash_on_delivery',
    items,
  };
}

export default function ShopPage({ currentUser }) {
  const [initialCart] = useState(() => readCart(currentUser.email));
  const [cart, setCart] = useState(initialCart.items);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState(new URLSearchParams(window.location.search).get('q') || '');
  const [itemsVisible, setItemsVisible] = useState(() => Boolean(new URLSearchParams(window.location.search).get('q')?.trim()));
  const [view, setView] = useState(window.location.hash === '#deals' ? 'deals' : 'home');
  const [cartOpen, setCartOpen] = useState(window.location.hash === '#cart');
  const [checkoutView, setCheckoutView] = useState('cart');
  const [feedback, setFeedback] = useState('');
  const [lastOrder, setLastOrder] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailQuantity, setDetailQuantity] = useState(1);
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '' });
  const [profilePicture, setProfilePicture] = useState('assets/profile-icon.svg');
  const [paymentMethod, setPaymentMethod] = useState('cash_on_delivery');
  const [expandedPaymentCategory, setExpandedPaymentCategory] = useState('');
  const [loadWarning, setLoadWarning] = useState(initialCart.error);
  const [storageError, setStorageError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const cartCardRef = useRef(null);

  useEffect(() => {
    if (!cartOpen || !cartCardRef.current) return;
    cartCardRef.current.scrollTop = 0;
  }, [cartOpen, checkoutView]);

  useEffect(() => {
    try {
      const profile = JSON.parse(localStorage.getItem(profileKey(currentUser.email)) || '{}');
      setCustomer({
        name: typeof profile.name === 'string' ? profile.name : currentUser.username || '',
        phone: typeof profile.contact === 'string' ? profile.contact : '',
        address: typeof profile.address === 'string' ? profile.address : '',
      });
      setProfilePicture(typeof profile.picture === 'string' && profile.picture.startsWith('data:image/')
        ? profile.picture
        : 'assets/profile-icon.svg');
    } catch (error) {
      console.error('Unable to load saved checkout details.', error);
      setFeedback('Saved profile details could not be loaded. Please enter your delivery details.');
    }
  }, [currentUser.email, currentUser.username]);

  useEffect(() => {
    try {
      localStorage.setItem(cartKey(currentUser.email), JSON.stringify(cart));
      setStorageError('');
    } catch (error) {
      console.error('Unable to save the ShopNest cart.', error);
      setStorageError('Your cart is available on this page but could not be saved in this browser.');
    }
  }, [cart, currentUser.email]);

  useEffect(() => {
    function syncHash() {
      const hash = window.location.hash;
      setView(hash === '#deals' ? 'deals' : 'home');
      if (hash === '#cart') setCartOpen(true);
    }
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  useEffect(() => {
    if (!cartOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [cartOpen]);

  const visibleProducts = useMemo(() => GROCERY_ITEMS.filter((item) => {
    const matchesCategory = !category || item.category === category;
    const translatedCategory = window.ShopNestI18n?.translate(item.category) || item.category;
    const matchesSearch = !search.trim()
      || `${item.name} ${item.category} ${translatedCategory} ${item.description || ''}`.toLowerCase().includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  }), [category, search]);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const placedOrderItemCount = lastOrder?.items.reduce((sum, item) => sum + item.qty, 0) || 0;
  const advertisementProducts = categories
    .map((entry) => GROCERY_ITEMS.find((item) => item.category === entry))
    .filter(Boolean);

  function arrivalLabel(order) {
    if (!order?.createdAt) return '';
    const start = new Date(order.createdAt);
    const end = new Date(order.createdAt);
    start.setDate(start.getDate() + 3);
    end.setDate(end.getDate() + 6);
    const formatter = new Intl.DateTimeFormat(window.ShopNestI18n?.getLanguage(), {
      month: 'short',
      day: 'numeric',
    });
    return `Arriving ${formatter.format(start)} - ${formatter.format(end)}`;
  }

  function changePlacedAddress() {
    if (!lastOrder) return;
    const address = window.prompt('Enter the new delivery address', lastOrder.customer.address);
    if (address === null) return;
    const cleanAddress = address.trim();
    if (!cleanAddress) {
      setFeedback('Delivery address is required.');
      return;
    }
    const updatedOrder = {
      ...lastOrder,
      customer: { ...lastOrder.customer, address: cleanAddress },
    };
    try {
      const key = ordersKey(currentUser.email);
      const saved = JSON.parse(localStorage.getItem(key) || '[]');
      const next = Array.isArray(saved)
        ? saved.map((order) => order.id === updatedOrder.id ? updatedOrder : order)
        : [updatedOrder];
      localStorage.setItem(key, JSON.stringify(next));
      setLastOrder(updatedOrder);
      setFeedback('');
    } catch (error) {
      console.error('Unable to update the ShopNest delivery address.', error);
      setFeedback('The delivery address could not be updated.');
    }
  }

  function addToCart(product, quantity = 1) {
    setLoadWarning('');
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        if (existing.qty >= 99) return items;
        return items.map((item) => item.id === product.id
          ? { ...item, qty: Math.min(99, item.qty + quantity) }
          : item);
      }
      return [...items, { ...product, qty: Math.min(99, quantity) }];
    });
    setFeedback(`${product.name} added to your cart.`);
  }

  function changeQuantity(id, amount) {
    setLoadWarning('');
    setCart((items) => items
      .map((item) => item.id === id ? { ...item, qty: Math.max(1, Math.min(99, item.qty + amount)) } : item));
  }

  function removeFromCart(id) {
    setLoadWarning('');
    setCart((items) => items.filter((item) => item.id !== id));
  }

  function openCart() {
    setCheckoutView('cart');
    setCartOpen(true);
    window.history.replaceState(null, '', `${window.location.pathname}#cart`);
  }

  function closeCart() {
    setCartOpen(false);
    setCheckoutView('cart');
    if (window.location.hash === '#cart') {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }

  async function placeOrder(event) {
    event.preventDefault();
    if (submittingRef.current) return;
    const cleanCustomer = {
      name: customer.name.trim(),
      phone: customer.phone.trim(),
      address: customer.address.trim(),
    };
    if (!cleanCustomer.name || !cleanCustomer.address || cart.length === 0) {
      setFeedback('Enter your name and delivery address before placing the order.');
      return;
    }

    let existingOrders;
    try {
      existingOrders = JSON.parse(localStorage.getItem(ordersKey(currentUser.email)) || '[]');
      if (!Array.isArray(existingOrders)) throw new Error('Saved order history is invalid.');
    } catch (error) {
      console.error('Unable to read ShopNest order history.', error);
      setFeedback('Saved order history could not be read. Your order was not placed.');
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    let quote;
    try {
      let response;
      try {
        response = await fetch('/api/orders/quote', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
          body: new URLSearchParams({
            name: cleanCustomer.name,
            phone: cleanCustomer.phone,
            address: cleanCustomer.address,
            items: cart.map(({ id, qty }) => `${id}:${qty}`).join(','),
          }),
        });
      } catch {
        response = null;
      }

      let result;
      if (!response) {
        quote = createBrowserQuote(cleanCustomer, cart);
      } else {
        const responseBody = await response.text();
        try {
          result = JSON.parse(responseBody);
        } catch {
          if (response.status === 404) {
            quote = createBrowserQuote(cleanCustomer, cart);
          } else {
            throw new Error('The checkout service did not return a valid response. Please try again.');
          }
        }
      }

      if (!quote && !response.ok) {
        throw new Error(typeof result?.error === 'string'
          ? result.error
          : 'The Java checkout could not process your order.');
      }
      if (!quote && (typeof result.id !== 'string' || !result.id.trim()
        || typeof result.createdAt !== 'string' || !Number.isFinite(Date.parse(result.createdAt))
        || !Number.isFinite(result.total) || result.total < 0
        || !Array.isArray(result.items) || result.items.length !== cart.length)) {
        throw new Error('The checkout service returned an invalid order quote.');
      }
      if (!quote) {
        const quoteById = new Map();
        for (const item of result.items) {
          if (!item || !Number.isInteger(item.id) || !Number.isInteger(item.qty)
            || item.qty < 1 || item.qty > 99 || typeof item.name !== 'string'
            || typeof item.price !== 'number' || item.price < 0
            || quoteById.has(item.id)) {
            throw new Error('The checkout service returned an invalid order quote.');
          }
          quoteById.set(item.id, item);
        }
        if (cart.some((item) => quoteById.get(item.id)?.qty !== item.qty)
          || quoteById.size !== cart.length) {
          throw new Error('The checkout service returned items that do not match your cart.');
        }
        const quotedTotal = result.items.reduce((sum, item) => sum + item.price * item.qty, 0);
        if (Math.abs(quotedTotal - result.total) > 0.005) {
          throw new Error('The checkout service returned an invalid order total.');
        }
        quote = result;
      }
    } catch (error) {
      console.error('Unable to get a ShopNest checkout quote.', error);
      setFeedback(error instanceof Error ? error.message : 'Checkout failed. Please try again.');
      submittingRef.current = false;
      setIsSubmitting(false);
      return;
    }

    const order = {
      id: quote.id,
      createdAt: quote.createdAt,
      status: 'received',
      total: quote.total,
      customer: cleanCustomer,
      paymentMethod,
      items: quote.items,
    };
    try {
      localStorage.setItem(ordersKey(currentUser.email), JSON.stringify([order, ...existingOrders]));
    } catch (error) {
      console.error('Unable to save the ShopNest order.', error);
      setFeedback('Your order could not be saved in this browser. Check storage and try again.');
      submittingRef.current = false;
      setIsSubmitting(false);
      return;
    }
    try {
      localStorage.setItem(cartKey(currentUser.email), '[]');
    } catch (error) {
      console.error('Unable to clear the ShopNest cart after checkout.', error);
      setLoadWarning('Your order was saved, but the cart could not be cleared in browser storage.');
    }
    setCart([]);
    setLastOrder(order);
    setFeedback('');
    setCheckoutView('success');
    submittingRef.current = false;
    setIsSubmitting(false);
  }

  return (
    <div className={`app-shell ${view === 'home' && !itemsVisible ? 'home-landing-shell' : ''}`}>
      <SiteHeader currentUser={currentUser} activePage="home" />
      <main id="home" className="main-board">
        <aside className="sidebar" id="categories" aria-label="Grocery categories">
          <h2 className="sidebar-title">Categories</h2>
          <ul className="category-list">
            {categories.map((entry) => (
              <li key={entry}>
                <button className={`category-item ${category === entry ? 'active' : ''}`} type="button" onClick={() => { setCategory(entry); setSearch(''); setItemsVisible(true); setView('home'); if (window.location.hash === '#deals') window.location.hash = '#categories'; }}>
                  <span className="cat-mini-badge" aria-hidden="true">{entry === 'Fruits' ? '🍎' : entry === 'Vegetables' ? '🥬' : entry === 'Drinks' ? '🥤' : entry === 'Meats' ? '🥩' : '🥖'}</span>
                  <span>{entry}</span>
                </button>
              </li>
            ))}
          </ul>
          <button className="shopping-cart-btn" type="button" onClick={openCart}>
            <img className="cart-icon" src="assets/cart-icon.svg" alt="" />
            <span>Cart</span>
            {count > 0 && <span className="cart-count-pill">{count}</span>}
          </button>
        </aside>

        <section className="content-area" aria-label="ShopNest groceries">
          {view === 'home' ? (
            <>
              {!itemsVisible && (
                <>
                  <section className="hero-banner">
                    <div className="hero-copy">
                      <p className="hero-eyebrow"><span aria-hidden="true" /> SHOPNEST SUPERMARKET</p>
                      <h1 className="hero-title">Fresh finds for<br />a happier home.</h1>
                      <p className="hero-subtitle">Good food, picked with care.</p>
                    </div>
                    <div className="hero-illustration" aria-hidden="true"><img src="assets/girl-hero-section.png" alt="" /></div>
                  </section>
                  <section className="home-advertisement" aria-labelledby="home-ad-title">
                    <div className="home-ad-copy">
                      <p className="home-ad-eyebrow">WELCOME TO SHOPNEST SUPERMARKET</p>
                      <h2 id="home-ad-title">Good food for every kind of day.</h2>
                      <p>Explore colorful produce, bakery favorites, quality meats, and everyday essentials for your table.</p>
                      <button className="home-ad-button" type="button" onClick={() => { setCategory(''); setSearch(''); setItemsVisible(true); }}>
                        Shop all groceries <span aria-hidden="true">→</span>
                      </button>
                      <p className="home-ad-note">Your neighborhood basket starts here.</p>
                    </div>
                    <div className="home-ad-foods" aria-label="A taste of what you will find at ShopNest">
                      {advertisementProducts.map((item) => (
                        <button
                          className="home-ad-food-card"
                          key={item.id}
                          type="button"
                          aria-label={`Browse ${item.category}, including ${item.name}`}
                          onClick={() => { setCategory(item.category); setSearch(''); setItemsVisible(true); }}
                        >
                          <img src={item.image} alt="" loading="lazy" />
                          <span className="home-ad-food-category">{item.category}</span>
                          <span className="home-ad-food-name">{item.name}</span>
                          <span className="home-ad-food-footer"><strong>{currency(item.price)}</strong><span aria-hidden="true">Shop →</span></span>
                        </button>
                      ))}
                    </div>
                  </section>
                </>
              )}
              {itemsVisible && <section className="items-drawer">
                <div className="drawer-header">
                  <h2 className="drawer-title">{category ? `${category} — Fresh Picks` : (search.trim() ? `Search Results for "${search.trim()}"` : 'All Fresh Groceries')}</h2>
                  <button className="close-drawer-btn" type="button" onClick={() => { setCategory(''); setSearch(''); setItemsVisible(false); window.history.replaceState(null, '', window.location.pathname); }}>Close</button>
                </div>
                {visibleProducts.length ? (
                  <div className="items-grid">
                    {visibleProducts.map((item) => (
                      <article className="product-card" key={item.id}>
                        <div className="product-image-frame">
                          <button className="product-open-btn product-image-button" type="button" onClick={() => { setSelectedProduct(item); setDetailQuantity(1); }} aria-label={`View ${item.name} details`}><img className="product-image" src={item.image} alt={item.name} loading="lazy" /></button>
                          <button className="add-to-cart-btn" type="button" onClick={() => addToCart(item)} aria-label={`Add ${item.name} to cart`}>+ Add</button>
                        </div>
                        <div className="product-details">
                          <button className="product-open-btn product-text-button" type="button" onClick={() => { setSelectedProduct(item); setDetailQuantity(1); }}>
                            <span className="product-price">{currency(item.price)}</span>
                            <span className="product-name">{item.name}</span>
                            {item.description && <span className="product-description">{item.description}</span>}
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : <p className="empty-cart-msg">No groceries matched your search.</p>}
              </section>}
            </>
          ) : (
            <section id="deals" className="deals-view">
              <div className="deals-heading"><p className="deals-eyebrow">SHOPNEST OFFERS</p><h1>Deals</h1></div>
              <div className="deal-card-grid">
                <article className="deal-card deal-card-voucher"><span className="deal-card-label">GROCERY VOUCHER</span><p className="deal-card-copy">Spend over <strong>₱2000</strong> and get</p><h2><span className="deal-highlight">25%</span> Discount voucher</h2><button className="deal-shop-button" type="button" onClick={() => { setItemsVisible(true); setCategory(''); setView('home'); window.location.hash = '#categories'; }}>Browse groceries</button></article>
                <article className="deal-card deal-card-welcome"><span className="deal-card-label">WELCOME OFFER</span><p className="deal-card-copy">15% off when purchasing</p><h2><span className="deal-highlight">15%</span> off</h2><p className="deal-card-condition">New users only</p><button className="deal-shop-button" type="button" onClick={() => { setItemsVisible(true); setCategory(''); setView('home'); window.location.hash = '#categories'; }}>Browse groceries</button></article>
              </div>
              <p className="deals-demo-note">Offers are examples for this demo and are not applied at checkout.</p>
            </section>
          )}
        </section>
      </main>

      {selectedProduct && (
        <div className="product-detail-modal" role="dialog" aria-modal="true" aria-labelledby="product-detail-name" onClick={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null); }}>
          <section className="product-detail-card">
            <button className="product-detail-close" type="button" onClick={() => setSelectedProduct(null)} aria-label="Close product details">×</button>
            <div className="product-detail-image-wrap"><img className="product-detail-image" src={selectedProduct.image} alt={selectedProduct.name} /></div>
            <div className="product-detail-info">
              <p className="product-detail-category">{selectedProduct.category}</p>
              <p className="product-detail-price">{currency(selectedProduct.price)}</p>
              <h2 className="product-detail-name" id="product-detail-name">{selectedProduct.name}</h2>
              <p className="product-detail-note">{selectedProduct.description || 'Fresh picks, ready for your basket.'}</p>
              <div className="product-quantity-row"><span className="product-quantity-label">Quantity</span><div className="product-quantity-control" role="group" aria-label="Select product quantity">
                <button className="product-quantity-btn" type="button" onClick={() => setDetailQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity" disabled={detailQuantity <= 1}>−</button>
                <output className="product-quantity-value" aria-live="polite">{detailQuantity}</output>
                <button className="product-quantity-btn" type="button" onClick={() => setDetailQuantity((value) => Math.min(99, value + 1))} aria-label="Increase quantity" disabled={detailQuantity >= 99}>+</button>
              </div></div>
              <button className="product-detail-add" type="button" onClick={() => { addToCart(selectedProduct, detailQuantity); setSelectedProduct(null); }}>Add to Cart</button>
            </div>
          </section>
        </div>
      )}

      {cartOpen && (
        <div className="cart-modal" role="dialog" aria-modal="true" aria-label="ShopNest checkout">
          <section ref={cartCardRef} className={`cart-modal-card ${checkoutView !== 'cart' ? 'is-checkout-flow' : ''} ${checkoutView === 'review' && cart.length <= 4 ? 'is-compact-order' : ''}`}>
            {checkoutView === 'cart' && (
              <>
                <div className="cart-modal-header"><h2 className="drawer-title">Your Items</h2><button className="cart-close-btn" type="button" onClick={closeCart} aria-label="Close checkout">×</button></div>
                <div className="cart-items-list">
                  {cart.length === 0 ? <p className="empty-cart-msg">Your cart is empty. Add some fresh groceries to get started.</p> : cart.map((item) => (
                    <div className="cart-item-row" key={item.id}>
                      <div className="cart-item-image-wrap"><img className="cart-item-image" src={item.image} alt="" /></div>
                      <div className="cart-item-info"><strong className="cart-item-name">{item.name}</strong><span className="cart-item-stock">In Stock</span>
                        <div className="cart-quantity-control" role="group" aria-label={`Quantity for ${item.name}`}>
                          <button className="cart-quantity-btn" type="button" onClick={() => changeQuantity(item.id, -1)} aria-label={`Decrease ${item.name} quantity`} disabled={item.qty <= 1}>−</button>
                          <span className="cart-quantity-value">{item.qty}</span>
                          <button className="cart-quantity-btn" type="button" onClick={() => changeQuantity(item.id, 1)} aria-label={`Increase ${item.name} quantity`} disabled={item.qty >= 99}>+</button>
                        </div>
                      </div>
                      <div className="cart-item-actions"><strong className="cart-item-line-price">{currency(item.price * item.qty)}</strong><button className="cart-item-remove" type="button" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name} from cart`}>×</button></div>
                    </div>
                  ))}
                </div>
                <p className="cart-feedback" role="status">{storageError || loadWarning || feedback}</p>
                <div className="cart-modal-footer"><div className="cart-summary-copy"><h3>Subtotal</h3><p>Prices are in PHP. Delivery and payment are not included.</p></div><strong className="cart-total">{currency(total)}</strong></div>
                <div className="cart-checkout-actions"><button className="checkout-btn" type="button" disabled={!cart.length} onClick={() => { setCheckoutView('review'); setFeedback(''); }}>Checkout</button></div>
              </>
            )}
            {checkoutView === 'review' && (
              <form className="checkout-review-layout" onSubmit={placeOrder}>
                <header className="checkout-page-header"><span aria-hidden="true" /><h2>Order Summary</h2><button className="cart-close-btn" type="button" onClick={closeCart} aria-label="Close order summary">×</button></header>
                <div className="checkout-review-main">
                  <section className="checkout-address-card">
                    <h3>Delivery address</h3>
                    <div className="checkout-address-content">
                      <img className="checkout-profile-picture" src={profilePicture} alt="" />
                      <p><strong>{customer.name}</strong>{customer.phone && <span> ({customer.phone})</span>}<br />{customer.address}</p>
                    </div>
                  </section>
                  <section className="checkout-items-card">
                    <h3>Your items</h3>
                    <div className="checkout-review-items">
                      {cart.map((item) => (
                        <div className="checkout-review-item" key={item.id}>
                          <img src={item.image} alt="" />
                          <div>
                            <h4>{item.name}</h4>
                            <p>Quantity: {item.qty}</p>
                          </div>
                          <strong>{currency(item.price * item.qty)}</strong>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
                <aside className="checkout-review-sidebar">
                  <section className="checkout-side-card checkout-order-details-card"><h3>Order Details</h3><div className="checkout-cost-row"><span>Item total</span><strong>{currency(total)}</strong></div><div className="checkout-cost-row"><span>Delivery fee</span><strong>Not available</strong></div><div className="checkout-subtotal-row"><span>Subtotal</span><strong>{currency(total)}</strong></div><p className="checkout-side-note">No delivery fee or payment is processed by this browser demo.</p></section>
                  <fieldset className="checkout-side-card checkout-payment-card">
                    <legend>Payment Method</legend>
                    <label className="checkout-payment-option">
                      <input type="radio" name="paymentMethod" value="cash_on_delivery" checked={paymentMethod === 'cash_on_delivery'} onChange={() => setPaymentMethod('cash_on_delivery')} />
                      <span>Cash &amp; Delivery</span>
                    </label>
                    <button className="checkout-payment-category" type="button" aria-expanded={expandedPaymentCategory === 'ewallets'} onClick={() => setExpandedPaymentCategory((current) => current === 'ewallets' ? '' : 'ewallets')}>E-Wallets <span aria-hidden="true">{expandedPaymentCategory === 'ewallets' ? '−' : '+'}</span></button>
                    {expandedPaymentCategory === 'ewallets' && (
                      <div className="checkout-payment-suboptions">
                        {['gcash', 'maya'].map((method) => (
                          <label className="checkout-payment-option" key={method}>
                            <input type="radio" name="paymentMethod" value={method} checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} />
                            <span>{paymentMethodLabels[method]}</span>
                          </label>
                        ))}
                      </div>
                    )}
                    <button className="checkout-payment-category" type="button" aria-expanded={expandedPaymentCategory === 'cards'} onClick={() => setExpandedPaymentCategory((current) => current === 'cards' ? '' : 'cards')}>Cards &amp; Banking <span aria-hidden="true">{expandedPaymentCategory === 'cards' ? '−' : '+'}</span></button>
                    {expandedPaymentCategory === 'cards' && (
                      <div className="checkout-payment-suboptions">
                        {['credit_debit_card', 'online_banking_instapay', 'qr_ph'].map((method) => (
                          <label className="checkout-payment-option" key={method}>
                            <input type="radio" name="paymentMethod" value={method} checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} />
                            <span>{paymentMethodLabels[method]}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </fieldset>
                  <button className="checkout-btn checkout-place-order-btn" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Placing order...' : 'Place order'}</button>
                  <p className="checkout-form-error" role="alert">{feedback}</p>
                </aside>
              </form>
            )}
            {checkoutView === 'success' && (
              <section className="checkout-success-view">
                <button className="cart-close-btn" type="button" onClick={closeCart} aria-label="Close order confirmation">×</button>
                <div className="checkout-success-content">
                  <div className="checkout-success-icon" aria-hidden="true">✓</div>
                  <h2>Order submitted</h2>
                  <p>Your order has been saved.</p>
                  <button className="checkout-btn" type="button" onClick={() => setCheckoutView('placed')}>View order</button>
                  <a className="checkout-orders-link" href="orders.html">Go to My Orders</a>
                </div>
              </section>
            )}
            {checkoutView === 'placed' && lastOrder && (
              <section className="checkout-order-view">
                <header className="checkout-page-header"><span aria-hidden="true" /><div><h2>Order placed</h2>{arrivalLabel(lastOrder) && <p className="checkout-arrival">{arrivalLabel(lastOrder)}</p>}</div><button className="cart-close-btn" type="button" onClick={closeCart} aria-label="Close placed order">×</button></header>
                <div className="checkout-placed-order-content">
                  <section className="checkout-address-card">
                    <h3>Delivery address</h3>
                    <div className="checkout-address-content">
                      <img className="checkout-profile-picture" src={profilePicture} alt="" />
                      <p><strong>{lastOrder.customer.name}</strong>{lastOrder.customer.phone && <span> ({lastOrder.customer.phone})</span>}<br />{lastOrder.customer.address}</p>
                    </div>
                    <button className="checkout-change-address" type="button" onClick={changePlacedAddress}>Change Address</button>
                  </section>
                  <section className="checkout-placed-order-card">
                    <div className="checkout-placed-order-heading"><h3>Items in your order</h3><span>{placedOrderItemCount} {placedOrderItemCount === 1 ? 'item' : 'items'}</span></div>
                    <div className="checkout-placed-order-items">
                      {lastOrder.items.map((item) => (
                        <div className="checkout-placed-order-item" key={item.id}>
                          <img src={item.image || 'assets/shopnest-favicon.svg'} alt="" />
                          <span><strong>{item.name}</strong><br />×{item.qty}</span>
                          <strong>{currency(item.price * item.qty)}</strong>
                        </div>
                      ))}
                    </div>
                    <div className="checkout-placed-order-meta"><span>{paymentMethodLabels[lastOrder.paymentMethod] || 'Payment method unavailable'}</span><strong>{currency(lastOrder.total)}</strong></div>
                  </section>
                </div>
                <aside className="checkout-featured-section">
                  <h3>Featured Products</h3>
                  <p className="checkout-featured-intro">A few handpicked favorites for your next basket.</p>
                  <div className="checkout-featured-products">
                    {advertisementProducts.map((item) => (
                      <article className="checkout-featured-card" key={item.id}>
                        <img src={item.image} alt={item.name} />
                        <div className="checkout-featured-card-copy"><p>{item.name}</p><strong>{currency(item.price)}</strong><button className="checkout-featured-add" type="button" onClick={() => { addToCart(item); setCheckoutView('cart'); }}>+ ADD</button></div>
                      </article>
                    ))}
                  </div>
                </aside>
              </section>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
