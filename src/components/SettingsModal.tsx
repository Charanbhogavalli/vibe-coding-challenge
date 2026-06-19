import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { X, Volume2, VolumeX, User, HelpCircle, AlertCircle, RefreshCcw } from 'lucide-react';
import { handleFirestoreError, OperationType } from '../firebase/errorUtils';

interface SettingsModalProps {
  onClose: () => void;
}

const AVATAR_OPTIONS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCY6_n-B0q3xy2F2yI8SvBIzKKAw7yK61h9Ugz7wQwUS2TczJiG2JtKGCAk46fsS6Zqfz7SBGXV_SrvuztJ059BKFm6ZzcNNmFwv8YnzmbFS4zd6zhWZPy1dwtrjFckFS1Q-FAVRZcrcZrdCbGCNfGzoHYVotLjhbFyvE1MTSaArn4A12hmfhdnUsFzvw1anRLDFJpv5MBTM5TqGegn0n7w0L-LgRp6t5RJRr1oqES_dVN5JZjLz8vUMXMEF_S4fyt2WrwGuojInDVe',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC-bYUEPJ1f8lXvGyzvNN6Ap_Mi6myLslDqXEnphzyw_7rd7FHICRvxvt5tdNmfi_Bktl2fYWpo9W3dP6fakTBh1BzTC8fzPTzfCF64RXvb0gtWuip4OTqAjAUWQ9hAcmtgyHzDt4MWhSgEKcZToSecnMbGqfSi0czx_zwJsywKZuwrEld6H9fEqYJ4Oj2yRc9xSHuRGhVuUYEIvUujUw2McTVXtDJgg557MjS55qUBKSPue0hzGTamUp8QgUMPUmHNVrqBw24hFPBL'
];

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const { user, userInfo, refreshUserInfo } = useAuth();
  const [name, setName] = useState(userInfo?.name || '');
  const [photoURL, setPhotoURL] = useState(userInfo?.photoURL || AVATAR_OPTIONS[0]);
  const [sound, setSound] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    setError(null);
    const userPath = `users/${user.uid}`;
    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        name: name,
        photoURL: photoURL
      });
      await refreshUserInfo();
      onClose();
    } catch (e: any) {
      handleFirestoreError(e, OperationType.UPDATE, userPath);
      setError(e?.message || 'Error updating profile settings.');
    } finally {
      setSaving(false);
    }
  };

  const handleResetScore = async () => {
    if (!user) return;
    if (!window.confirm("Are you sure you want to reset your island score back to 45 EP (Normal)?")) return;
    setSaving(true);
    const userPath = `users/${user.uid}`;
    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        score: 45,
        level: 'Normal'
      });
      await refreshUserInfo();
      onClose();
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, userPath);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-zinc-900 border-4 border-[#8b5e3c] rounded-3xl p-6 max-w-[480px] w-full text-left shadow-2xl relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 rounded-full cursor-pointer text-zinc-500"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-headline-md text-[#8b5e3c] text-xl font-bold mb-6 flex items-center gap-2">
          ⚙️ Settings Panel
        </h3>

        {error && (
          <div className="bg-rose-50 text-rose-700 text-xs p-3 rounded-lg border border-rose-100 mb-4">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-5">
          {/* Sounds toggler */}
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <h4 className="font-bold text-sm text-zinc-800 dark:text-zinc-200">Ambient Sound FX</h4>
              <p className="text-[11px] text-zinc-400">Enable soft breeze background sound effects.</p>
            </div>
            <button 
              onClick={() => setSound(!sound)}
              className={`p-3 rounded-full border-2 ${sound ? 'bg-emerald-50 text-emerald-700 border-emerald-555' : 'bg-zinc-100 text-zinc-400 border-zinc-300'}`}
            >
              {sound ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
          </div>

          {/* Profile Name info */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Player Name</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-zinc-400">
                <User className="w-4 h-4" />
              </span>
              <input 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Explorer Name"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Avatar selector */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Select Character Avatar</span>
            <div className="flex gap-4">
              {AVATAR_OPTIONS.map((item, id) => (
                <button 
                  key={id}
                  onClick={() => setPhotoURL(item)}
                  className={`w-14 h-14 rounded-full overflow-hidden border-4 cursor-pointer transition-transform hover:scale-105 active:scale-95 ${photoURL === item ? 'border-[#006d3c]' : 'border-zinc-200'}`}
                >
                  <img src={item} alt="Avatar option" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Helper items */}
          <div className="bg-amber-50 dark:bg-zinc-950 rounded-xl p-3 border border-amber-200 dark:border-zinc-850 flex gap-2.5 items-start mt-2">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-[10px] text-zinc-650 dark:text-zinc-400 leading-normal">
              Need help? Your scores, actions, and milestones are persistent in standard cloud Firestore. Clear browser caches anytime without losing islands!
            </p>
          </div>
        </div>

        {/* Modal actions */}
        <div className="mt-8 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex justify-between gap-4">
          {user && (
            <button 
              onClick={handleResetScore}
              className="text-xs text-rose-500 hover:text-rose-700 font-bold flex items-center gap-1 cursor-pointer"
            >
              <RefreshCcw className="w-3.5 h-3.5" /> Reset Score
            </button>
          )}

          <div className="flex gap-2">
            <button 
              onClick={onClose}
              className="px-4 py-2 border text-zinc-500 hover:bg-zinc-50 rounded-full text-xs font-bold font-medium"
            >
              Cancel
            </button>
            <button 
              onClick={handleSave}
              disabled={saving}
              className="px-6 py-2.5 bg-[#8b5e3c] hover:bg-[#70492c] text-white rounded-full font-bold text-xs uppercase"
            >
              {saving ? "Saving..." : "Save Settings"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
