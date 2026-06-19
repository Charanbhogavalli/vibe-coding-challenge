import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full max-w-[1100px] mx-auto py-12 px-6 flex flex-col md:flex-row justify-between items-center gap-6 bg-gradient-to-t from-emerald-50/10 dark:from-zinc-950/10 to-transparent mt-16">
      <div className="flex flex-col items-center md:items-start">
        <div className="font-headline-md text-headline-md text-emerald-800 dark:text-emerald-400 mb-2">Planet Pal</div>
        <div className="font-body-md text-sm text-zinc-500">© 2024 Planet Pal. Your tiny corner of the universe.</div>
      </div>
      <div className="flex gap-8">
        <a className="text-zinc-500 hover:text-emerald-700 dark:hover:text-emerald-400 text-sm underline decoration-2 underline-offset-4 transition-all duration-200" href="#privacy">Privacy</a>
        <a className="text-zinc-500 hover:text-emerald-700 dark:hover:text-emerald-400 text-sm underline decoration-2 underline-offset-4 transition-all duration-200" href="#terms">Terms</a>
        <a className="text-zinc-500 hover:text-emerald-700 dark:hover:text-emerald-400 text-sm underline decoration-2 underline-offset-4 transition-all duration-200" href="#support">Support</a>
      </div>
    </footer>
  );
};
