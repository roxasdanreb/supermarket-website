import React, { useEffect, useMemo, useState } from 'react';
import {
  AdminApiError,
  getAdminOverview,
  getAdminSession,
  issuePasswordResetCode,
  saveAdminInventory,
  setupAdmin,
  signInAdmin,
  signOutAdmin,
} from './adminApi.js';

function countExpiring(products, windowDays) {
  return products.filter((product) => {
    const days = getExpiryDays(product.expiresAt);
    return days != null && days <= windowDays;
  }).length;
}

function currency(amount) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'PHP' }).format(amount);
}

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getExpiryDays(value) {
  if (!value) return null;
  const today = new Date(`${dateKey(new Date())}T00:00:00Z`);
  const expiry = new Date(`${value}T00:00:00Z`);
  if (!Number.isFinite(expiry.getTime())) return null;
  return Math.floor((expiry.getTime() - today.getTime()) / 86_400_000);
}

function inventoryStatus(product, threshold) {
  const daysUntilExpiry = getExpiryDays(product.expiresAt);
  if (daysUntilExpiry != null && daysUntilExpiry < 0) return { label: 'Expired', className: 'is-expired' };
  if (product.stock === 0) return { label: 'Out of stock', className: 'is-low' };
  if (product.stock != null && product.stock <= threshold) return { label: 'Low stock', className: 'is-low' };
  if (daysUntilExpiry != null && daysUntilExpiry <= 7) return { label: 'Expiring soon', className: 'is-warning' };
  if (product.stock == null) return { label: 'Set inventory', className: 'is-setup' };
  return { label: 'Healthy', className: 'is-healthy' };
}

function MetricCard({ label, value, detail, tone = '' }) {
  return (
    <article className={`admin-metric-card ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

export default function AdminPage() {
  const [phase, setPhase] = useState('checking');
  const [configured, setConfigured] = useState(true);
  const [adminEmail, setAdminEmail] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmSetupPassword, setConfirmSetupPassword] = useState('');
  const [data, setData] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All departments');
  const [drafts, setDrafts] = useState({});
  const [savingProductId, setSavingProductId] = useState(null);
  const [rowFeedback, setRowFeedback] = useState({});
  const [feedback, setFeedback] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);
  const [setupBusy, setSetupBusy] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [resetCodeVisible, setResetCodeVisible] = useState(false);
  const [resetBusy, setResetBusy] = useState(false);
  const [resetFeedback, setResetFeedback] = useState('');
  const [resetFeedbackType, setResetFeedbackType] = useState('');
  const [resetCodeLifetime, setResetCodeLifetime] = useState(15);

  useEffect(() => {
    if (!resetCode) return undefined;
    const timer = window.setTimeout(() => {
      setResetCode('');
      setResetCodeVisible(false);
      setResetFeedback('The recovery code expired. Issue a new code if account verification is complete.');
      setResetFeedbackType('is-error');
    }, resetCodeLifetime * 60_000);
    return () => window.clearTimeout(timer);
  }, [resetCode, resetCodeLifetime]);

  useEffect(() => {
    let active = true;
    getAdminSession()
      .then((session) => {
        if (!active) return;
        setConfigured(session.configured);
        if (session.authenticated) {
          setAdminEmail(session.email);
          setPhase('dashboard');
        } else {
          setPhase('login');
        }
      })
      .catch((error) => {
        if (!active) return;
        setFeedback(error.message);
        setPhase('error');
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (phase !== 'dashboard') return undefined;
    let active = true;
    async function refresh() {
      try {
        const overview = await getAdminOverview();
        if (active) {
          setData(overview);
          setFeedback('');
        }
      } catch (error) {
        if (active) handleAdminError(error);
      }
    }
    refresh();
    const timer = window.setInterval(refresh, 30_000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [phase]);

  const products = data?.products || [];
  const categories = useMemo(() => (
    ['All departments', ...new Set(products.map((product) => product.category))]
  ), [products]);
  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'All departments' || product.category === category;
    const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  }), [category, products, search]);
  const lowStockCount = products.filter((product) => product.stock != null
    && product.stock <= (data?.lowStockThreshold ?? 5)).length;
  const expiryAlertCount = countExpiring(products, data?.expiryWindowDays ?? 7);

  function handleAdminError(error) {
    if (error instanceof AdminApiError && error.status === 401) {
      setData(null);
      setAdminEmail('');
      setFeedback('Your staff session expired. Sign in again.');
      setPhase('login');
      return;
    }
    setFeedback(error.message);
  }

  async function refreshOverview() {
    try {
      setData(await getAdminOverview());
      setFeedback('');
    } catch (error) {
      handleAdminError(error);
    }
  }

  async function submitLogin(event) {
    event.preventDefault();
    setLoginBusy(true);
    setFeedback('');
    try {
      const session = await signInAdmin(email.trim(), password);
      setAdminEmail(session.email);
      setPassword('');
      setPhase('dashboard');
    } catch (error) {
      setFeedback(error.message);
    } finally {
      setLoginBusy(false);
    }
  }

  async function submitSetup(event) {
    event.preventDefault();
    if (password.length < 6 || password.length > 256) {
      setFeedback('Choose an admin password between 6 and 256 characters for this demo.');
      return;
    }
    if (password !== confirmSetupPassword) {
      setFeedback('The admin passwords do not match.');
      return;
    }
    setSetupBusy(true);
    setFeedback('');
    try {
      const session = await setupAdmin(email.trim(), password);
      setConfigured(true);
      setAdminEmail(session.email);
      setPassword('');
      setConfirmSetupPassword('');
      setPhase('dashboard');
    } catch (error) {
      setFeedback(error.message);
    } finally {
      setSetupBusy(false);
    }
  }

  async function logout() {
    try {
      await signOutAdmin();
      setData(null);
      setAdminEmail('');
      setFeedback('You have been signed out of this browser’s demo session.');
      setPhase('login');
    } catch (error) {
      handleAdminError(error);
    }
  }

  function getDraft(product) {
    return drafts[product.id] || {
      stock: product.stock == null ? '' : String(product.stock),
      expiresAt: product.expiresAt || '',
    };
  }

  function updateDraft(product, field, value) {
    setDrafts((previous) => ({
      ...previous,
      [product.id]: { ...getDraft(product), [field]: value },
    }));
  }

  async function submitInventory(event, product) {
    event.preventDefault();
    const draft = getDraft(product);
    if (!/^\d+$/.test(draft.stock)) {
      setRowFeedback((previous) => ({ ...previous, [product.id]: 'Enter a whole-number stock count.' }));
      return;
    }

    setSavingProductId(product.id);
    setRowFeedback((previous) => ({ ...previous, [product.id]: '' }));
    try {
      const saved = await saveAdminInventory({
        productId: String(product.id),
        stock: draft.stock,
        expiresAt: draft.expiresAt,
      });
      setData((previous) => ({
        ...previous,
        products: previous.products.map((entry) => (
          entry.id === product.id ? { ...entry, stock: saved.stock, expiresAt: saved.expiresAt } : entry
        )),
      }));
      setDrafts((previous) => {
        const next = { ...previous };
        delete next[product.id];
        return next;
      });
      setRowFeedback((previous) => ({ ...previous, [product.id]: 'Saved' }));
    } catch (error) {
      if (error instanceof AdminApiError && error.status === 401) handleAdminError(error);
      else setRowFeedback((previous) => ({ ...previous, [product.id]: error.message }));
    } finally {
      setSavingProductId(null);
    }
  }

  async function submitPasswordReset(event) {
    event.preventDefault();
    setResetBusy(true);
    setResetCode('');
    setResetCodeVisible(false);
    setResetFeedback('');
    try {
      const result = await issuePasswordResetCode(resetEmail.trim());
      setResetCode(result.code);
      setResetCodeLifetime(result.expiresInMinutes);
      setResetFeedback(`A single-use code is ready. It expires in ${result.expiresInMinutes} minutes.`);
      setResetFeedbackType('is-success');
    } catch (error) {
      if (error instanceof AdminApiError && error.status === 401) handleAdminError(error);
      setResetFeedback(error.message);
      setResetFeedbackType('is-error');
    } finally {
      setResetBusy(false);
    }
  }

  async function copyPasswordResetCode() {
    try {
      await navigator.clipboard.writeText(resetCode);
      setResetFeedback('Recovery code copied. Deliver it only after verifying the account owner.');
      setResetFeedbackType('is-success');
    } catch (error) {
      console.error('Unable to copy the password recovery code.', error);
      setResetFeedback('The code could not be copied. Reveal it and copy it manually.');
      setResetFeedbackType('is-error');
    }
  }

  if (phase === 'checking') {
    return <main className="admin-screen"><p className="admin-loading">Checking demo staff access…</p></main>;
  }

  if (phase === 'error') {
    return (
      <main className="admin-screen">
        <section className="admin-login-card">
          <a className="admin-brand" href="home.html"><img src="assets/shopnest-logo.svg" alt="ShopNest" /></a>
          <p className="admin-eyebrow">STAFF ACCESS</p>
          <h1>ShopNest Operations</h1>
          <p className="admin-login-copy">{feedback}</p>
          <a className="admin-secondary-link" href="home.html">Return to ShopNest</a>
        </section>
      </main>
    );
  }

  if (phase === 'login') {
    return (
      <main className="admin-screen">
        <section className="admin-login-card">
          <a className="admin-brand" href="home.html"><img src="assets/shopnest-logo.svg" alt="ShopNest" /></a>
          <p className="admin-eyebrow">DEMO STAFF AREA</p>
          <h1>ShopNest Operations</h1>
          <p className="admin-login-copy">{configured
            ? 'Sign in with your browser demo account to manage freshness, inventory, and account recovery.'
            : 'Create the admin account once in this browser. After setup, use these credentials whenever you open the staff page.'}</p>
          {!configured && <p className="admin-config-warning" role="status">Demo-only login. Account data stays in this browser and is not secure for a live website.</p>}
          {feedback && <p className="admin-feedback is-error" role="alert">{feedback}</p>}
          {configured ? (
            <form className="admin-login-form" onSubmit={submitLogin}>
              <label htmlFor="admin-email">Admin email</label>
              <input id="admin-email" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required />
              <label htmlFor="admin-password">Admin password</label>
              <input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
              <button type="submit" disabled={loginBusy}>{loginBusy ? 'Checking…' : 'Sign in'}</button>
            </form>
          ) : (
            <form className="admin-login-form" onSubmit={submitSetup}>
              <label htmlFor="admin-email">Admin email</label>
              <input id="admin-email" type="email" autoComplete="username" maxLength="254" value={email} onChange={(event) => setEmail(event.target.value)} required />
              <label htmlFor="admin-password">Create admin password (6+ characters)</label>
              <input id="admin-password" type="password" autoComplete="new-password" minLength="6" maxLength="256" value={password} onChange={(event) => setPassword(event.target.value)} required />
              <label htmlFor="admin-confirm-password">Confirm admin password</label>
              <input id="admin-confirm-password" type="password" autoComplete="new-password" minLength="6" maxLength="256" value={confirmSetupPassword} onChange={(event) => setConfirmSetupPassword(event.target.value)} required />
              <button type="submit" disabled={setupBusy}>{setupBusy ? 'Setting up…' : 'Create admin account'}</button>
            </form>
          )}
          <a className="admin-secondary-link" href="home.html">Return to ShopNest</a>
        </section>
      </main>
    );
  }

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <a className="admin-brand" href="home.html"><img src="assets/shopnest-logo.svg" alt="ShopNest" /></a>
        <div className="admin-topbar-title"><span>STAFF CONSOLE</span><strong>Store Operations</strong></div>
        <div className="admin-account-actions">
          <span className="admin-session-label">Browser demo · {adminEmail}</span>
          <button type="button" onClick={logout}>Sign out</button>
        </div>
      </header>
      <main className="admin-dashboard">
        <section className="admin-welcome">
          <div>
            <p className="admin-eyebrow">SHOPNEST · GROCERY OPERATIONS</p>
            <h1>Freshness Radar</h1>
            <p>Keep shelves ready with low-stock and approaching-expiry alerts.</p>
          </div>
          <button className="admin-refresh-btn" type="button" onClick={refreshOverview}>Refresh overview</button>
        </section>

        {feedback && <p className="admin-feedback is-error" role="alert">{feedback}</p>}
        {!data ? (
          <p className="admin-loading" role="status">Loading store operations…</p>
        ) : (
          <>
            <section className="admin-metrics" aria-label="Store overview">
              <MetricCard label="Orders in this browser" value={data.orders.count} detail="Saved ShopNest demo order history" />
              <MetricCard label="Orders today" value={data.orders.todayCount} detail="Based on this browser’s saved orders" />
              <MetricCard label="Sales today" value={currency(data.orders.todaySales)} detail="Based on browser demo order totals" tone="is-accent" />
              <MetricCard label="Low stock" value={lowStockCount} detail={`At or below ${data.lowStockThreshold} units`} tone={lowStockCount ? 'is-alert' : ''} />
              <MetricCard label="Expiry watch" value={expiryAlertCount} detail={`Expired or due within ${data.expiryWindowDays} days`} tone={expiryAlertCount ? 'is-alert' : ''} />
            </section>

            <section className="admin-panel" aria-labelledby="inventory-title">
              <div className="admin-panel-heading">
                <div><p className="admin-eyebrow">INVENTORY HEALTH</p><h2 id="inventory-title">Shelf watch</h2><p>Set current stock and the nearest batch expiry for each product.</p></div>
                <span className="admin-product-count">{filteredProducts.length} products</span>
              </div>
              <div className="admin-filters">
                <label className="sr-only" htmlFor="inventory-search">Search products</label>
                <input id="inventory-search" type="search" placeholder="Search products or departments" value={search} onChange={(event) => setSearch(event.target.value)} />
                <label className="sr-only" htmlFor="inventory-category">Filter by department</label>
                <select id="inventory-category" value={category} onChange={(event) => setCategory(event.target.value)}>
                  {categories.map((entry) => <option key={entry}>{entry}</option>)}
                </select>
              </div>
              <div className="admin-table-wrap">
                <table className="admin-inventory-table">
                  <thead><tr><th>Product</th><th>Department</th><th>Status</th><th>Stock</th><th>Nearest expiry</th><th>Action</th></tr></thead>
                  <tbody>
                    {filteredProducts.map((product) => {
                      const status = inventoryStatus(product, data.lowStockThreshold);
                      const draft = getDraft(product);
                      return (
                        <tr key={product.id}>
                          <td data-label="Product"><strong>{product.name}</strong><small>SKU {product.id}</small></td>
                          <td data-label="Department">{product.category}</td>
                          <td data-label="Status"><span className={`admin-status ${status.className}`}>{status.label}</span></td>
                          <td data-label="Stock"><label className="sr-only" htmlFor={`stock-${product.id}`}>Stock for {product.name}</label><input id={`stock-${product.id}`} className="admin-table-input stock-input" type="number" min="0" max="1000000" step="1" value={draft.stock} onChange={(event) => updateDraft(product, 'stock', event.target.value)} /></td>
                          <td data-label="Nearest expiry"><label className="sr-only" htmlFor={`expiry-${product.id}`}>Nearest expiry for {product.name}</label><input id={`expiry-${product.id}`} className="admin-table-input expiry-input" type="date" value={draft.expiresAt} onChange={(event) => updateDraft(product, 'expiresAt', event.target.value)} /></td>
                          <td data-label="Action"><div className="admin-row-action"><button type="button" onClick={(event) => submitInventory(event, product)} disabled={savingProductId === product.id}>{savingProductId === product.id ? 'Saving…' : 'Save'}</button><span role="status">{rowFeedback[product.id] || ''}</span></div></td>
                        </tr>
                      );
                    })}
                    {!filteredProducts.length && <tr><td className="admin-no-results" colSpan="6">No products match these filters.</td></tr>}
                  </tbody>
                </table>
              </div>
              <p className="admin-storage-note">Inventory updates are saved only in this browser. Stock and expiry values are demo data and must be maintained by staff.</p>
            </section>

            <section className="admin-panel" aria-labelledby="recent-orders-title">
              <div className="admin-panel-heading">
                <div><p className="admin-eyebrow">CHECKOUT ACTIVITY</p><h2 id="recent-orders-title">Recent orders</h2><p>Totals are read from this browser’s demo order history; customer contact details are not shown.</p></div>
              </div>
              {data.orders.recent.length ? (
                <div className="admin-table-wrap"><table className="admin-orders-table"><thead><tr><th>Order</th><th>Placed</th><th>Items</th><th>Total</th></tr></thead><tbody>
                  {data.orders.recent.map((order) => <tr key={order.id}><td><strong>{order.id}</strong></td><td>{new Date(order.createdAt).toLocaleString()}</td><td>{order.itemCount}</td><td>{currency(order.total)}</td></tr>)}
                </tbody></table></div>
              ) : <p className="admin-empty">No orders are saved in this browser yet.</p>}
            </section>

            <section className="admin-panel" aria-labelledby="password-reset-title">
              <div className="admin-panel-heading">
                <div><p className="admin-eyebrow">STAFF-VERIFIED DEMO RECOVERY</p><h2 id="password-reset-title">Issue a recovery code</h2><p>Verify the requester outside this demo before issuing a code. Codes are one-time, expire after 15 minutes, and are not emailed.</p></div>
              </div>
              <form className="admin-reset-form" onSubmit={submitPasswordReset}>
                <label htmlFor="reset-account-email">Account email</label>
                <input id="reset-account-email" type="email" autoComplete="email" maxLength="254" value={resetEmail} onChange={(event) => setResetEmail(event.target.value)} required />
                <button type="submit" disabled={resetBusy}>{resetBusy ? 'Generating…' : 'Generate one-time code'}</button>
              </form>
              {resetCode && (
                <div className="admin-reset-code">
                  <label htmlFor="issued-reset-code">Recovery code · expires in {resetCodeLifetime} minutes</label>
                  <div className="admin-reset-code-actions">
                    <input id="issued-reset-code" type={resetCodeVisible ? 'text' : 'password'} value={resetCode} readOnly autoComplete="off" />
                    <button type="button" onClick={() => setResetCodeVisible((visible) => !visible)}>{resetCodeVisible ? 'Hide' : 'Reveal'}</button>
                    <button type="button" onClick={copyPasswordResetCode}>Copy</button>
                  </div>
                </div>
              )}
              {resetFeedback && <p className={`admin-feedback ${resetFeedbackType}`} role="status">{resetFeedback}</p>}
              <p className="admin-storage-note">This demo changes the password only in the same browser’s local account data. Recovery codes stay in this browser and are removed after use or expiry.</p>
            </section>
          </>
        )}
        <footer className="admin-footer">ShopNest browser demo tools · Updates automatically every 30 seconds · This page is not linked in customer navigation.</footer>
      </main>
    </div>
  );
}
