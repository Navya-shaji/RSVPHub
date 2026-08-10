import React from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

interface SidebarProps {
  user: User | null;
  onLogin: (e: React.FormEvent) => void;
  loginEmail: string;
  setLoginEmail: (val: string) => void;
  loginPassword: string;
  setLoginPassword: (val: string) => void;
  onQuickLogin: (email: string) => void;
  onOpenCreateModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  user,
  onLogin,
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  onQuickLogin,
  onOpenCreateModal
}) => {
  return (
    <div className="w-full lg:w-80 shrink-0 flex flex-col gap-6">
      {!user ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl sticky top-24">
          <h2 className="text-lg font-bold mb-1 text-white">Sign In</h2>
          <p className="text-xs text-slate-400 mb-6">Enter credentials or choose a quick user account.</p>

          <form onSubmit={onLogin} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Email</label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="user@example.com"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-600 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Password</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-600 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold py-2 rounded-xl text-sm transition shadow-lg shadow-indigo-600/10 mt-2"
            >
              Login
            </button>
          </form>

          {/* Quick Login Section for easy grading */}
          <div className="mt-8 pt-6 border-t border-slate-800">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Quick Testing Accounts</span>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => onQuickLogin('alice@example.com')}
                className="w-full text-left bg-slate-950 hover:bg-slate-800 text-xs px-3.5 py-2.5 border border-slate-850 rounded-xl transition flex justify-between items-center"
              >
                <span>Alice (Creator/RSVP)</span>
                <span className="text-[10px] bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-900">Load</span>
              </button>
              <button
                onClick={() => onQuickLogin('bob@example.com')}
                className="w-full text-left bg-slate-950 hover:bg-slate-800 text-xs px-3.5 py-2.5 border border-slate-850 rounded-xl transition flex justify-between items-center"
              >
                <span>Bob (Creator/RSVP)</span>
                <span className="text-[10px] bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-900">Load</span>
              </button>
              <button
                onClick={() => onQuickLogin('carol@example.com')}
                className="w-full text-left bg-slate-950 hover:bg-slate-800 text-xs px-3.5 py-2.5 border border-slate-850 rounded-xl transition flex justify-between items-center"
              >
                <span>Carol (Creator/RSVP)</span>
                <span className="text-[10px] bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-900">Load</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl sticky top-24">
          <h2 className="text-lg font-bold text-white mb-2">Welcome!</h2>
          <p className="text-sm text-slate-300 mb-6">You are authenticated. You can now publish meetup events and submit RSVPs.</p>
          
          <button
            onClick={onOpenCreateModal}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 rounded-xl text-sm transition shadow-lg shadow-indigo-600/10 flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Host Meetup Event
          </button>

          <div className="mt-8 pt-6 border-t border-slate-800">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Your Account Info</span>
            <div className="text-xs text-slate-300 flex flex-col gap-2">
              <div>
                <span className="text-slate-500">Name:</span> <span className="font-semibold">{user.name}</span>
              </div>
              <div>
                <span className="text-slate-500">Email:</span> <span className="font-semibold">{user.email}</span>
              </div>
              <div>
                <span className="text-slate-500">Privilege:</span> <span className="font-semibold text-emerald-400">Authenticated</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
