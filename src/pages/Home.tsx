import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { usePlanet } from '../context/PlanetContext';
import { Star, Award, Compass, AlertCircle, ArrowRight, Flame, Lock } from 'lucide-react';

interface HomeProps {
  onStartJourney: () => void;
  setPage: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onStartJourney, setPage }) => {
  const { user, userInfo } = useAuth();
  const { carbonScore, earthState } = usePlanet();
  const [earthPosition, setEarthPosition] = useState({ x: 0, y: 0 });

  // Floating micro-interaction
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (window.innerWidth / 2 - e.pageX) / 25;
      const y = (window.innerHeight / 2 - e.pageY) / 25;
      setEarthPosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="w-full max-w-[1100px] mx-auto px-4 md:px-8 pt-6 pb-12 flex flex-col items-center justify-center text-center">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center mt-6">
        {/* Earthy Character Frame */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 mb-6 group select-none">
          {/* Character Ambient Shadow */}
          <div 
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1/2 h-4 bg-emerald-950/10 dark:bg-black/20 rounded-[100%] blur-xl transition-transform duration-500 scale-100 group-hover:scale-110"
          ></div>
          
          {/* Floating Earthy Image with Javascript Parallax coordinate */}
          <div 
            className="w-full h-full transition-transform duration-200 ease-out animate-[bounce_6s_ease-in-out_infinite]"
            style={{ 
              transform: `translate(${earthPosition.x}px, ${earthPosition.y}px)` 
            }}
          >
            <img 
              className="w-full h-full object-contain pointer-events-none" 
              alt="Earthy - The friendly 3D Earth character with sweet eyes and a joyful grin" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1qcDtxTU7ZfRu57Bgs0BxrnSS6w89l1lcQ1EhsTLecNRYVFjxFfssW6yEzUvEyokoLVeE178n4FYSTRwIN736pu2NZbBbwxiKtYX610bC8KRaesNxku0hZ1c2Sq-Hgenrn_JJjTkIfQOa5SBXuSHngE8fni9spFh95Lp5-eicq4gavfP0UphZt4R6p0Qm06xJDXhNQmcW9Bi-jaUolm7g3e915WSgK1EJXIJYg5P3Jx5Swkpd20ZMRZRW927Tk-jYZ6JRdU38_M3I"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Interactive Badges floating near Earthy */}
          <button 
            onClick={() => setPage('collection')}
            className="absolute -top-3 -right-3 bg-[#ffe089] text-[#241a00] p-3 rounded-full shadow-lg border-2 border-[#745c00] hover:scale-110 active:scale-95 transition-transform"
            title="View Badges Collection"
          >
            <Star className="w-5 h-5 text-[#745c00] fill-[#745c00]" />
          </button>
          
          <button 
            onClick={() => setPage('island')}
            className="absolute bottom-10 -left-6 bg-[#7cfbab] text-[#00210e] p-3 rounded-full shadow-lg border-2 border-[#006d3c] hover:scale-110 active:scale-95 transition-transform"
            title="My Island Status"
          >
            <Award className="w-5 h-5 text-[#006d3c]" />
          </button>
        </div>

        {/* Headlines */}
        <h1 className="font-display-lg text-display-lg text-[#241a0d] dark:text-zinc-100 mb-3 tracking-tight">
          Let's Keep Earth Happy
        </h1>
        <p className="font-body-lg text-lg text-zinc-600 dark:text-zinc-350 max-w-lg mb-8 leading-relaxed">
          Small choices make a big difference. Start your eco-friendly journey and watch your tiny island flourish with life!
        </p>

        {/* Action Button */}
        <button 
          onClick={onStartJourney}
          className="squishy-button group relative bg-[#006d3c] hover:bg-emerald-700 text-white px-10 py-5 rounded-full font-label-lg text-lg border-b-4 border-[#00522c] shadow-xl flex items-center justify-center gap-3 active:translate-y-1 transition-all select-none cursor-pointer"
        >
          <span>{userInfo?.score ? "Check Footprint / Play today" : "Start My Journey"}</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
        </button>
      </section>

      {/* Bento Grid layout containing daily active metrics and achievements preview */}
      <section className="w-full mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        {/* Daily Mission banner */}
        <div 
          onClick={() => setPage('missions')}
          className="cursor-pointer md:col-span-2 glass-panel-medium p-6 md:p-8 rounded-[32px] md:rounded-[40px] shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col md:flex-row items-center gap-6 group"
        >
          <div className="w-24 h-24 bg-[#d3e4ff] rounded-full flex items-center justify-center border-4 border-[#0060aa] shrink-0">
            <Compass className="w-12 h-12 text-[#004882]" />
          </div>
          <div className="flex-grow">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#58a6ff] text-white dark:bg-[#004882] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Active Mission
              </span>
              <span className="text-zinc-400 text-xs font-semibold select-none">• 4h left</span>
            </div>
            <h3 className="font-headline-md text-xl font-bold text-zinc-850 dark:text-zinc-100 mb-1">
              The Great Reusable Quest
            </h3>
            <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-snug">
              Carry a reusable bottle today to earn 50 Sprouts and unlock a rare floral seed patch for your island.
            </p>
          </div>
          <button className="bg-[#0060aa] text-white p-4 rounded-full border-b-4 border-[#001c38] hover:bg-[#004882] select-none transition-colors self-end md:self-center">
            <ArrowRight className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Progress Sticker */}
        <div className="glass-panel-medium p-6 md:p-8 rounded-[32px] md:rounded-[40px] shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
          <div>
            <h4 className="font-label-lg text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4">My Growth</h4>
            <div className="flex items-end justify-between mb-2">
              <span className="text-4xl font-headline-lg font-bold text-[#006d3c] dark:text-emerald-400 leading-none">
                Lv. {userInfo?.level === 'Paradise Island' ? '15' : userInfo?.level === 'Forest' ? '12' : userInfo?.level === 'Trees' ? '8' : userInfo?.level === 'Flowers' ? '4' : '1'}
              </span>
              <span className="text-xs font-bold text-[#00210e] bg-[#7cfbab] px-2.5 py-1 rounded-full select-none">
                {userInfo?.level || 'Seed'} Gardener
              </span>
            </div>
          </div>
          
          <div className="w-full h-4 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden relative border border-zinc-300 dark:border-zinc-700">
            <div 
              className="h-full bg-[#47c97e] rounded-full relative transition-all duration-100s"
              style={{ width: `${Math.min(100, Math.max(15, (userInfo?.score || 45) * 1.5))}%` }}
            >
              <div className="absolute right-0 top-0 h-full w-2 bg-emerald-950/20"></div>
            </div>
          </div>
          <p className="text-xs text-zinc-500 font-semibold mt-3">
            {userInfo?.score || 45} / 100 EP to next level tier.
          </p>
        </div>
      </section>

      {/* Collection Preview Section */}
      <section className="w-full mt-10">
        <h3 className="font-headline-md text-sm font-bold text-zinc-500 uppercase tracking-widest text-left mb-4 select-none">
          Recent Items Discovered
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div 
            onClick={() => setPage('collection')}
            className="glass-panel-light p-4 rounded-2xl shadow-sm flex flex-col items-center gap-2 group cursor-pointer hover:bg-white/60 dark:hover:bg-zinc-900/60 transition-all"
          >
            <div className="w-24 h-24 flex items-center justify-center">
              <img 
                className="w-full h-full object-contain group-hover:scale-110 transition-transform" 
                alt="Teal Succulent item description mockup"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbaTRZZrTkZWkZE72ZB_fLeFE3UmRetFMKCzzgBudLx9t4mufMZxlk_Gk5lARv9elUor21f1oEWIzU6VIHksg4fS1noZvgBTvNCP8-P1FcqlTW_FYBdU2bYXBRb-XxOoyQd4y5pDu5WsjYqWL3ju3vYIrVpbZM0xILH9hcQeqoX--5Y8CAQFhJeiptjUGGk1AYp1HVK8-98O1ZrHl6fix-3C7fDR5LQQD06Y-NKDKLKdSTGbxgAjBU6GLgwmAzF2u7n8Wu1lap60x_"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">Teal Succulent</span>
          </div>

          <div 
            onClick={() => setPage('collection')}
            className="glass-panel-light p-4 rounded-2xl shadow-sm flex flex-col items-center gap-2 group cursor-pointer hover:bg-white/60 dark:hover:bg-zinc-900/60 transition-all"
          >
            <div className="w-24 h-24 flex items-center justify-center">
              <img 
                className="w-full h-full object-contain group-hover:scale-110 transition-transform" 
                alt="Honey Core artifact item mockup"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiXuETZiDERUq0rsp27r6ILiv7gKN3Dxuzxo0mKuvLJo9sj9I1Mmf0mdVA__lDUjAXKcX3pj1V3y0ZKaOlYixJ9r-S1_VYbnIbkze6xX3q2xGdxX3Ehv8Ghxioyc--554_mHwIl5GaWjp18f-4511hyHwSyoZ5YpcZODW6b81TXhMmST6ZqcY-_Z_6pwXfUCf8H8wjHsRgi0z8B4TmQ6D2hbwUnP2ZeD3vxLDg4Ks4AFbMlihMUss0NkSTkpoW1lKOaYGuC2Wz8eW0"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">Honey Core</span>
          </div>

          <div 
            onClick={() => setPage('collection')}
            className="glass-panel-light p-4 rounded-2xl shadow-sm flex flex-col items-center gap-2 group cursor-pointer hover:bg-white/60 dark:hover:bg-zinc-900/60 transition-all"
          >
            <div className="w-24 h-24 flex items-center justify-center">
              <img 
                className="w-full h-full object-contain group-hover:scale-110 transition-transform" 
                alt="Happy Nimbus cloud companion mockup"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwzIZjFoXhbfKBZ4B49eeC-JGy5TKN8aDRWEamI6GseknxP0JZ5jUVYHn0Sy-YBdzCBe61cYZRumSckxKC_-tF2-UH5T95dR7Xn4pNNMKwE78cW9cf_sZl8qJC-14-F6tFEvIxPTIAO4QEzWlnMcYUerUXZ_rRfEStt-sElc_RcB6bSOhVnFr7h-8qlzRs089eQCvSE_IOTwQx0hSKZuCYXs5WN4fuqfiShU-QLzWqB6WGeK3930Muy9JQa8rGV6MfZKu_ONyFfneP"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">Happy Nimbus</span>
          </div>

          <div 
            onClick={() => setPage('collection')}
            className="glass-panel-light p-4 rounded-2xl border-2 border-dashed border-zinc-200 dark:border-zinc-850 shadow-sm flex flex-col items-center justify-center gap-2 group cursor-pointer hover:bg-white/60 dark:hover:bg-zinc-900/60 transition-all min-h-[170px]"
          >
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-zinc-400">
              <Lock className="w-6 h-6" />
            </div>
            <span className="font-bold text-xs text-zinc-400">Locked Slot</span>
          </div>
        </div>
      </section>
    </div>
  );
};
