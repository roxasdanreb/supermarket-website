import React, { useEffect, useState } from 'react';
import { authRequest } from './authApi.js';

const profileKey = (email) => `shopnest_profile_${encodeURIComponent(email.toLowerCase())}`;

export default function SiteHeader({ currentUser, activePage }) {
  const [avatar, setAvatar] = useState('assets/profile-icon.svg');
  const [search, setSearch] = useState(new URLSearchParams(window.location.search).get('q') || '');
  const [logoutError, setLogoutError] = useState('');

  useEffect(() => {
    function loadAvatar() {
      try {
        const profile = JSON.parse(localStorage.getItem(profileKey(currentUser.email)) || '{}');
        setAvatar(typeof profile.picture === 'string' && profile.picture
          ? profile.picture
          : 'assets/profile-icon.svg');
      } catch (error) {
        console.error('Unable to load the ShopNest profile picture.', error);
      }
    }

    loadAvatar();
    window.addEventListener('shopnest-profile-updated', loadAvatar);
    return () => window.removeEventListener('shopnest-profile-updated', loadAvatar);
  }, [currentUser.email]);

  async function logout() {
    try {
      await authRequest('/logout', {});
      window.location.href = 'index.html';
    } catch (error) {
      console.error('Unable to end the ShopNest session.', error);
      setLogoutError('Could not log out. Please try again.');
    }
  }

  const homeHref = activePage === 'home' ? '#home' : 'home.html#home';
  const dealsHref = activePage === 'home' ? '#deals' : 'home.html#deals';
  const dealsActive = activePage === 'home' && window.location.hash === '#deals';

  return (
    <header className={`top-header ${activePage}-header`}>
      <a href="home.html" className="brand-logo" aria-label="ShopNest Home">
        <img className="shopnest-logo-image" src="assets/shopnest-logo.svg" alt="ShopNest" />
      </a>
      <nav className="nav-pill" aria-label="Main navigation">
        <a href={homeHref} className={`nav-link ${activePage === 'home' && !dealsActive ? 'active' : ''}`}>Home</a>
        <a href="orders.html" className={`nav-link ${activePage === 'orders' ? 'active' : ''}`}>My Orders</a>
        <a href={dealsHref} className={`nav-link ${dealsActive ? 'active' : ''}`}>Deals</a>
        <a href="help-center.html" className={`nav-link ${activePage === 'help' ? 'active' : ''}`}>Help Center</a>
      </nav>
      <div className="header-actions">
        {activePage !== 'help' && (
          <form className="search-pill" role="search" action="home.html">
            <input
              className="search-input"
              type="search"
              name="q"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search groceries..."
              aria-label="Search groceries"
            />
            <button className="search-btn" type="submit">Search</button>
          </form>
        )}
        <div className="profile-wrapper">
          <a className="profile-avatar-btn" href="profile.html" aria-label="Open profile page">
            <img src={avatar} alt="" />
          </a>
          <div className="profile-dropdown" hidden>
            <p className="dropdown-email">{currentUser.username || currentUser.email}</p>
            <hr className="dropdown-divider" />
            <button className="dropdown-logout-btn" type="button" onClick={logout}>Log out</button>
          </div>
        </div>
        {logoutError && <p className="profile-feedback" role="alert">{logoutError}</p>}
      </div>
    </header>
  );
}
