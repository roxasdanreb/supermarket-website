import React, { useEffect, useState } from 'react';
import SiteHeader from './SiteHeader.jsx';
import { getOrderStageIndex, getOrderStatusLabel, ORDER_STAGES, synchronizeOrderProgress } from './orderProgress.js';

function currency(amount) {
  return window.ShopNestI18n
    ? window.ShopNestI18n.formatCurrency(amount)
    : `₱ ${Number(amount).toFixed(2)}`;
}

function readOrders(email) {
  const key = `shopnest_orders_${encodeURIComponent(email.toLowerCase())}`;
  try {
    const orders = JSON.parse(localStorage.getItem(key) || '[]');
    if (!Array.isArray(orders)) return { orders: [], error: 'Saved order data is invalid.' };
    const valid = orders.filter((order) => order
      && typeof order.id === 'string'
      && typeof order.createdAt === 'string'
      && Number.isFinite(Date.parse(order.createdAt))
      && Number.isFinite(order.total)
      && Array.isArray(order.items)
      && order.items.every((item) => item && typeof item.name === 'string'
        && Number.isInteger(item.qty) && item.qty > 0
        && Number.isFinite(item.price) && item.price >= 0));
    if (orders.length && !valid.length) return { orders: [], error: 'Saved order data is incomplete.' };
    valid.sort((first, second) => Date.parse(second.createdAt) - Date.parse(first.createdAt));
    return { orders: valid, error: '' };
  } catch (error) {
    console.error('Unable to read ShopNest order history.', error);
    return { orders: [], error: 'Saved order data could not be read in this browser.' };
  }
}

export default function OrdersPage({ currentUser }) {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState('');

  function refreshOrders() {
    const result = readOrders(currentUser.email);
    let updatedOrders = result.orders;
    let nextError = result.error;

    if (!result.error) {
      const synchronized = synchronizeOrderProgress(result.orders);
      updatedOrders = synchronized.orders;
      if (synchronized.changed) {
        const key = `shopnest_orders_${encodeURIComponent(currentUser.email.toLowerCase())}`;
        try {
          localStorage.setItem(key, JSON.stringify(updatedOrders));
        } catch (saveError) {
          console.error('Unable to save automatic ShopNest order progress.', saveError);
          nextError = 'Automatic order progress could not be saved in this browser.';
        }
      }
    }

    setOrders(updatedOrders);
    setError(nextError);
    setSelected((previous) => {
      if (!previous) return previous;
      return updatedOrders.find((order) => order.id === previous.id) || null;
    });
  }

  useEffect(() => {
    refreshOrders();
    const orderId = new URLSearchParams(window.location.search).get('order');
    if (orderId) {
      const saved = readOrders(currentUser.email).orders.find((order) => order.id === orderId);
      if (saved) setSelected(saved);
    }

    const key = `shopnest_orders_${encodeURIComponent(currentUser.email.toLowerCase())}`;
    const timer = window.setInterval(refreshOrders, 1000);
    function handleStorageChange(event) {
      if (event.key === key) refreshOrders();
    }
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [currentUser.email]);

  function removeOrder(order) {
    if (!window.confirm(`Remove order ${order.id} from your history? This does not cancel the order.`)) return;
    const key = `shopnest_orders_${encodeURIComponent(currentUser.email.toLowerCase())}`;
    const next = orders.filter((entry) => entry.id !== order.id);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setOrders(next);
      setSelected(null);
      setFeedback(`Order ${order.id} was removed from your history.`);
    } catch (saveError) {
      console.error('Unable to remove the ShopNest order.', saveError);
      setFeedback('This order could not be removed. Check browser storage and try again.');
    }
  }

  function dateLabel(date) {
    return new Intl.DateTimeFormat(window.ShopNestI18n?.getLanguage(), {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(date));
  }

  const statusLabel = getOrderStatusLabel;
  const currentStage = selected ? getOrderStageIndex(selected.status) : -1;

  return (
    <div className="app-shell orders-shell">
      <SiteHeader currentUser={currentUser} activePage="orders" />
      <main className="orders-page">
        {!selected ? (
          <section className="orders-view" aria-labelledby="orders-title">
            <div className="orders-heading"><p className="orders-eyebrow">YOUR SHOPNEST ACCOUNT</p><h1 id="orders-title">My Orders</h1><p>Review your purchases and open any order for its details.</p></div>
            <div className="orders-feedback" role="status">{error || feedback}</div>
            <div className="orders-list">
              {orders.length ? orders.map((order) => (
                <article className="orders-history-card" key={order.id}>
                  <div><h2 className="orders-card-id">ORDER {order.id}</h2><p className="orders-card-date">{dateLabel(order.createdAt)}</p><p className="orders-card-items">{order.items.reduce((sum, item) => sum + item.qty, 0)} item(s)</p></div>
                  <div className="orders-card-actions"><span className="orders-status">{statusLabel(order.status || 'received')}</span><strong className="orders-card-total">{currency(order.total)}</strong><button className="orders-view-button" type="button" onClick={() => setSelected(order)}>View order</button><button className="orders-remove-button" type="button" onClick={() => removeOrder(order)}>Remove</button></div>
                </article>
              )) : (
                <section className="orders-empty-card"><span className="orders-empty-icon" aria-hidden="true">✓</span><h2>No orders yet</h2><p>Your placed orders will appear here, ready to view whenever you need them.</p><a className="orders-shop-link" href="home.html">Browse groceries</a></section>
              )}
            </div>
          </section>
        ) : (
          <section className="orders-view order-details-view">
            <header className="order-details-header"><button className="orders-back-button" type="button" onClick={() => { setSelected(null); setFeedback(''); }}><span>←</span><span>My Orders</span></button><h1>Order details</h1><span aria-hidden="true" /></header>
            <div className="order-details-layout">
              <div className="order-main-column">
                <section className="order-info-card">
                  {new URLSearchParams(window.location.search).get('order') === selected.id && <div className="order-confirmation"><span className="order-confirmation-icon">✓</span><div><strong>Order submitted</strong><p>Your order has been saved.</p></div></div>}
                  <div className="order-status-heading"><div><h2>{selected.id}</h2><p className="order-placed-date">Placed {dateLabel(selected.createdAt)}</p></div><span className="orders-status">{statusLabel(selected.status || 'received')}</span></div>
                  <h3 className="order-address-title">Delivery address</h3><p className="order-address">{selected.customer?.name || ''}<br />{selected.customer?.phone || ''}<br />{selected.customer?.address || 'No address provided'}</p>
                </section>
                <section className="order-items-card"><h2>Items in this order</h2>{selected.items.map((item, index) => <div className="order-item" key={`${item.id || item.name}-${index}`}><img className="order-item-image" src={item.image || 'assets/shopnest-favicon.svg'} alt="" /><div><p className="order-item-name">{item.name}</p><p className="order-item-quantity">Quantity: {item.qty}</p></div><strong className="order-item-price">{currency(item.price * item.qty)}</strong></div>)}<div className="order-total"><span>Total</span><strong>{currency(selected.total)}</strong></div><p className="order-payment">Cash on delivery</p></section>
              </div>
              <aside className="order-aside-column"><section className="order-progress-card"><h2>Order progress</h2><ol className="order-progress">{ORDER_STAGES.map(([key, label, detail], index) => <li className={index < currentStage ? 'is-complete' : index === currentStage ? 'is-current' : ''} key={key}><span className="order-progress-marker" /><div><p className="order-progress-label">{label}</p><p className="order-progress-description">{detail}</p></div></li>)}</ol><p className="order-update-note">Demo progress updates automatically from the order time. Live store and courier updates are not connected.</p></section></aside>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
