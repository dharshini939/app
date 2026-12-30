import { useEffect, useState } from 'react';
import Navbar, { NAV_ITEMS } from './components/Navbar.jsx';
import AboutPage from './pages/AboutPage.jsx';
import CategoriesPage from './pages/CategoriesPage.jsx';
import ExplorePage from './pages/ExplorePage.jsx';
import HomePage from './pages/HomePage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import { fetchHealth } from './services/api.js';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [exploreCategory, setExploreCategory] = useState('All');
  const [currentUser, setCurrentUser] = useState(null);
  const [health, setHealth] = useState(null);

  useEffect(() => {
    fetchHealth()
      .then((data) => setHealth(data))
      .catch(() => setHealth({ status: 'offline' }));
  }, []);

  function handleOpenCategory(categoryId) {
    setExploreCategory(categoryId || 'All');
    setActiveTab('explore');
  }

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        health={health}
        currentUser={currentUser}
      />

      <main className="app-main">
        {activeTab === 'home' && (
          <HomePage
            health={health}
            onNavigate={setActiveTab}
            onSelectCategory={handleOpenCategory}
          />
        )}
        {activeTab === 'explore' && <ExplorePage initialCategory={exploreCategory} />}
        {activeTab === 'categories' && (
          <CategoriesPage onSelectCategory={handleOpenCategory} />
        )}
        {activeTab === 'profile' && (
          <ProfilePage
            currentUser={currentUser}
            onAuthSuccess={setCurrentUser}
            onSignOut={() => setCurrentUser(null)}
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
          </div>
        </div>
      </footer>
    </div>
  );
}
