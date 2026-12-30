import { useEffect, useState } from 'react';
import Navbar, { NAV_ITEMS } from './components/Navbar.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ArtsCraftsPage from './pages/ArtsCraftsPage.jsx';
import CategoriesPage from './pages/CategoriesPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ExplorePage from './pages/ExplorePage.jsx';
import FestivalsPage from './pages/FestivalsPage.jsx';
import HistoricalPlacesPage from './pages/HistoricalPlacesPage.jsx';
import HomePage from './pages/HomePage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import TraditionalFoodPage from './pages/TraditionalFoodPage.jsx';
import VillageTraditionsPage from './pages/VillageTraditionsPage.jsx';
import {
  clearStoredToken,
  fetchCurrentUser,
  fetchHealth,
  getStoredToken,
  logoutAllSessions,
  logoutUser,
} from './services/api.js';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [exploreCategory, setExploreCategory] = useState('All');
  const [currentUser, setCurrentUser] = useState(null);
  const [logoutNotice, setLogoutNotice] = useState('');
  const [health, setHealth] = useState(null);

  useEffect(() => {
    fetchHealth()
      .then((data) => setHealth(data))
      .catch(() => setHealth({ status: 'offline' }));

    if (getStoredToken()) {
      fetchCurrentUser()
        .then((res) => setCurrentUser(res.user))
        .catch(() => clearStoredToken());
    }

    function handleStorageSync(event) {
      if (event.key === 'weavora_auth_token' && !event.newValue) {
        setCurrentUser(null);
      }
    }

    window.addEventListener('storage', handleStorageSync);
    return () => window.removeEventListener('storage', handleStorageSync);
  }, []);

  function handleOpenCategory(categoryId) {
    setExploreCategory(categoryId || 'All');
    setActiveTab('explore');
  }

  function handleRegistered(user) {
    setLogoutNotice('');
    setCurrentUser(user);
    setActiveTab('profile');
  }

  async function handleSignOut() {
    await logoutUser();
    setCurrentUser(null);
    setLogoutNotice('You have been securely signed out.');
    setActiveTab('profile');
  }

  async function handleSignOutAll() {
    const res = await logoutAllSessions();
    setCurrentUser(null);
    setLogoutNotice(res?.message || 'Signed out from all active sessions.');
    setActiveTab('profile');
  }

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        health={health}
        currentUser={currentUser}
        onLogout={handleSignOut}
      />

      <main className="app-main">
        {activeTab === 'home' && (
          <HomePage
            health={health}
            onNavigate={setActiveTab}
            onSelectCategory={handleOpenCategory}
          />
        )}
        {activeTab === 'dashboard' && (
          <DashboardPage
            currentUser={currentUser}
            onNavigate={setActiveTab}
            onSelectCategory={handleOpenCategory}
          />
        )}
        {activeTab === 'explore' && <ExplorePage initialCategory={exploreCategory} />}
        {activeTab === 'village' && <VillageTraditionsPage />}
        {activeTab === 'festivals' && <FestivalsPage />}
        {activeTab === 'food' && <TraditionalFoodPage />}
        {activeTab === 'arts' && <ArtsCraftsPage />}
        {activeTab === 'places' && <HistoricalPlacesPage />}
        {activeTab === 'categories' && (
          <CategoriesPage onSelectCategory={handleOpenCategory} />
        )}
        {activeTab === 'profile' && (
          <ProfilePage
            currentUser={currentUser}
            logoutNotice={logoutNotice}
            onClearNotice={() => setLogoutNotice('')}
            onAuthSuccess={(user) => {
              setLogoutNotice('');
              setCurrentUser(user);
            }}
            onSignOut={handleSignOut}
            onSignOutAll={handleSignOutAll}
            onGoToRegister={() => setActiveTab('register')}
          />
        )}
        {activeTab === 'register' && (
          <RegisterPage
            onRegisterSuccess={handleRegistered}
            onGoToSignIn={() => setActiveTab('profile')}
          />
        )}
        {activeTab === 'about' && <AboutPage />}
      </main>

      <footer className="app-footer">
        <div className="footer-inner">
          <span>Weavora · Preserving Culture, Craft &amp; Living Heritage</span>
          <div className="footer-links">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="footer-link-btn"
                onClick={() => setActiveTab(item.id)}
              >
                {item.label}
              </button>
            ))}
            {currentUser ? (
              <button type="button" className="footer-link-btn" onClick={handleSignOut}>
                Logout
              </button>
            ) : (
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => setActiveTab('register')}
              >
                Register
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
