import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { Button } from './ui/Button.jsx';

const navLinkClass = ({ isActive }) =>
  `rounded-card px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
    isActive ? 'bg-primary text-primary-contrast' : 'text-muted hover:text-fg'
  }`;

export default function Layout() {
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-surface">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 p-4" aria-label="Main navigation">
          <span className="mr-auto text-lg font-semibold">frontend-lab</span>
          <NavLink to="/" className={navLinkClass} end>Home</NavLink>
          <NavLink to="/users" className={navLinkClass}>Users</NavLink>
          {user ? (
            <>
              <NavLink to="/profile" className={navLinkClass}>Profile</NavLink>
              <Button variant="ghost" onClick={logout}>Logout ({user.name})</Button>
            </>
          ) : (
            <NavLink to="/login" className={navLinkClass}>Login</NavLink>
          )}
          <Button
            variant="ghost"
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </Button>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl p-4 md:p-8"><Outlet /></main>
    </div>
  );
}