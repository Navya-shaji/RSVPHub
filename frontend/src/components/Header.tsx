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
    <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-600/20">
            DH
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">RSVPHub</h1>
            <p className="text-xs text-slate-400">Local Meetup RSVP Tracker</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
              <div className="w-8 h-8 rounded-full bg-indigo-900 text-indigo-200 flex items-center justify-center text-sm font-semibold border border-indigo-700">
                {user.name.charAt(0)}
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-slate-200">{user.name}</p>
                <p className="text-xs text-slate-400">{user.email}</p>
              </div>
              <button
                onClick={onLogout}
                className="ml-2 text-xs bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-300 px-3 py-1 rounded-lg transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <span className="text-xs text-slate-400">Not logged in</span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
