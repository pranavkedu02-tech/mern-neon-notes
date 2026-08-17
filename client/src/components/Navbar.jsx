import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const initials = (user.name || 'U')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <header className="relative z-20 mx-auto max-w-7xl px-4 pt-4 sm:px-6">
      <nav className="glass-card flex min-h-16 items-center justify-between px-4 py-3 sm:px-5">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/35 bg-cyan-400/10 text-lg shadow-[0_0_22px_rgba(34,211,238,0.16)]">
            ✦
          </span>

          <div>
            <p className="text-base font-extrabold tracking-wide text-white">
              Neon Notes
            </p>
            <p className="hidden text-xs text-slate-400 sm:block">
              Capture thoughts. Stay focused.
            </p>
          </div>
        </Link>

        {!token ? (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/8 hover:text-white sm:px-4"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="neon-btn neon-btn-blue px-3 py-2 text-sm sm:px-4"
            >
              Get started
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-2 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-300/30 bg-violet-500/15 text-xs font-bold text-violet-100">
                {initials}
              </div>
              <div className="max-w-30">
                <p className="truncate text-sm font-semibold text-slate-100">
                  {user.name || 'User'}
                </p>
                <p className="truncate text-xs text-slate-400">
                  {user.email || 'Your workspace'}
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="rounded-xl border border-rose-300/20 bg-rose-500/8 px-3 py-2 text-sm font-semibold text-rose-200 transition hover:border-rose-300/40 hover:bg-rose-500/15"
            >
              Logout
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;