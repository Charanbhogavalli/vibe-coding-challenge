import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { usePlanet } from '../context/PlanetContext';
import { useUserData } from '../context/UserContext';
import { Mission } from '../types';
import { Sprout, Compass, CheckCircle2, RotateCcw, Award, Sparkles, Filter, Leaf, ShieldAlert } from 'lucide-react';

export const Missions: React.FC = () => {
  const { user, userInfo } = useAuth();
  const { missions, loadingData, completeMission, fetchMissions } = useUserData();
  const [claimingId, setClaimingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'todo' | 'done'>('all');
  const [feedback, setFeedback] = useState<string | null>(null);

  const displayedMissions = missions.filter(m => {
    if (filter === 'todo') return !m.isCompleted;
    if (filter === 'done') return m.isCompleted;
    return true;
  });

  const handleComplete = async (m: Mission) => {
    setClaimingId(m.id);
    try {
      await completeMission(m);
      setFeedback(`Amazing job! You logged "${m.title}". Earth thanks you for your action! +${m.points} EP. 🌷`);
      setTimeout(() => setFeedback(null), 5000);
    } catch (err) {
      console.error(err);
    } finally {
      setClaimingId(null);
    }
  };

  return (
    <div className="w-full max-w-[900px] mx-auto px-4 md:px-8 py-6 text-center animate-fade-in">
      <header className="mb-10 text-center relative z-10 select-none">
        <div className="w-16 h-16 bg-emerald-50 dark:bg-zinc-900 rounded-full flex items-center justify-center border border-emerald-200 mx-auto mb-4">
          <Compass className="w-8 h-8 text-emerald-800 dark:text-emerald-400" />
        </div>
        <h1 className="font-display-lg text-display-lg text-emerald-800 dark:text-emerald-400 mb-2">
          Daily Missions Center
        </h1>
        <p className="text-zinc-600 dark:text-zinc-300 text-sm max-w-lg mx-auto">
          Every sustainable habit triggers magical growth! Complete these tasks to flourish your paradise island.
        </p>
      </header>

      {feedback && (
        <div className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 p-4 rounded-xl border-2 border-emerald-400 text-sm font-bold mb-6 flex items-center gap-3 justify-center shadow-lg animate-bounce">
          <Sparkles className="w-5 h-5 text-emerald-600 animate-spin" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Filters HUD */}
      <div className="glass-panel-medium rounded-3xl p-4.5 flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 shadow-md">
        <div className="flex items-center gap-1.5 text-zinc-650 dark:text-zinc-300 text-xs font-bold uppercase tracking-wider select-none">
          <Filter className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
          <span>Missions Filter:</span>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button 
            onClick={() => setFilter('all')} 
            className={`flex-1 sm:flex-initial text-xs px-4.5 py-2.5 rounded-full font-bold transition-all ${filter === 'all' ? 'bg-[#006d3c] text-white shadow-md' : 'glass-panel-light text-zinc-700 dark:text-zinc-300 hover:bg-white/60 dark:hover:bg-zinc-900/60'}`}
          >
            All Quests ({missions.length})
          </button>
          <button 
            onClick={() => setFilter('todo')} 
            className={`flex-1 sm:flex-initial text-xs px-4.5 py-2.5 rounded-full font-bold transition-all ${filter === 'todo' ? 'bg-[#006d3c] text-white shadow-md' : 'glass-panel-light text-zinc-700 dark:text-zinc-300 hover:bg-white/60 dark:hover:bg-zinc-900/60'}`}
          >
            To Do ({missions.filter(m => !m.isCompleted).length})
          </button>
          <button 
            onClick={() => setFilter('done')} 
            className={`flex-1 sm:flex-initial text-xs px-4.5 py-2.5 rounded-full font-bold transition-all ${filter === 'done' ? 'bg-[#006d3c] text-white shadow-md' : 'glass-panel-light text-zinc-700 dark:text-zinc-300 hover:bg-white/60 dark:hover:bg-zinc-900/60'}`}
          >
            Done ({missions.filter(m => m.isCompleted).length})
          </button>
        </div>
      </div>

      {!user ? (
        <div className="bg-amber-50 rounded-xl p-8 text-center border-2 border-amber-200">
          <ShieldAlert className="w-12 h-12 text-amber-600 mx-auto mb-3" />
          <h3 className="font-bold text-zinc-700">Please log in</h3>
          <p className="text-zinc-500 text-xs mt-1">Daily missions and saving completion state requires logging in.</p>
        </div>
      ) : loadingData ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs text-zinc-500 font-semibold uppercase tracking-widest animate-pulse">Consulting Climate Database...</p>
        </div>
      ) : displayedMissions.length === 0 ? (
        <div className="bg-white dark:bg-zinc-900 rounded-2xl p-12 text-center border-2 border-zinc-100 shadow-md">
          <Leaf className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" />
          <h3 className="font-bold text-zinc-750 dark:text-zinc-200">No missions found</h3>
          <p className="text-zinc-500 text-xs mt-1">Try changing your filter settings to see other daily quests!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {displayedMissions.map((m) => (
            <div 
              key={m.id}
              className={`glass-panel-medium rounded-[24px] md:rounded-[32px] p-6 text-left transition-all ${
                m.isCompleted 
                  ? 'opacity-70 bg-emerald-100/10 dark:bg-zinc-950/15' 
                  : 'hover:shadow-xl hover:-translate-y-0.5 hover:bg-white/60 dark:hover:bg-zinc-900/60'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className={`p-4 rounded-full mt-1 shrink-0 ${m.isCompleted ? 'bg-emerald-100' : 'bg-emerald-50'}`}>
                    <Sprout className={`w-6 h-6 ${m.isCompleted ? 'text-emerald-700' : 'text-emerald-800'}`} />
                  </div>
                  <div>
                    <h3 className="font-headline-md text-md font-bold text-zinc-850 dark:text-zinc-100 flex items-center gap-2">
                      {m.title}
                      {m.isCompleted && (
                        <span className="bg-emerald-600 text-white text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1 select-none">
                          <CheckCircle2 className="w-3 h-3" /> Verified
                        </span>
                      )}
                    </h3>
                    <p className="text-zinc-650 dark:text-zinc-300 text-xs leading-relaxed mt-1">{m.description}</p>
                    <div className="flex gap-4 mt-3 select-none">
                      <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wide bg-zinc-100 dark:bg-zinc-950 px-2.5 py-1 rounded">
                        Category: {m.category}
                      </span>
                      <span className="text-[11px] font-bold text-emerald-800 bg-[#7cfbab] px-2.5 py-1 rounded">
                        +{m.points} Earth Points
                      </span>
                    </div>
                  </div>
                </div>

                {!m.isCompleted && (
                  <button 
                    disabled={claimingId === m.id}
                    onClick={() => handleComplete(m)}
                    className="sm:self-center w-full sm:w-auto bg-[#006d3c] hover:bg-emerald-700 disabled:bg-zinc-300 text-white font-bold text-xs py-3 px-6 rounded-full border-b-4 border-[#00522c] active:translate-y-1 active:border-b-0 shadow-md transition-all uppercase tracking-wider whitespace-nowrap cursor-pointer"
                  >
                    {claimingId === m.id ? "Syncing..." : "Done! Claim 🌱"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Manual refresh action */}
      <div className="mt-12 flex justify-center gap-4">
        <button 
          onClick={fetchMissions}
          className="bg-white dark:bg-zinc-900 hover:bg-zinc-50 text-zinc-700 dark:text-zinc-350 border font-bold text-xs py-3 px-6 rounded-full flex items-center gap-2 active:translate-y-0.5 transition-transform"
        >
          <RotateCcw className="w-4 h-4" /> Reset / Refresh Missions Board
        </button>
      </div>
    </div>
  );
};
