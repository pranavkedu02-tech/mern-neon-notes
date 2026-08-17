import { useState } from 'react';
import Brand from './Brand';
import Icon from './Icon';
import Sidebar from './Sidebar';

function AppShell({ children, activeView, setActiveView, user }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="app-layout">
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        user={user}
        isOpen={isOpen}
        closeSidebar={() => setIsOpen(false)}
      />

      <main className="main-area">
        <header className="mobile-header">
          <button
            className="menu-btn"
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation"
          >
            <Icon name="menu" size={21} />
          </button>

          <Brand />

          <div className="mobile-avatar">
            {(user?.name || 'U').charAt(0).toUpperCase()}
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}

export default AppShell;