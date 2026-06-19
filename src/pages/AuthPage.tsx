import React, { useState } from 'react';
import { signUpWithEmail, loginWithEmail, loginWithGoogle } from '../firebase/auth';
import { Leaf, Mail, Lock, User, Sparkles } from 'lucide-react';

interface AuthPageProps {
  onSuccess: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isRegister) {
        if (!name.trim()) throw new Error("Please enter your name!");
        await signUpWithEmail(email, password, name);
      } else {
        await loginWithEmail(email, password);
      }
      onSuccess();
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "An authentication error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      await loginWithGoogle();
      onSuccess();
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Google Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[500px] mx-auto bg-white/95 dark:bg-zinc-900/95 border-4 border-b-8 border-emerald-800/10 dark:border-emerald-500/20 rounded-xl p-8 shadow-2xl relative overflow-hidden my-12 animate-fade-in">
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-emerald-100 dark:bg-emerald-950/40 rounded-full blur-xl pointer-events-none"></div>
      
      <div className="text-center mb-8 relative z-10">
        <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-emerald-500/10">
          <Leaf className="w-8 h-8 text-emerald-700 dark:text-emerald-300" />
        </div>
        <h2 className="font-display-lg text-headline-lg text-emerald-800 dark:text-emerald-400">
          {isRegister ? "Join Planet Pal" : "Welcome Back!"}
        </h2>
        <p className="text-sm text-zinc-500 mt-2">
          {isRegister ? "Create an account to start your eco-island." : "Log in to check on Earthy and your custom island."}
        </p>
      </div>

      {error && (
        <div className="bg-rose-50 text-rose-700 p-3 rounded-lg border border-rose-200 text-xs mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {isRegister && (
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-zinc-650 dark:text-zinc-400 uppercase tracking-wider">Your Name</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-zinc-400">
                <User className="w-4 h-4" />
              </span>
              <input
                required
                type="text"
                placeholder="E.g., Leo Green"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-9 pr-3 py-3 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        )}

        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-zinc-650 dark:text-zinc-400 uppercase tracking-wider">Email Address</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-zinc-400">
              <Mail className="w-4 h-4" />
            </span>
            <input
              required
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-9 pr-3 py-3 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-zinc-650 dark:text-zinc-400 uppercase tracking-wider">Password</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-zinc-400">
              <Lock className="w-4 h-4" />
            </span>
            <input
              required
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-9 pr-3 py-3 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 py-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-850 text-white font-label-lg text-label-lg rounded-full border-b-4 border-emerald-800 shadow-md active:translate-y-1 active:border-b-0 transition-all font-bold uppercase tracking-wider text-xs"
        >
          {loading ? "Please wait..." : isRegister ? "Sign Up" : "Log In"}
        </button>
      </form>

      <div className="relative my-6 text-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-zinc-200 dark:border-zinc-800"></div>
        </div>
        <span className="relative bg-white dark:bg-zinc-900 px-4 text-xs text-zinc-400 uppercase tracking-widest">Or</span>
      </div>

      <button
        type="button"
        onClick={handleGoogleSignIn}
        disabled={loading}
        className="w-full py-4 bg-white hover:bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200 font-bold rounded-full shadow-sm flex items-center justify-center gap-2 active:translate-y-0.5 transition-all text-xs uppercase"
      >
        <img src="https://www.google.com/favicon.ico" alt="Google logo" className="w-4 h-4" />
        Sign In with Google
      </button>

      <div className="mt-8 text-center text-xs text-zinc-500">
        {isRegister ? (
          <p>
            Already have an account?{" "}
            <button onClick={() => setIsRegister(false)} className="text-emerald-600 font-bold hover:underline">
              Log In
            </button>
          </p>
        ) : (
          <p>
            Don't have an account yet?{" "}
            <button onClick={() => setIsRegister(true)} className="text-emerald-600 font-bold hover:underline">
              Sign Up
            </button>
          </p>
        )}
      </div>
    </div>
  );
};
