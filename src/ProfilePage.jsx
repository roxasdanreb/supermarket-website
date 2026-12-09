import React, { useEffect, useMemo, useState } from 'react';
import SiteHeader from './SiteHeader.jsx';
import DeliveryMap from './DeliveryMap.jsx';
import { authRequest } from './authApi.js';
import { getOrderStatusLabel, getOrderTracking, ORDER_STAGES } from './orderProgress.js';

const languages = [
  ['en', 'English'],
  ['ja', 'Japanese'],
  ['zh-TW', 'Taiwanese'],
  ['fil-PH', 'Filipino'],
  ['vi', 'Vietnamese'],
  ['de', 'German'],
];

const profileKey = (email) => `shopnest_profile_${encodeURIComponent(email.toLowerCase())}`;
const languageKey = (email) => `shopnest_language_${encodeURIComponent(email.toLowerCase())}`;
const ordersKey = (email) => `shopnest_orders_${encodeURIComponent(email.toLowerCase())}`;

function readProfile(email) {
  const saved = JSON.parse(localStorage.getItem(profileKey(email)) || '{}');
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) {
    throw new Error('Saved profile data is invalid.');
  }
  const normalized = {
    ...saved,
    name: typeof saved.name === 'string' ? saved.name : '',
    age: typeof saved.age === 'string' || typeof saved.age === 'number' ? String(saved.age) : '',
    address: typeof saved.address === 'string' ? saved.address : '',
    contact: typeof saved.contact === 'string' ? saved.contact : '',
  };
  if (typeof normalized.picture !== 'string' || !normalized.picture.startsWith('data:image/')) {
    delete normalized.picture;
  }
  return normalized;
}

function loadProfile(email) {
  try {
    return { profile: readProfile(email), error: '' };
  } catch (error) {
    console.error('Unable to read the ShopNest profile.', error);
    return { profile: {}, error: 'Saved profile details could not be loaded. You can edit and save them again.' };
  }
}

function profileDetails(profile, currentUser) {
  return {
    name: (typeof profile.name === 'string' && profile.name.trim()) || currentUser.username || '',
    age: profile.age == null ? '' : String(profile.age),
    address: typeof profile.address === 'string' ? profile.address : '',
    contact: typeof profile.contact === 'string' ? profile.contact : '',
  };
}

function PasswordToggle({ visible, onToggle, id }) {
  return (
    <button className={`password-toggle ${visible ? 'is-visible' : ''}`} type="button" onClick={onToggle} aria-label={visible ? 'Hide password' : 'Show password'} aria-pressed={visible} data-target={id}>
      <svg className="password-eye" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path className="eye-shape" d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
        <circle className="eye-pupil" cx="12" cy="12" r="3" />
        <path className="eye-slash" d="M4 4 20 20" />
      </svg>
    </button>
  );
}

export default function ProfilePage({ currentUser }) {
  const [initialProfile] = useState(() => loadProfile(currentUser.email));
  const [profile, setProfile] = useState(initialProfile.profile);
  const [editing, setEditing] = useState(() => !initialProfile.profile.name.trim());
  const [section, setSection] = useState('personal');
  const [details, setDetails] = useState(() => profileDetails(initialProfile.profile, currentUser));
  const [feedback, setFeedback] = useState(initialProfile.error);
  const [photoFeedback, setPhotoFeedback] = useState('');
  const [pendingPicture, setPendingPicture] = useState('');
  const [language, setLanguage] = useState(() => {
    try {
      const savedLanguage = localStorage.getItem(languageKey(currentUser.email)) || 'en';
      return languages.some(([code]) => code === savedLanguage) ? savedLanguage : 'en';
    } catch (error) {
      console.error('Unable to read ShopNest language preference.', error);
      return 'en';
    }
  });
  const [languageFeedback, setLanguageFeedback] = useState('');
  const [languageExpanded, setLanguageExpanded] = useState(true);
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [orders, setOrders] = useState([]);
  const [ordersMessage, setOrdersMessage] = useState('');
  const [trackingNow, setTrackingNow] = useState(Date.now());

  useEffect(() => {
    const key = ordersKey(currentUser.email);
    function loadOrders() {
      try {
        const savedOrders = JSON.parse(localStorage.getItem(key) || '[]');
        if (Array.isArray(savedOrders)) {
          setOrders(savedOrders.filter((order) => order && typeof order.id === 'string')
            .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)));
          setOrdersMessage('');
        } else {
          setOrdersMessage('Saved order data is invalid.');
        }
      } catch (error) {
        console.error('Unable to load ShopNest orders.', error);
        setOrdersMessage('Saved order data could not be read in this browser.');
      }
    }

    function handleStorageChange(event) {
      if (event.key === key) loadOrders();
    }

    loadOrders();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [currentUser.email]);

  useEffect(() => {
    const timer = window.setInterval(() => setTrackingNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const currentOrder = orders[0];
  const currentOrderTracking = currentOrder ? getOrderTracking(currentOrder, trackingNow) : null;
  const currentOrderStage = currentOrderTracking?.stageIndex ?? -1;
  const currentOrderProgress = currentOrderStage < 0
    ? 0
    : ((currentOrderStage + 1) / ORDER_STAGES.length) * 100;
  const nickname = (typeof profile.name === 'string' && profile.name.trim())
    || currentUser.username
    || 'Shopper';

  useEffect(() => {
    if (!currentOrder || !currentOrderTracking?.status || currentOrder.status === currentOrderTracking.status) return;

    try {
      const savedOrders = JSON.parse(localStorage.getItem(ordersKey(currentUser.email)) || '[]');
      if (!Array.isArray(savedOrders)) throw new Error('Saved order data is invalid.');
      let foundOrder = false;
      const updatedOrders = savedOrders.map((order) => {
        if (order && order.id === currentOrder.id) {
          foundOrder = true;
          return { ...order, status: currentOrderTracking.status };
        }
        return order;
      });
      if (!foundOrder) throw new Error('The latest order is no longer in your saved history.');
      localStorage.setItem(ordersKey(currentUser.email), JSON.stringify(updatedOrders));
      setOrders((previous) => previous.map((order) => (
        order.id === currentOrder.id ? { ...order, status: currentOrderTracking.status } : order
      )));
    } catch (error) {
      console.error('Unable to update ShopNest demo order progress.', error);
      setOrdersMessage('Order progress could not be updated in this browser.');
    }
  }, [currentOrder, currentOrderTracking?.status, currentUser.email]);

  function saveProfile(event) {
    event.preventDefault();
    const name = details.name.trim();
    const age = details.age.trim();
    const address = details.address.trim();
    const contact = details.contact.trim();
    if (!name || !address || !contact) {
      setFeedback('Please complete your name, address, and contact number.');
      return;
    }
    if (name.length > 100 || address.length > 200 || contact.length > 30) {
      setFeedback('Please check the maximum length for your profile details.');
      return;
    }
    if (age && (!/^\d+$/.test(age) || Number(age) < 1 || Number(age) > 120)) {
      setFeedback('Age must be a whole number between 1 and 120, or left blank.');
      return;
    }
    const nextDetails = {
      ...profile,
      name,
      age,
      address,
      contact,
    };
    try {
      localStorage.setItem(profileKey(currentUser.email), JSON.stringify(nextDetails));
      setProfile(nextDetails);
      setEditing(false);
      setFeedback('Your profile details have been saved.');
    } catch (error) {
      console.error('Unable to save the ShopNest profile.', error);
      setFeedback('Your profile could not be saved in this browser. Check storage and try again.');
    }
  }

  function choosePhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoFeedback('Choose a valid image file.');
      event.target.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoFeedback('Choose an image under 5 MB.');
      event.target.value = '';
      return;
    }
    setPhotoFeedback('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setPhotoFeedback('The selected image could not be read.');
        return;
      }
      const image = new Image();
      image.onload = () => {
        try {
          const maxDimension = 512;
          const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
          const context = canvas.getContext('2d');
          if (!context) throw new Error('Image processing is unavailable.');
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          setPendingPicture(canvas.toDataURL('image/webp', 0.82));
          setPhotoFeedback('Photo selected. Save changes to update your profile.');
        } catch (error) {
          console.error('Unable to preview the profile picture.', error);
          setPhotoFeedback('The image could not be prepared. Try another image.');
        }
      };
      image.onerror = () => setPhotoFeedback('The selected file is not a readable image.');
      image.src = reader.result;
    };
    reader.onerror = () => setPhotoFeedback('The selected image could not be read.');
    reader.onabort = () => setPhotoFeedback('Reading the selected image was canceled.');
    reader.readAsDataURL(file);
    event.target.value = '';
  }

  function savePhoto() {
    if (!pendingPicture) return;
    const nextProfile = { ...profile, picture: pendingPicture };
    try {
      localStorage.setItem(profileKey(currentUser.email), JSON.stringify(nextProfile));
      setProfile(nextProfile);
      setPendingPicture('');
      setPhotoFeedback('Profile photo updated.');
      window.dispatchEvent(new Event('shopnest-profile-updated'));
    } catch (error) {
      console.error('Unable to save the profile picture.', error);
      setPhotoFeedback('The image could not be saved. Try a smaller image or free browser storage.');
    }
  }

  function removePhoto() {
    const nextProfile = { ...profile };
    delete nextProfile.picture;
    try {
      localStorage.setItem(profileKey(currentUser.email), JSON.stringify(nextProfile));
      setProfile(nextProfile);
      setPendingPicture('');
      setPhotoFeedback('Profile photo removed.');
      window.dispatchEvent(new Event('shopnest-profile-updated'));
    } catch (error) {
      console.error('Unable to remove the profile picture.', error);
      setPhotoFeedback('The profile photo could not be removed. Check browser storage and try again.');
    }
  }

  function changeLanguage(code) {
    if (!languages.some(([available]) => available === code)) {
      setLanguageFeedback('This language option is unavailable. Please choose another language.');
      return;
    }
    try {
      localStorage.setItem(languageKey(currentUser.email), code);
      localStorage.setItem('shopnest_language_preference', code);
    } catch (error) {
      console.error('Unable to save the ShopNest language preference.', error);
      setLanguageFeedback('Your language preference could not be saved. Check browser storage and try again.');
      return;
    }
    setLanguage(code);
    setLanguageFeedback('Your language preference has been saved.');
    window.ShopNestI18n?.setLanguage(code);
  }

  async function updatePassword(event) {
    event.preventDefault();
    if (passwords.next.length < 6) {
      setFeedback('Your new password must be at least 6 characters long.');
      return;
    }
    if (passwords.next === passwords.current) {
      setFeedback('Choose a new password that is different from your current password.');
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setFeedback('Your new passwords do not match.');
      return;
    }
    try {
      const { message } = await authRequest('/change-password', {
        currentPassword: passwords.current,
        newPassword: passwords.next,
      });
      setPasswords({ current: '', next: '', confirm: '' });
      setFeedback(message);
    } catch (error) {
      console.error('Unable to update the ShopNest password.', error);
      setFeedback(error.message);
    }
  }

  async function logout() {
    try {
      await authRequest('/logout', {});
      window.location.href = 'index.html';
    } catch (error) {
      console.error('Unable to end the ShopNest session.', error);
      setFeedback('You could not be logged out in this browser. Check storage settings and try again.');
    }
  }

  const latestOrderItems = useMemo(() => currentOrder?.items || [], [currentOrder]);

  return (
    <div className="app-shell profile-page-shell">
      <SiteHeader currentUser={currentUser} activePage="profile" />
      <main className="profile-board">
        <aside className="profile-sidebar" aria-label="Profile sections">
          <h1>Profile</h1>
          <nav className="profile-menu">
            <button className={`profile-menu-item ${section === 'personal' ? 'active' : ''}`} type="button" onClick={() => { setSection('personal'); setFeedback(''); }}><span className="profile-menu-icon"><img src="assets/profile-icon.svg" alt="" /></span><span>Personal<br />information</span></button>
            <button className={`profile-menu-item ${section === 'password' ? 'active' : ''}`} type="button" onClick={() => { setSection('password'); setFeedback(''); }}><span className="profile-menu-icon"><img src="assets/lock-icon.svg" alt="" /></span><span>Password</span></button>
            <button className={`profile-menu-item ${section === 'orders' ? 'active' : ''}`} type="button" onClick={() => setSection('orders')}><span className="profile-menu-icon"><img src="assets/location-icon.svg" alt="" /></span><span>Track Order</span></button>
            <button className={`profile-menu-item ${section === 'language' ? 'active' : ''}`} type="button" onClick={() => setSection('language')}><span className="profile-menu-icon"><img src="assets/language-icon.svg" alt="" /></span><span>Language<br />identification</span></button>
            <button className="profile-menu-item" type="button" onClick={logout}><span className="profile-menu-icon"><img src="assets/logout-icon.svg" alt="" /></span><span>Log out</span></button>
          </nav>
          <a className="profile-cart-link" href="home.html#cart"><img src="assets/cart-icon.svg" alt="" /><span>Shopping Cart</span></a>
        </aside>

        <section className="profile-content" aria-label="Profile settings">
          {section === 'personal' && (
            <section className="profile-panel personal-panel">
              <div className="profile-panel-heading"><span className="profile-eyebrow">SHOPNEST ACCOUNT</span><h2>Personal information</h2><p>Manage the details used for your ShopNest profile.</p></div>
              <div className="profile-personal-layout">
                <section className="profile-photo-card" aria-label="Profile picture and account nickname">
                  <div className="profile-photo-frame"><img src={pendingPicture || (typeof profile.picture === 'string' && profile.picture.startsWith('data:image/') ? profile.picture : 'assets/profile-icon.svg')} alt="Profile picture" /></div>
                  <p className="profile-nickname"><span>Nickname</span><strong>{nickname}</strong></p>
                  <label className="profile-photo-select" htmlFor="profile-picture-input">Choose photo</label>
                  <input id="profile-picture-input" type="file" accept="image/*" hidden onChange={choosePhoto} />
                  <p className="profile-photo-hint">Choose an image under 5 MB to personalize your account.</p>
                  {profile.picture && <button className="profile-photo-remove" type="button" onClick={removePhoto}>Remove photo</button>}
                  <p className="profile-photo-feedback" role="status">{photoFeedback}</p>
                  {pendingPicture && <button className="profile-save-btn profile-photo-save" type="button" onClick={savePhoto}>Save changes</button>}
                  <p className="profile-account-email"><span>Account email</span><strong>{currentUser.email}</strong></p>
                </section>
                {editing ? (
                  <form className="profile-fields" onSubmit={saveProfile}>
                    <div className="profile-section-heading"><h3>Personal details</h3><p>Keep your contact information up to date.</p></div>
                    <label className="profile-field"><span>Name</span><input value={details.name} onChange={(event) => setDetails({ ...details, name: event.target.value })} autoComplete="name" maxLength="100" required /></label>
                    <label className="profile-field"><span>Age <small>(optional)</small></span><input type="number" min="1" max="120" value={details.age} onChange={(event) => setDetails({ ...details, age: event.target.value })} /></label>
                    <label className="profile-field"><span>Address</span><input value={details.address} onChange={(event) => setDetails({ ...details, address: event.target.value })} autoComplete="street-address" maxLength="200" required /></label>
                    <label className="profile-field"><span>Contact number</span><input type="tel" value={details.contact} onChange={(event) => setDetails({ ...details, contact: event.target.value })} autoComplete="tel" maxLength="30" required /></label>
                    <p className="profile-feedback" role="status">{feedback}</p>
                    <button className="profile-confirm-btn profile-save-btn" type="submit">Save changes</button>
                  </form>
                ) : (
                  <section className="profile-fields profile-details">
                    <div className="profile-section-heading"><h3>Your details</h3><p>Your saved information is shown below.</p></div>
                    <dl className="profile-detail-list">
                      <div className="profile-detail"><dt>Name</dt><dd>{profile.name || currentUser.username || 'Not provided'}</dd></div>
                      <div className="profile-detail"><dt>Age</dt><dd>{profile.age || 'Not provided'}</dd></div>
                      <div className="profile-detail"><dt>Address</dt><dd>{profile.address || 'Not provided'}</dd></div>
                      <div className="profile-detail"><dt>Contact number</dt><dd>{profile.contact || 'Not provided'}</dd></div>
                    </dl>
                    <p className="profile-feedback" role="status">{feedback}</p>
                    <button className="profile-confirm-btn profile-save-btn" type="button" onClick={() => { setEditing(true); setFeedback(''); }}>Edit details</button>
                  </section>
                )}
              </div>
            </section>
          )}

          {section === 'password' && (
            <section className="profile-panel profile-password-layout">
              <section className="password-panel">
                <div className="profile-password-heading"><h2>Change password</h2><p>Choose a password you don't use anywhere else.</p></div>
                <form className="profile-password-form" onSubmit={updatePassword}>
                  {[
                    ['current', 'Current password', 'Enter your current password'],
                    ['next', 'New password', 'Enter a new password (at least 6 characters)'],
                    ['confirm', 'Confirm new password', 'Enter your new password again'],
                  ].map(([field, label, placeholder]) => {
                    const inputId = `profile-${field}-password`;
                    return <div className="profile-password-field" key={field}><label htmlFor={inputId}>{label}</label><div className="has-password-toggle"><input id={inputId} type={visiblePasswords[field] ? 'text' : 'password'} placeholder={placeholder} autoComplete={field === 'current' ? 'current-password' : 'new-password'} value={passwords[field]} onChange={(event) => setPasswords({ ...passwords, [field]: event.target.value })} required /><PasswordToggle id={inputId} visible={Boolean(visiblePasswords[field])} onToggle={() => setVisiblePasswords((current) => ({ ...current, [field]: !current[field] }))} /></div></div>;
                  })}
                  <p className="profile-password-email">Account email: <strong>{currentUser.email}</strong></p>
                  <p className="profile-feedback profile-password-feedback" role="status">{feedback}</p>
                  <button className="profile-confirm-btn" type="submit">Update password</button>
                </form>
                <p className="profile-password-note">This demo stores account details in this browser. Use a unique password and do not reuse a sensitive password.</p>
              </section>
            </section>
          )}

          {section === 'orders' && (
            <section className="profile-panel track-order-panel">
              {currentOrder ? (
                <article className="tracking-order-card">
                  <header className="tracking-order-summary">
                    <div>
                      <p className="tracking-order-eyebrow">LATEST SHOPNEST ORDER</p>
                      <h3>{currentOrder.id}</h3>
                      <p className="tracking-order-date">Placed {new Date(currentOrder.createdAt).toLocaleString()}</p>
                    </div>
                    <span className="tracking-status-pill">{getOrderStatusLabel(currentOrderTracking.status)}</span>
                  </header>
                  <section className="tracking-progress-overview" aria-label="Current order progress">
                    <div className="tracking-progress-overview-copy">
                      <div><span>Current progress</span><strong>{getOrderStatusLabel(currentOrderTracking.status)}</strong></div>
                      <span className="tracking-progress-step">{currentOrderStage < 0 ? 'Status unavailable' : `Step ${currentOrderStage + 1} of ${ORDER_STAGES.length}`}</span>
                    </div>
                    <div className="tracking-progress-meter" role="progressbar" aria-label="Order progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow={currentOrderProgress}>
                      <span style={{ width: `${currentOrderProgress}%` }} />
                    </div>
                  </section>
                  <DeliveryMap
                    address={currentOrder.customer?.address}
                    progress={currentOrderTracking.routeProgress}
                    remainingMs={currentOrderTracking.remainingMs}
                    status={currentOrderTracking.status}
                  />
                  <h4 className="tracking-section-title">Items in this order</h4>
                  <ul className="tracking-order-items">
                    {latestOrderItems.slice(0, 4).map((item, index) => (
                      <li key={`${item.id || item.name}-${index}`}>
                        <span>{item.name} × {item.qty}</span>
                        <strong>{currency(item.price * item.qty)}</strong>
                      </li>
                    ))}
                    {latestOrderItems.length > 4 && <li className="tracking-more-items">+ {latestOrderItems.length - 4} more items</li>}
                  </ul>
                  <p className="tracking-order-total">Total: {currency(currentOrder.total)}</p>
                  {currentOrder.customer?.address && <p className="tracking-order-address"><strong>Delivery to</strong>{currentOrder.customer.address}</p>}
                  <a className="tracking-shop-link tracking-open-progress" href={`orders.html?order=${encodeURIComponent(currentOrder.id)}`}>
                    View full progress in My Orders
                  </a>
                  <p className="tracking-update-note">This demo updates automatically from the order time. Live courier GPS and real delivery updates are not connected.</p>
                </article>
              ) : (
                <div className="tracking-empty-card">
                  <span className="tracking-empty-icon" aria-hidden="true">⌖</span>
                  <h3>{ordersMessage ? 'Order tracking unavailable' : 'No orders to track yet'}</h3>
                  <p>{ordersMessage || 'Place an order and its latest progress will appear here.'}</p>
                  <a className="tracking-shop-link" href="home.html">Browse groceries</a>
                  <a className="tracking-history-link" href="orders.html">View order history</a>
                </div>
              )}
            </section>
          )}

          {section === 'language' && (
            <section className="profile-panel profile-language-panel">
              <div className="language-panel-topbar"><button className="language-back-button" type="button" onClick={() => setSection('personal')}>← <span>Go back</span></button></div>
              <div className="language-panel-content"><div className="language-picker"><span className="language-eyebrow">PREFERENCES</span><h2>Choose your language</h2><p className="language-description">Choose the language you want to use across ShopNest.</p>
                <button className="language-toggle" type="button" aria-expanded={languageExpanded} onClick={() => setLanguageExpanded((value) => !value)}><span>Set your language</span><span aria-hidden="true">⌄</span></button>
                {languageExpanded && <div className="language-options" role="group" aria-label="Available languages">{languages.map(([code, label]) => <button className="language-option" type="button" data-language={code} aria-pressed={language === code} key={code} onClick={() => changeLanguage(code)}>{label}</button>)}</div>}
                <p className="language-feedback" role="status">{languageFeedback}</p>
              </div></div>
            </section>
          )}
        </section>
      </main>
    </div>
  );
}

function currency(amount) {
  return window.ShopNestI18n
    ? window.ShopNestI18n.formatCurrency(amount)
    : `₱ ${Number(amount).toFixed(2)}`;
}
