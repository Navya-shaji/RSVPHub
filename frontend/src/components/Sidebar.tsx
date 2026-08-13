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
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!loginEmail.trim()) {
      newErrors.email = 'Email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(loginEmail)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    if (!loginPassword) {
      newErrors.password = 'Password is required';
    } else if (loginPassword.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onLogin(e);
  };

  return (
    <div className="w-full lg:w-80 shrink-0 flex flex-col gap-6">
      {!user ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm sticky top-24">
          <h2 className="text-lg font-bold mb-1 text-slate-900">Sign In</h2>
          <p className="text-xs text-slate-500 mb-6">Enter credentials or choose a quick user account.</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Email</label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="user@example.com"
                className={`w-full bg-white border ${errors.email ? 'border-red-500' : 'border-slate-350'} rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-black transition`}
              />
              {errors.email && (
                <span className="text-red-500 text-xs mt-1 block font-medium">{errors.email}</span>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Password</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full bg-white border ${errors.password ? 'border-red-500' : 'border-slate-350'} rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-black transition`}
              />
              {errors.password && (
                <span className="text-red-500 text-xs mt-1 block font-medium">{errors.password}</span>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-black hover:bg-slate-900 active:bg-black text-white font-semibold py-2.5 rounded-xl text-sm transition mt-2 shadow-sm"
            >
              Login
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Quick Testing Accounts</span>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => onQuickLogin('navya@example.com')}
                className="w-full text-left bg-slate-50 hover:bg-slate-100 text-xs px-3.5 py-2.5 border border-slate-200 rounded-xl transition flex justify-between items-center text-slate-700"
              >
                <span>Navya (Creator/RSVP)</span>
                <span className="text-[10px] bg-white text-slate-600 px-2 py-0.5 rounded-full border border-slate-300">Load</span>
              </button>
              <button
                onClick={() => onQuickLogin('amal@example.com')}
                className="w-full text-left bg-slate-50 hover:bg-slate-100 text-xs px-3.5 py-2.5 border border-slate-200 rounded-xl transition flex justify-between items-center text-slate-700"
              >
                <span>Amal (Creator/RSVP)</span>
                <span className="text-[10px] bg-white text-slate-600 px-2 py-0.5 rounded-full border border-slate-300">Load</span>
              </button>
              <button
                onClick={() => onQuickLogin('abhishek@example.com')}
                className="w-full text-left bg-slate-50 hover:bg-slate-100 text-xs px-3.5 py-2.5 border border-slate-200 rounded-xl transition flex justify-between items-center text-slate-700"
              >
                <span>Abhishek (Creator/RSVP)</span>
                <span className="text-[10px] bg-white text-slate-600 px-2 py-0.5 rounded-full border border-slate-300">Load</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm sticky top-24">
          <h2 className="text-lg font-bold text-slate-900 mb-2">Welcome!</h2>
          <p className="text-sm text-slate-600 mb-6">You are authenticated. You can now publish meetup events and submit RSVPs.</p>
          
          <button
            onClick={onOpenCreateModal}
            className="w-full bg-black hover:bg-slate-900 text-white font-semibold py-2.5 rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2500/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Host Meetup Event
          </button>

          <div className="mt-8 pt-6 border-t border-slate-100">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Your Account Info</span>
            <div className="text-xs text-slate-700 flex flex-col gap-2">
              <div>
                <span className="text-slate-400">Name:</span> <span className="font-semibold text-slate-800">{user.name}</span>
              </div>
              <div>
                <span className="text-slate-400">Email:</span> <span className="font-semibold text-slate-800">{user.email}</span>
              </div>
              <div>
                <span className="text-slate-400">Privilege:</span> <span className="font-semibold text-emerald-600">Authenticated</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
