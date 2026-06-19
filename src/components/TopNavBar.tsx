import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { logoutUser } from '../firebase/auth';
import { Leaf, Settings, LogOut, Bell, Compass, Map, Award, User, Flame } from 'lucide-react';

interface TopNavBarProps {
  currentPage: string;
  setPage: (page: string) => void;
  openSettings: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({ currentPage, setPage, openSettings }) => {
  const { user, userInfo } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([
    "Your weekly carbon report is ready!",
    "Streak active: 12 days running! Keep it up 🔥",
    "Welcome to Planet Pal!"
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Fallbacks
  const initials = userInfo?.name?.slice(0, 1).toUpperCase() || 'P';
  const profilePhoto = userInfo?.photoURL || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCY6_n-B0q3xy2F2yI8SvBIzKKAw7yK61h9Ugz7wQwUS2TczJiG2JtKGCAk46fsS6Zqfz7SBGXV_SrvuztJ059BKFm6ZzcNNmFwv8YnzmbFS4zd6zhWZPy1dwtrjFckFS1Q-FAVRZcrcZrdCbGCNfGzoHYVotLjhbFyvE1MTSaArn4A12hmfhdnUsFzvw1anRLDFJpv5MBTM5TqGegn0n7w0L-LgRp6t5RJRr1oqES_dVN5JZjLz8vUMXMEF_S4fyt2WrwGuojInDVe';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 md:px-8 py-3 bg-white/40 dark:bg-sky-900/40 backdrop-blur-xl rounded-full mt-4 mx-auto w-[92%] max-w-[1100px] border border-white/50 dark:border-sky-800/50 shadow-md">
      {/* Brand logo */}
      <button 
        onClick={() => setPage('home')} 
        className="flex items-center gap-2 text-headline-md font-headline-lg text-emerald-800 dark:text-emerald-400 hover:scale-105 transition-all text-left"
      >
        <span className="p-1.5 bg-emerald-100 dark:bg-emerald-950 rounded-full flex items-center justify-center">
          <Leaf className="w-5 h-5 text-emerald-700 dark:text-emerald-300" />
        </span>
        <span className="font-semibold tracking-tight">Planet Pal</span>
      </button>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-6">
        <button 
          onClick={() => setPage('home')}
          className={`font-label-lg text-label-lg transition-all ${
            currentPage === 'home' 
              ? 'text-emerald-700 border-b-4 border-emerald-600 pb-1 font-bold translate-y-0.5' 
              : 'text-zinc-600 dark:text-zinc-300 hover:text-emerald-600'
          }`}
        >
          Home
        </button>
        <button 
          onClick={() => setPage('island')}
          className={`font-label-lg text-label-lg transition-all ${
            currentPage === 'island' 
              ? 'text-emerald-700 border-b-4 border-emerald-600 pb-1 font-bold translate-y-0.5' 
              : 'text-zinc-600 dark:text-zinc-300 hover:text-emerald-600'
          }`}
        >
          My Island
        </button>
        <button 
          onClick={() => setPage('missions')}
          className={`font-label-lg text-label-lg transition-all ${
            currentPage === 'missions' 
              ? 'text-emerald-700 border-b-4 border-emerald-600 pb-1 font-bold translate-y-0.5' 
              : 'text-zinc-600 dark:text-zinc-300 hover:text-emerald-600'
          }`}
        >
          Missions
        </button>
        <button 
          onClick={() => setPage('collection')}
          className={`font-label-lg text-label-lg transition-all ${
            currentPage === 'collection' 
              ? 'text-emerald-700 border-b-4 border-emerald-600 pb-1 font-bold translate-y-0.5' 
              : 'text-zinc-600 dark:text-zinc-300 hover:text-emerald-600'
          }`}
        >
          Collection
        </button>
      </div>

      {/* Profile and Settings actions */}
      <div className="flex items-center gap-4 relative">
        {/* Notification bell */}
        <button 
          onClick={() => {
            setShowNotifications(!showNotifications);
            setShowDropdown(false);
          }}
          className="relative p-2 rounded-full hover:bg-emerald-50 dark:hover:bg-zinc-800 transition-colors text-emerald-700 dark:text-emerald-400"
        >
          <Bell className="w-5 h-5" />
          {notifications.length > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
          )}
        </button>

        {/* Notifications box */}
        {showNotifications && (
          <div className="absolute right-0 top-12 w-72 bg-white dark:bg-sky-900 border-2 border-emerald-920/10 rounded-2xl shadow-xl p-4 z-50">
            <h4 className="font-bold text-sm text-emerald-800 dark:text-emerald-400 mb-2 border-b pb-1">Notifications</h4>
            {notifications.length === 0 ? (
              <p className="text-xs text-zinc-500">All caught up!</p>
            ) : (
              <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
                {notifications.map((notif, i) => (
                  <div key={i} className="text-xs text-zinc-700 dark:text-zinc-300 bg-emerald-50/50 p-2 rounded-xl border border-emerald-100">
                    {notif}
                  </div>
                ))}
              </div>
            )}
            <button 
              onClick={() => setNotifications([])}
              className="text-[11px] text-zinc-500 hover:text-rose-500 underline mt-3 block text-right w-full"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Settings button */}
        <button 
          onClick={() => {
            openSettings();
            setShowDropdown(false);
            setShowNotifications(false);
          }}
          className="p-2 rounded-full hover:bg-emerald-50 dark:hover:bg-zinc-800 transition-colors text-emerald-700 dark:text-emerald-400"
        >
          <Settings className="w-5 h-5" />
        </button>

        {/* Profile Avatar Trigger */}
        {user ? (
          <div className="relative">
            <button 
              onClick={() => {
                setShowDropdown(!showDropdown);
                setShowNotifications(false);
              }}
              className="w-10 h-10 rounded-full overflow-hidden border-2 border-emerald-600 cursor-pointer shadow-sm active:scale-95 transition-transform flex items-center justify-center bg-emerald-100"
            >
              <img src={profilePhoto} alt={userInfo?.name || 'User'} className="w-full h-full object-cover" />
            </button>

            {/* Dropdown menu */}
            {showDropdown && (
              <div className="absolute right-0 top-12 w-52 bg-white dark:bg-sky-900 border-2 border-emerald-800/10 rounded-2xl shadow-xl overflow-hidden z-50 flex flex-col">
                <div className="p-3 border-b dark:border-zinc-800">
                  <p className="font-bold text-sm text-zinc-800 dark:text-zinc-100 truncate">{userInfo?.name || 'Explorer'}</p>
                  <p className="text-xs text-zinc-500 truncate">{userInfo?.email}</p>
                </div>
                <div className="p-1 flex flex-col">
                  {/* Quick Profile stats */}
                  <div className="p-2 text-xs text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5">
                    <Flame className="w-4 h-4" />
                    <span>Streak: {userInfo?.streak || 12} days</span>
                  </div>
                  <button 
                    onClick={() => {
                      setPage('island');
                      setShowDropdown(false);
                    }}
                    className="w-full text-left p-2.5 hover:bg-emerald-50 dark:hover:bg-zinc-800 rounded-xl text-zinc-700 dark:text-zinc-200 text-sm flex items-center gap-2"
                  >
                    <Map className="w-4 h-4" /> My Island
                  </button>
                  <button 
                    onClick={async () => {
                      setShowDropdown(false);
                      await logoutUser();
                    }}
                    className="w-full text-left p-2.5 hover:bg-rose-50 text-rose-600 rounded-xl text-sm flex items-center gap-2 font-bold"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button 
            onClick={() => setPage('auth')}
            className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold text-xs"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};
