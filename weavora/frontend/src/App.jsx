import Navbar from './components/Navbar.jsx';
import HomePage from './pages/HomePage.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <HomePage />
      </main>
    </div>
  );
}
