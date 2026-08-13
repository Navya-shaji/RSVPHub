import React from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center font-bold text-white shadow-sm">
            DH
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">RSVPHub</h1>
            <p className="text-xs text-slate-500">Local Meetup RSVP Tracker</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
              <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-sm font-semibold border border-slate-300">
                {user.name.charAt(0)}
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-slate-800">{user.name}</p>
                <p className="text-xs text-slate-500">{user.email}</p>
              </div>
              <button
                onClick={onLogout}
                className="ml-2 text-xs bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 px-3 py-1.5 rounded-lg transition font-medium"
              >
                Logout
              </button>
            </div>
          ) : (
            <span className="text-xs text-slate-500">Not logged in</span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
