import React, { useEffect } from 'react';
import AuthPage from './AuthPage.jsx';
import ShopPage from './ShopPage.jsx';
import ProfilePage from './ProfilePage.jsx';
import OrdersPage from './OrdersPage.jsx';
import HelpPage from './HelpPage.jsx';
import AdminPage from './AdminPage.jsx';

export default function App() {
  const page = document.body.dataset.page;
  useEffect(() => {
    function openAdmin(event) {
      if (page === 'admin' || event.repeat
        || !event.ctrlKey || !event.altKey || !event.shiftKey || event.code !== 'KeyS') return;
      event.preventDefault();
      window.location.assign('admin.html');
    }

    window.addEventListener('keydown', openAdmin);
    return () => window.removeEventListener('keydown', openAdmin);
  }, [page]);

  const currentUser = (() => {
    try {
      return JSON.parse(localStorage.getItem('shopnest_current_user') || 'null');
    } catch (error) {
      console.error('Unable to read the ShopNest account.', error);
      return null;
    }
  })();

  if (page === 'login' || page === 'signup') {
    return <AuthPage initialMode={page} />;
  }
  if (page === 'admin') return <AdminPage />;

  if (!currentUser || typeof currentUser.email !== 'string' || !currentUser.email.trim()) {
    window.location.replace('index.html');
    return null;
  }

  if (page === 'home') return <ShopPage currentUser={currentUser} />;
  if (page === 'profile') return <ProfilePage currentUser={currentUser} />;
  if (page === 'orders') return <OrdersPage currentUser={currentUser} />;
  if (page === 'help') return <HelpPage currentUser={currentUser} />;
  return <AuthPage initialMode="login" />;
}
