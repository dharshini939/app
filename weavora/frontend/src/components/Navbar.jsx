import { useState } from 'react';
import {
  CloseIcon,
  CompassIcon,
  CraftIcon,
  DashboardIcon,
  FestivalsIcon,
  FoodIcon,
  GridIcon,
  HomeIcon,
  InfoIcon,
  LandmarkIcon,
  LogoutIcon,
  MenuIcon,
  UserIcon,
  VillageIcon,
  WeavoraLogo,
} from './Icons.jsx';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
  { id: 'explore', label: 'Explore', icon: CompassIcon },
  { id: 'village', label: 'Villages', icon: VillageIcon },
  { id: 'festivals', label: 'Festivals', icon: FestivalsIcon },
  { id: 'food', label: 'Food', icon: FoodIcon },
  { id: 'arts', label: 'Arts & Crafts', icon: CraftIcon },
  { id: 'places', label: 'Places', icon: LandmarkIcon },
  { id: 'categories', label: 'Categories', icon: GridIcon },
  { id: 'profile', label: 'Profile', icon: UserIcon },
  { id: 'about', label: 'About', icon: InfoIcon },
];

export default function Navbar({ activeTab, onSelectTab, health, currentUser, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isOnline = health?.status === 'ok';

  function handleNavigate(tabId) {
    onSelectTab(tabId);
    setMobileOpen(false);
  }

  function handleLogoutClick() {
    setMobileOpen(false);
    onLogout?.();
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div
          className="brand-group"
          onClick={() => handleNavigate('home')}
          onKeyDown={(e) => e.key === 'Enter' && handleNavigate('home')}
          role="button"
          tabIndex={0}
        >
          <WeavoraLogo size={34} />
          <span className="brand-name">Weavora</span>
          <span className="brand-tag">Living Heritage</span>
        </div>

        <nav className="nav-links desktop-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-tab ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => handleNavigate(item.id)}
              >
                <Icon />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="nav-actions">
          <span className={`status-pill ${isOnline ? 'online' : 'offline'}`}>
            <span className="status-dot" />
            {isOnline ? 'Archive Live' : 'API Standby'}
          </span>

          {currentUser ? (
            <>
              <button
                type="button"
                className="btn btn-secondary nav-user-chip"
                onClick={() => handleNavigate('profile')}
              >
                <UserIcon />
                <span>{currentUser.fullName.split(' ')[0]}</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary nav-logout-btn"
                onClick={handleLogoutClick}
                title="Sign out of current session"
              >
                <LogoutIcon />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              className="btn btn-primary nav-register-btn"
              onClick={() => handleNavigate('register')}
            >
              Register
            </button>
          )}

          <button
            type="button"
            className="btn btn-secondary mobile-menu-btn"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`mobile-nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => handleNavigate(item.id)}
              >
                <Icon />
                <span>{item.label}</span>
              </button>
            );
          })}
          {currentUser ? (
            <button
              type="button"
              className="mobile-nav-item mobile-logout-item"
              onClick={handleLogoutClick}
            >
              <LogoutIcon />
              <span>Logout</span>
            </button>
          ) : (
            <button
              type="button"
              className={`mobile-nav-item ${activeTab === 'register' ? 'active' : ''}`}
              onClick={() => handleNavigate('register')}
            >
              <UserIcon />
              <span>Register</span>
            </button>
          )}
        </nav>
      )}
    </header>
  );
}
