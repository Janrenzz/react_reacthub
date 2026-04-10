import { Outlet } from 'react-router-dom';
import TopNav from './TopNav';
import SideFooter from './SideFooter';

function Layout() {
  return (
    <div className="app-shell">
      <SideFooter />
      <div className="app-main">
        <TopNav />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;