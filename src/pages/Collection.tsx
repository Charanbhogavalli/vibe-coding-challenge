import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { usePlanet } from '../context/PlanetContext';
import { useUserData } from '../context/UserContext';
import { Sparkles, Trophy, Lock, HelpCircle, Heart, Star, CloudRain, Shield, Award, Eye } from 'lucide-react';

export const Collection: React.FC = () => {
  const { user, userInfo } = useAuth();
  const { carbonScore, earthState, earthMessage, funFacts, tips, loadingGemini } = usePlanet();
  const { achievements } = useUserData();

  // Floating story bubbles state
  const [hudTitle, setHudTitle] = useState('Earthy is smiling today!');
  const [hudText, setHudText] = useState('Your green habits are keeping me happy and clear! Click on the rabbit, flower, or butterfly above to see how they feel about your actions!');

  const handleStoryTrigger = (type: 'bunny' | 'butterfly' | 'flower') => {
    if (type === 'bunny') {
      setHudTitle('Hop to it!');
      setHudText(`The wild rabbits are jumping for joy! Because your score is ${carbonScore} EP, you choose many short walking paths, leaving the cedar groves quiet and cozy for their floppy ears.`);
    } else if (type === 'butterfly') {
      setHudTitle('Fluttering Joy!');
      setHudText(`Wow! By remembering to turn off extra light bulbs, you saved electricity plants from exhausting my skies, which helped lavender meadows bloom bigger for butterfly nectar!`);
    } else if (type === 'flower') {
      setHudTitle('Blooming success!');
      setHudText(`Tossing juice cans into the recycling bin kept hazardous trash away from stream beds! Now sun-flowers are singing and smiling in clean, pure soil.`);
    }
  };

  const handleResetStory = () => {
    setHudTitle('Earthy is smiling today!');
    setHudText(earthMessage || 'Your green habits are keeping me happy and clear! Click on the rabbit, flower, or butterfly above to see how they feel about your actions!');
  };

  return (
    <div className="w-full max-w-[1100px] mx-auto px-4 md:px-8 pt-6 pb-20 animate-fade-in text-center">
      
      {/* Narrative Interactive Sky Stage (Ecosystem centerpiece) */}
      <section className="relative w-full h-[520px] rounded-3xl overflow-hidden shadow-2xl border border-white/50 dark:border-zinc-800 bg-[#a2c9ff] select-none">
        {/* Sky gradient background overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#53a5ff] to-[#d3e4ff] opacity-80 pointer-events-none"></div>

        {/* Dynamic sun illustration based on EarthState */}
        <div className="absolute top-10 left-12 w-24 h-24 bg-amber-400 dark:bg-amber-600 rounded-full blur-sm animate-pulse"></div>

        {/* Eco landscape layers */}
        {/* Left Evergreen layer */}
        <div 
          className="absolute bottom-0 left-0 w-1/3 h-[320px] bg-no-repeat bg-bottom bg-contain opacity-90 pointer-events-none select-none"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDLDKNkwnDrm6xjlkq-K-A9vKF0AFYWu-6ImWafx2bZiPhguuZhN0yqtDIwLMw5Wtya_0P_7bmPetA98krg745JLGe1w6imS3vIzsudf5KTaO45Me7Yk3Bjs73QV_9tL4eYnYaxP0acrqXfSxTlLTCxTQuGtVOfqp0_sO02_K9FpugLd5R6RNXHETdBhEoo6t85KKNsB8B6zk8_kKJAxZroee62tPVu4_ZIJZxaZcERuWdYnvVKCmHupPWKVGewf5-Zb1m9zj19PeY2')" }}
        ></div>
        
        {/* Right Wildflower Peeking Rabbit layer */}
        <div 
          className="absolute bottom-0 right-0 w-1/3 h-[320px] bg-no-repeat bg-bottom bg-contain opacity-90 scale-x-[-1] pointer-events-none select-none"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDSIfnBxhftuZEedv7KtE30IM_G0FmL4qmdNPOwVh1KvUfdEIejC_yJykwiin3Vzarov3FvElFD4FqGWlB_tRE84rvWM_zpzI4Q6KSRrui0HFwjoTp6kGHwtxpvd3vXVjiJZt6hC-jfUW-xnMxadthWdF_3rG0Sp5gX-iQ7hKUzBPBeE9JCunNSg78edH68whpWkeTeOFE2-Uc8NJe-bbj6r5nXb0fX-92bpQHJXU0t7t6R-x6X7IPvwc6JasOasA33ExbXV9I3arRy')" }}
        ></div>

        {/* Center Cascade waterfall */}
        <div 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-[380px] bg-no-repeat bg-bottom bg-contain animate-[bounce_4s_ease-in-out_infinite] pointer-events-none select-none"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCLBmI0PP4V_2gjWwk8TPfdpPRNOC2daeZoypi75G9UaNtwxtitKtiIopC61NtaFW2eRmRToK06D2h-G0QRouhTeuCGJ-RBFULkjQTkhzNi3dhA27nFfY4nq5blq52NPJZsRerf0K-XIk9MfAhjxVcp67u_VqJLCyjyFUoVDpN1Nu_w2Xui2KBAkWDe8vtIhb-TLZEJvERDUAIRnXQyeXzywqgHXsM9QCpjUGMAaQ23IkZBa3upCJz8kKDUP8mfw65OOtTRjBKeOf_l')" }}
        ></div>

        {/* Playful Floating Interactive Story Bubbles (Clickable elements) */}
        <div className="absolute inset-0 z-20">
          {/* Bunny floating button */}
          <button 
            onClick={() => handleStoryTrigger('bunny')}
            className="absolute bottom-24 left-[18%] w-16 h-16 hover:scale-125 hover:rotate-6 transition-transform cursor-pointer"
            title="Click to hear what Bunny says"
          >
            <img 
              className="w-full h-full object-contain" 
              alt="Story Book white rabbit" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7-nrXUOx_WxGPMk1pR6vJ4bKtXBtroExqxJdMUg_axQv5fwO7j7fY5Kytg_Zu6N3xGSdmtwdUhH24TYQN5M0pBj7lu9V7q-grsyjRxgKR_eJqHzA4ZU0egfJ9ROwUpF0naEDlFUQ20xxjamPNi9vZix_USvNFy8Mh20LrLWqFTguQKj-ym5qqUikbEDItPeS2AstmGZ_9WL7_zN8yIoWN8I5YazH6DeNvNANuMhtz0eMUTJRQoewV0p1B0HI0_em_d4fAYg2HKH5m"
              referrerPolicy="no-referrer"
            />
          </button>

          {/* Butterfly floating button */}
          <button 
            onClick={() => handleStoryTrigger('butterfly')}
            className="absolute top-[28%] right-[15%] w-14 h-14 hover:scale-125 hover:-rotate-12 transition-transform cursor-pointer animate-pulse"
            title="Click to hear what Butterfly says"
          >
            <img 
              className="w-full h-full object-contain" 
              alt="Story Sticker butterfly" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDVzsmWX_-9P0jJ5_tPhyBMVWG8eiqFeLorZtUf0TOrqnX0c4XY0_2UBXgZV-JadMita-r-N29dQJhcGr7RSX6pf8K1sjSFSXVoH0do4De_Ld4GG2M8hSZQlFNmFHPn0bT0kwpSL4__WOlmojBTS472s3zkXPJDrWOC53v3X1acNRH3WNNr8EMJk4-_b1VokcOGaIE5lhFadj4xSt9yZuOMeTF0-FxWSlr42YYFCtHRtUDfq8rtmAex6iTe0hG9x8B45nBjCAfdbVN"
              referrerPolicy="no-referrer"
            />
          </button>

          {/* Golden Flower floating button */}
          <button 
            onClick={() => handleStoryTrigger('flower')}
            className="absolute bottom-16 right-[22%] w-16 h-16 hover:scale-125 hover:rotate-12 transition-transform cursor-pointer"
            title="Click to hear what Sunflower says"
          >
            <img 
              className="w-full h-full object-contain" 
              alt="Story Sunflower blooming" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXMKAOftVxw7ygoiDrY6yOGHOE79OMKdCTM0vKaMirPMUllRvXDAClKGjDOn4EgrTlyIdkJ7lH6fnIhPl8DGA3dYpW3OnxCk6itJPDgNkmHG-o9q6Pg7NRBKtYd2cdeCIazLVWVDEbm0hpJdEvrs4ID9q-D4EniRAhc1c888a5Jmt_fbVh5ibuBJHTHszOi0uzjPrYd8RMZxXiUSbSkBi1ughzTHs5wGiw3mFfvvM4RUD2aWsgGRF4tZUb719shyhIHJPBKQ9djXYU"
              referrerPolicy="no-referrer"
            />
          </button>
        </div>

        {/* Narrative HUD (Bottom panel overlay) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 w-[92%] max-w-2xl glass-panel-heavy p-4 rounded-2xl shadow-lg flex items-center gap-4 text-left border border-white/40">
          <div className="w-14 h-14 bg-[#7cfbab]/40 rounded-full shrink-0 border border-white/40 shadow-sm overflow-hidden pointer-events-none select-none">
            <img 
              className="w-full h-full object-cover" 
              alt="Earthy thumbnail smiling avatar facial expression" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKsvuS2slCkIItrrEQ3BAyyt7Us1Hfcy8Igcxx_berLSpWoQIl2pcGVsOoRzGuHV3BPNdg4_mCcSkmCAL2x7SQC1atEG59ubCPkJARJGNNeVRKm1u5JJyMbgfe-l2DZqatG3t2odepNpFUFze_Aaeox0IIMDzLRLgDF95b_JFh33gCaAzRWrq4qemGf63NGSYIm1c6JB825t7nVuCMUvfDiny8lZzfKqy9mCqo4mqcxdnFqBFRowXujs8eQqsVRUCDNLu1ybu4CSd4"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-grow">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-sm text-[#006d3c] dark:text-emerald-450">{hudTitle}</h2>
              {(hudTitle !== 'Earthy is smiling today!') && (
                <button 
                  onClick={handleResetStory}
                  className="text-[10px] text-zinc-400 font-bold hover:text-emerald-700 underline uppercase tracking-widest cursor-pointer"
                >
                  Clear Info
                </button>
              )}
            </div>
            <p className="text-[11px] text-zinc-650 dark:text-zinc-300 mt-0.5 leading-snug">{hudText}</p>
          </div>
        </div>
      </section>

      {/* Dynamic Ecosystem Stat Cards */}
      <section className="w-full mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        {/* Fresh Air card */}
        <div className="glass-panel-medium p-6 rounded-3xl shadow-sm hover:-translate-y-1 transition-transform group">
          <div className="w-12 h-12 bg-emerald-100/60 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <span className="font-bold text-xs">AIR</span>
          </div>
          <h3 className="text-md font-bold text-zinc-850 dark:text-zinc-100">Fresh Air Whispers</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed">
            Five brave cedar trees are filtering the local atmosphere right now. Take a deep, sweet breath!
          </p>
          <div className="mt-4 w-full h-3 bg-zinc-200/50 dark:bg-zinc-950 rounded-full overflow-hidden">
            <div 
              className="h-full bg-emerald-500 rounded-full"
              style={{ width: `${Math.max(20, 100 - (carbonScore || 45))}%` }}
            ></div>
          </div>
        </div>

        {/* Water quality card */}
        <div className="glass-panel-medium p-6 rounded-3xl shadow-sm hover:-translate-y-1 transition-transform group">
          <div className="w-12 h-12 bg-blue-100/60 dark:bg-blue-950/60 text-blue-800 dark:text-blue-400 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <span className="font-bold text-xs">POND</span>
          </div>
          <h3 className="text-md font-bold text-zinc-850 dark:text-zinc-100">Singing Waterfalls</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed">
            The crystal clear waterfalls are hummimg a happy melody. The coral reefs are sparkling pristine.
          </p>
          <div className="mt-4 w-full h-3 bg-zinc-200/50 dark:bg-zinc-950 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-500 rounded-full"
              style={{ width: `${Math.max(20, 95 - (carbonScore || 45) * 0.8)}%` }}
            ></div>
          </div>
        </div>

        {/* Biodiversity card */}
        <div className="glass-panel-medium p-6 rounded-3xl shadow-sm hover:-translate-y-1 transition-transform group">
          <div className="w-12 h-12 bg-[#ffe089]/60 dark:bg-[#745c00]/60 text-amber-800 dark:text-amber-400 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <span className="font-bold text-xs">LIFE</span>
          </div>
          <h3 className="text-md font-bold text-zinc-850 dark:text-zinc-100">Wild Wonders</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed">
            Wild purple butterflies and peeking rabbits have found native wildflower meadows incredibly safe.
          </p>
          <div className="mt-4 w-full h-3 bg-zinc-200/50 dark:bg-zinc-950 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#d7ae15] rounded-full"
              style={{ width: `${Math.max(20, 90 - (carbonScore || 45) * 0.5)}%` }}
            ></div>
          </div>
        </div>
      </section>

      {/* Gemini Explainer Text Component outputs */}
      <section className="glass-panel-medium p-6 md:p-8 rounded-[32px] shadow-lg text-left mt-10">
        <h3 className="font-headline-md text-emerald-800 dark:text-emerald-400 text-lg font-bold mb-4 flex items-center gap-2 select-none">
          <Sparkles className="w-5 h-5 animate-pulse text-amber-500" />
          Earthy's Daily Carbon Check-in
        </h3>
        
        {loadingGemini ? (
          <div className="flex flex-col items-center justify-center py-6 gap-2">
            <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest animate-pulse">Earthy is thinking...</p>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="glass-panel-light p-4.5 rounded-[20px]">
              <p className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Message from Earthy:</p>
              <p className="text-sm italic text-zinc-650 dark:text-zinc-300 mt-2 font-medium leading-relaxed bg-[#fff8f4]/20 p-2.5 rounded-xl border border-emerald-550/10">
                "{earthMessage || "Your choices make my air clean and sweet! Let's do more daily quests together."}"
              </p>
            </div>

            {funFacts && funFacts.length > 0 && (
              <div>
                <p className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Climate Fun Facts:</p>
                <ul className="list-disc pl-5 mt-2 flex flex-col gap-1.5">
                  {funFacts.map((fact, id) => (
                    <li key={id} className="text-xs text-zinc-600 dark:text-zinc-300">{fact}</li>
                  ))}
                </ul>
              </div>
            )}

            {tips && tips.length > 0 && (
              <div className="border-t dark:border-zinc-800 pt-4">
                <p className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Tips for your Island:</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
                  {tips.map((tip, id) => (
                    <div key={id} className="glass-panel-light p-3.5 rounded-xl">
                      <span className="text-[10px] font-bold text-emerald-800 bg-[#7cfbab] px-2.5 py-0.5 rounded-full select-none">Quest #{id+1}</span>
                      <p className="text-xs text-zinc-650 dark:text-zinc-300 mt-2 leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* STEP 10 Achievements list Badges */}
      <section className="mt-16 text-left">
        <h2 className="font-headline-md text-headline-md text-emerald-800 dark:text-emerald-400 mb-2 select-none flex items-center gap-2">
          <Trophy className="w-6 h-6 text-[#d7ae15] fill-[#d7ae15]" />
          My Achievement Badges
        </h2>
        <p className="text-zinc-500 text-xs mb-6 select-none font-medium">Unlocks automatically as your carbon footprint improves or your daily missions streak climbs.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
          {achievements.map((a) => (
            <div 
              key={a.id}
              className={`glass-panel-medium duration-300 rounded-[24px] p-5 flex flex-col items-center text-center transition-all shadow-sm ${
                a.unlocked 
                  ? 'border border-[#7cfbab] scale-100 hover:scale-105' 
                  : 'opacity-65 filter grayscale border border-dashed border-zinc-300 dark:border-zinc-800'
              }`}
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${a.unlocked ? 'bg-[#7cfbab]/25 text-emerald-800' : 'bg-zinc-100 text-zinc-400'}`}>
                {a.unlocked ? (
                  <Sparkles className="w-8 h-8 text-[#d7ae15]" />
                ) : (
                  <Lock className="w-6 h-6" />
                )}
              </div>
              <h4 className={`text-xs font-bold ${a.unlocked ? 'text-emerald-800 dark:text-emerald-400' : 'text-zinc-400'}`}>{a.badge}</h4>
              <p className="text-[10px] text-zinc-500 mt-2 leading-snug">{a.description}</p>
              
              <div className="mt-4">
                {a.unlocked ? (
                  <span className="text-[9px] font-bold text-emerald-990 bg-[#7cfbab] p-1 px-3 rounded-full uppercase tracking-wider select-none">Unlocked</span>
                ) : (
                  <span className="text-[9px] font-bold text-zinc-400 bg-zinc-100/80 p-1 px-3 rounded-full uppercase tracking-wider select-none">Locked</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
