import { NavLink } from 'react-router-dom';
import { Blocks, FileText, Code2, User, Settings, ChevronRight } from 'lucide-react';

const links = [
  { to: '/dashboard', icon: Blocks, label: 'Dashboard' },
  { to: '/articles', icon: FileText, label: 'Articles' },
  { to: '/playground', icon: Code2, label: 'Playground' },
  { to: '/about', icon: User, label: 'About' },
];

function SideFooter() {
  return (
    <aside className="sidebar">
      <div className="sidebar__top">
        <div className="brand-square">
          <ChevronRight size={26} strokeWidth={2.6} />
          <span className="brand-square__dash">_</span>
        </div>
      </div>

      <nav className="sidebar__nav">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
            }
            aria-label={label}
            title={label}
          >
            <Icon size={22} strokeWidth={2.1} />
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__bottom">
        <button className="sidebar__link" type="button" aria-label="Settings" title="Settings">
          <Settings size={22} strokeWidth={2.1} />
        </button>
      </div>
    </aside>
  );
}

export default SideFooter;