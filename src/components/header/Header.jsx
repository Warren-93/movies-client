import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FiFilm, FiMenu, FiSearch, FiX } from 'react-icons/fi';
import ThemeToggle from '../ThemeToggle';

const navLinkClasses = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive
      ? 'text-cyan-700 dark:text-cyan-300'
      : 'text-neutral-600 hover:text-cyan-700 dark:text-neutral-300 dark:hover:text-cyan-300'
  }`;

const SearchForm = ({ onSubmit, className = '' }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSubmit(query.trim());
  };

  return (
    <form onSubmit={handleSubmit} className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <FiSearch className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies..."
          aria-label="Search movies"
          className="w-full rounded-md border border-cyan-100 bg-white py-2 pr-3 pl-9 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-cyan-500 focus:outline-none dark:border-cyan-900 dark:bg-neutral-900 dark:text-neutral-100"
        />
      </div>
    </form>
  );
};

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const closeMenu = () => setMenuOpen(false);

  const goToSearch = (query) => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-100 bg-white/80 backdrop-blur dark:border-cyan-900 dark:bg-neutral-900/80">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <NavLink to="/" className="flex items-center gap-2 text-lg font-semibold text-cyan-900 dark:text-cyan-100">
          <FiFilm className="h-5 w-5" />
          Gold
        </NavLink>

        <div className="hidden flex-1 items-center gap-8 md:flex">
          <NavLink to="/" end className={navLinkClasses}>
            Home
          </NavLink>
          <SearchForm onSubmit={goToSearch} className="max-w-xs flex-1" />
        </div>

        <div className="hidden items-center md:flex">
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="rounded-md p-2 text-cyan-800 hover:bg-cyan-100 dark:text-cyan-300 dark:hover:bg-cyan-900/40"
          >
            {menuOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="flex flex-col gap-4 border-t border-cyan-100 px-6 py-4 md:hidden dark:border-cyan-900">
          <NavLink to="/" end onClick={closeMenu} className={navLinkClasses}>
            Home
          </NavLink>
          <SearchForm
            onSubmit={(query) => {
              closeMenu();
              goToSearch(query);
            }}
          />
        </div>
      )}
    </header>
  );
};

export default Header;
