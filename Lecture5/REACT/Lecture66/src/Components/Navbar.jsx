import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="sticky top-0 z-10 bg-card border-b border-border">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {}
        <Link to="/" className="font-serif font-bold text-xl text-accent">
          RecipeFinder
        </Link>
        
        {}
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `font-medium ${isActive ? 'text-orange-700' : 'text-slate-700 hover:text-orange-700'}`
          }
        >
          Home
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;