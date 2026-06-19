import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { usePlanet } from '../context/PlanetContext';
import { useUserData } from '../context/UserContext';
import { Mission } from '../types';
import { Play, RotateCcw, Check, Pin, Award, Sparkles, Sprout, Heart, Coffee } from 'lucide-react';

interface MyIslandProps {
  setPage: (page: string) => void;
}

export const MyIsland: React.FC<MyIslandProps> = ({ setPage }) => {
  const { user, userInfo } = useAuth();
  const { carbonScore, earthState } = usePlanet();
  const { missions, loadingData, completeMission } = useUserData();
  const [claimingId, setClaimingId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const displayLevel = userInfo?.level || 'Seed';
  const displayScore = userInfo?.score || 45;

  const handleClaim = async (mission: Mission) => {
    setClaimingId(mission.id);
    try {
      await completeMission(mission);
      setToastMessage(`Yay! You completed "${mission.title}" and gained +${mission.points} Earth Points! 🌱`);
      setTimeout(() => setToastMessage(null), 5000);
    } catch (e) {
      console.error(e);
    } finally {
      setClaimingId(null);
    }
  };

  return (
    <div className="w-full max-w-[1100px] mx-auto px-4 md:px-8 pt-6 pb-20 flex flex-col md:flex-row gap-8 lg:gap-12 items-start justify-center animate-fade-in">
      
      {toastMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#fff8f4] border-4 border-emerald-600 px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce">
          <span className="p-1 bg-[#7cfbab] rounded-full text-emerald-800">
            <Sparkles className="w-6 h-6" />
          </span>
          <p className="font-bold text-sm text-[#006d3c]">{toastMessage}</p>
        </div>
      )}

      {/* Left Column: Floating Island Circular Graphic & Progression */}
      <div className="flex-1 w-full relative group">
        <div className="animate-[bounce_6s_ease-in-out_infinite] relative z-10">
          <div className="aspect-square w-full max-w-[480px] mx-auto relative rounded-full shadow-2xl overflow-visible">
            {/* Circular Floating Island Artwork with skeuomorphic border frame */}
            <img 
              className="w-full h-full object-cover rounded-full border-[12px] border-[#f9e5d0] dark:border-zinc-800 shadow-[0_20px_50px_rgba(0,109,60,0.25)] select-none pointer-events-none" 
              alt="Floating physical paradise island illustration" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgzl1ANc26agh8oI5006rd6iMKI3dSY0Qx6aPPaAQ9I4PjD2B9Tp74g3IORD9_xy3Kzy8vQsPX9-tjollMveoDmFI1-xvRmhWSTTK-o-3n6cGo6SQtWZgWiv549kWT2yV37o0zsR_BCvr2VnDDlI1I2tcUvE0orsgbmrNOcQp2FyKtVLQZMb6o9DRcZeMW3UhzaGs3ffomd_g3ZsjlRGLqas6jifVe-ZubBDr_MMpiGdxhtgU1usSbFShhWNoKTEYyOF7WCOOZHHHv"
              referrerPolicy="no-referrer"
            />
            {/* Floating text badge with dynamic user levels */}
            <div className="absolute top-[20%] -left-6 glass-panel-heavy p-3 rounded-xl shadow-lg hover:scale-105 transition-transform">
              <p className="text-[#006d3c] dark:text-emerald-450 font-bold text-xs flex items-center gap-2">
                <Sprout className="w-3.5 h-3.5 text-emerald-600" />
                {displayLevel} Tier
              </p>
            </div>
            
            {/* Second micro badge */}
            <div className="absolute bottom-[20%] -right-6 glass-panel-heavy p-3 rounded-xl shadow-lg hover:scale-105 transition-transform">
              <p className="text-zinc-700 dark:text-zinc-300 font-bold text-xs flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-emerald-600 fill-emerald-100" />
                Score: {displayScore} EP
              </p>
            </div>
          </div>
        </div>

        {/* Progression tracker */}
        <div className="mt-12 glass-panel-medium p-6 md:p-8 rounded-3xl shadow-xl">
          <div className="flex justify-between items-end mb-4 text-left">
            <div>
              <h2 className="font-headline-md text-xl font-bold text-[#006d3c] dark:text-emerald-400">Island Growth</h2>
              <p className="text-zinc-650 dark:text-zinc-400 text-sm">Your thriving custom landscape level.</p>
            </div>
            <div className="text-right">
              <span className="text-[#006d3c] dark:text-emerald-400 font-bold text-lg">
                {displayLevel === 'Paradise Island' ? '100' : displayLevel === 'Forest' ? '78' : displayLevel === 'Trees' ? '50' : displayLevel === 'Flowers' ? '30' : '10'}%
              </span>
            </div>
          </div>
          
          <div className="w-full h-6 bg-white dark:bg-zinc-900 rounded-full p-1 border-2 border-[#006d3c]/20 relative">
            <div 
              className="h-full bg-gradient-to-r from-emerald-400 to-emerald-700 rounded-full transition-all duration-1000 ease-out relative"
              style={{ 
                width: displayLevel === 'Paradise Island' ? '100%' : displayLevel === 'Forest' ? '78%' : displayLevel === 'Trees' ? '50%' : displayLevel === 'Flowers' ? '30%' : '14%'
              }}
            >
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-white text-[10px]">✿</span>
            </div>
          </div>
          
          <div className="flex justify-between mt-3 text-xs font-bold text-zinc-500 uppercase tracking-wider">
            <span className="flex items-center gap-1"><Sprout className="w-3.5 h-3.5" /> Seed</span>
            <span className="flex items-center gap-1 text-emerald-600"><Award className="w-3.5 h-3.5" /> Paradise</span>
          </div>
        </div>
      </div>

      {/* Right Column: Frosted Glass Pinned Missions Board */}
      <div className="w-full md:w-[400px] relative">
        {/* Glass design frame */}
        <div className="glass-panel-heavy p-6 rounded-[32px] md:rounded-[40px] shadow-2xl relative">
          
          <div className="mt-2 mb-6 text-center select-none">
            <h3 className="font-headline-md text-lg font-black text-emerald-800 dark:text-emerald-400 tracking-widest uppercase flex items-center justify-center gap-1.5">
              <Sprout className="w-5 h-5 text-emerald-600 animate-pulse" />
              Missions Board
            </h3>
          </div>

          {/* List of active pinned task stickers */}
          <div className="flex flex-col gap-5 max-h-[460px] overflow-y-auto pr-1">
            {missions.length === 0 ? (
              <div className="bg-white p-5 rounded-xl text-center shadow-md">
                <Coffee className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                <p className="text-zinc-600 text-xs font-bold">No active missions!</p>
                <button 
                  onClick={() => setPage('missions')}
                  className="text-xs text-emerald-700 underline font-bold mt-1"
                >
                  Reload Daily List
                </button>
              </div>
            ) : (
              missions.map((m, index) => {
                const rotation = index % 3 === 0 ? '-rotate-1' : index % 3 === 1 ? 'rotate-2' : '-rotate-2';
                const pinColor = index % 3 === 0 ? 'bg-red-500' : index % 3 === 1 ? 'bg-emerald-500' : 'bg-blue-500';
                const isCompleted = m.isCompleted;

                return (
                  <div 
                    key={m.id}
                    className={`glass-panel-light p-4.5 rounded-xl shadow-md transition-all relative ${rotation} hover:rotate-0 hover:scale-[1.02] hover:bg-white/60 dark:hover:bg-zinc-900/60`}
                  >
                    {/* Floating map pin sticker pin */}
                    <div className={`absolute -top-3.5 ${index % 2 === 0 ? 'left-4' : 'right-4'} w-8 h-8 ${pinColor} rounded-full flex items-center justify-center border-2 border-white shadow-md z-10`}>
                      <Pin className="w-4 h-4 text-white fill-white -rotate-45" />
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="p-2.5 bg-emerald-50 dark:bg-zinc-950 rounded-full text-emerald-800 dark:text-emerald-450 mt-1 shrink-0">
                        {isCompleted ? (
                          <Check className="w-5 h-5 text-emerald-600 font-black" />
                        ) : (
                          <Sprout className="w-5 h-5 text-emerald-700" />
                        )}
                      </div>
                      
                      <div className="text-left flex-grow">
                        <h4 className="font-bold text-sm text-[#006d3c] dark:text-emerald-450">{m.title}</h4>
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 leading-snug">{m.description}</p>
                        
                        {isCompleted ? (
                          <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-600 font-bold bg-emerald-50 dark:bg-zinc-950 p-1 px-3.5 rounded-full w-fit border border-emerald-200">
                            <span className="block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            Verified Done
                          </div>
                        ) : (
                          <button 
                            disabled={claimingId === m.id}
                            onClick={() => handleClaim(m)}
                            className="mt-3 bg-[#0060aa] hover:bg-[#004882] disabled:bg-zinc-400 text-white font-semibold text-xs py-1.5 px-4 rounded-full shadow-[0_3px_0_0_#003a6b]"
                          >
                            {claimingId === m.id ? "Syncing..." : `Claim +${m.points} 🌱`}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <button 
            onClick={() => setPage('missions')}
            className="mt-6 w-full bg-[#15803d] hover:bg-emerald-700 text-white font-bold py-3.5 rounded-full shadow-lg hover:shadow-emerald-200/50 flex items-center justify-center gap-2 text-xs uppercase tracking-wider transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            Manage Missions List
          </button>
        </div>
      </div>
    </div>
  );
};
