import { Bell, Search } from 'lucide-react';

function TopNav() {
  return (
    <header className="top-nav">
      <div />
      <div className="top-nav__right">
        <div className="search-box glass-card">
          <Search size={16} />
          <input placeholder="Search..." />
          <span>⌘K</span>
        </div>

        <button className="icon-button">
          <Bell size={18} />
          <span className="notification-dot" />
        </button>

        <div className="avatar-badge">JD</div>
      </div>
    </header>
  );
}

export default TopNav;