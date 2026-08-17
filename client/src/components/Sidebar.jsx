import { useNavigate } from 'react-router-dom';
import Brand from './Brand';
import Icon from './Icon';

function Sidebar({ activeView, setActiveView, user, isOpen, closeSidebar }) {
  const navigate = useNavigate();

  const initials = (user?.name || 'U')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { id: 'active', label: 'My Notes', icon: 'grid' },
    { id: 'archived', label: 'Archive', icon: 'archive' },
    { id: 'trash', label: 'Trash', icon: 'trash' },
  ];

  return (
    <>
      {isOpen && (
        <button
          className="sidebar-overlay"
          onClick={closeSidebar}
          aria-label="Close menu"
        />
      )}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-head">
          <Brand />

          <button className="mobile-close" onClick={closeSidebar}>
            <Icon name="close" size={19} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveView(item.id);
                closeSidebar();
              }}
              className={`nav-link ${
                activeView === item.id ? 'nav-link-active' : ''
              }`}
            >
              <Icon name={item.icon} size={18} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="user-summary">
            <div className="avatar">{initials}</div>
            <div>
              <strong>{user?.name || 'User'}</strong>
              <span>{user?.email || 'Private account'}</span>
            </div>
          </div>

          <button className="logout-btn" onClick={logout}>
            <Icon name="logout" size={18} />
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;