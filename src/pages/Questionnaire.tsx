import React, { useState } from 'react';
import { UserResponses } from '../types';
import { calculateCarbonScore } from '../utils/carbonCalculator';
import { Check, ArrowRight, ArrowLeft, Leaf, ShieldAlert, Sparkles } from 'lucide-react';

interface QuestionnaireProps {
  onSubmit: (responses: UserResponses) => void;
  onClose: () => void;
  onGoToIsland: () => void;
}

export const Questionnaire: React.FC<QuestionnaireProps> = ({ onSubmit, onClose, onGoToIsland }) => {
  const [step, setStep] = useState(1);
  
  // Initialize state with standard baseline responses
  const [transport, setTransport] = useState<'Walking' | 'Bicycle' | 'Bus' | 'Train' | 'Car'>('Bicycle');
  const [food, setFood] = useState<'Vegetarian' | 'Mixed' | 'MeatHeavy'>('Vegetarian');
  const [electricity, setElectricity] = useState<'Low' | 'Moderate' | 'High'>('Moderate');
  const [recycling, setRecycling] = useState<'Always' | 'Sometimes' | 'Never'>('Sometimes');
  
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Completed, invoke state calculation and submit
      const finalResponses: UserResponses = { transport, food, electricity, recycling };
      onSubmit(finalResponses);
      setShowSuccessModal(true);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="w-full max-w-[850px] mx-auto px-4 py-8 animate-fade-in relative">
      
      {/* Progress header progress indicators */}
      <div className="flex justify-between items-center mb-8 relative select-none">
        <div className="flex gap-4 items-center">
          <span className="w-8 h-8 rounded-full bg-[#006d3c] text-white flex items-center justify-center font-bold text-sm">
            {step}
          </span>
          <div>
            <h2 className="font-bold text-sm text-[#006d3c] uppercase tracking-widest">Questionnaire</h2>
            <p className="text-zinc-500 text-xs mt-0.5">Step {step} of 4: {step === 1 ? 'Transport' : step === 2 ? 'Diet Choices' : step === 3 ? 'Electricity Usage' : 'Recycling Habit'}</p>
          </div>
        </div>
        <button 
          onClick={onClose} 
          className="text-xs text-zinc-400 font-bold hover:text-rose-500 underline uppercase tracking-widest cursor-pointer"
        >
          Cancel
        </button>
      </div>

      {/* Main card stage */}
      <div className="bg-white/95 dark:bg-zinc-900/95 border-4 border-b-8 border-[#006d3c]/10 dark:border-zinc-800 rounded-3xl p-6 md:p-8 shadow-xl min-h-[460px] flex flex-col justify-between relative">
        
        {/* Step 1: Transport Bento scene with winding road */}
        {step === 1 && (
          <div className="animate-fade-in">
            <h3 className="font-display-lg text-headline-lg text-[#241a0d] dark:text-zinc-100 mb-2">How did you travel today?</h3>
            <p className="text-sm text-zinc-650 dark:text-zinc-400 max-w-lg mb-8 leading-relaxed">
              Every travel choice changes the fresh air levels on your island. Tap on a choice below to adjust today's path!
            </p>

            {/* Bento Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {[
                {
                  id: 'Bicycle',
                  label: 'Bicycle',
                  pts: '+10 EP',
                  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUexW_eJBAkcNdUcksaPcuQnIiKfXVLYLmG1i_lvoZrXsulP-7RNXgQYsA1JALFiC6JCCU8p55ESGnNQH2-GBjpE2pcNn3km_MjJhCAu1Oz6iRMyxuAXnEyRxmautZdTnV6sPqRu4ns9riTaMnQcnpIrNeP5eBt3sxVHEgmqhEF2iQC-9hvL3DG0Jg6cDp7rZlvRod4PWAO-UCo0IcotHDLEp-z4va3m7rLGP9QcLIK8ZCDymebl7qn9xngs66QHvMRtEH0mS2GzbN'
                },
                {
                  id: 'Walking',
                  label: 'Walking',
                  pts: '+5 EP',
                  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7-nrXUOx_WxGPMk1pR6vJ4bKtXBtroExqxJdMUg_axQv5fwO7j7fY5Kytg_Zu6N3xGSdmtwdUhH24TYQN5M0pBj7lu9V7q-grsyjRxgKR_eJqHzA4ZU0egfJ9ROwUpF0naEDlFUQ20xxjamPNi9vZix_USvNFy8Mh20LrLWqFTguQKj-ym5qqUikbEDItPeS2AstmGZ_9WL7_zN8yIoWN8I5YazH6DeNvNANuMhtz0eMUTJRQoewV0p1B0HI0_em_d4fAYg2HKH5m'
                },
                {
                  id: 'Bus',
                  label: 'Bus',
                  pts: '+20 EP',
                  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKJM65ESk_qYcu8dXxTS6tXCRcCwiD8Kz0Mtxkj9iELdv_wbwqnQWcJn6hYecOb6We1j53oJqu4XM8Cz3SV-xohwDF9jTlLjQEX7jEiwAQZ2FNGguIbDNFhstVIfie-7iFYdd2un8KrhkwzWy5vsNoqz2Nxwiiq_NB631f5dBoIh2alSykGiBHvCKgIXk5zTVS3Y-ZS2ydSWAGRCFaZ2Emcb8JfBcERl1X73jAj_DPpWTjNf8nnrJEjI-1kHa3ije8bMcdfhg40F-i'
                },
                {
                  id: 'Car',
                  label: 'Gas Car',
                  pts: '+50 EP',
                  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6EUrhX_Te-acGqi5RFzBLYWhgZoNpsXdLWeOOnqS3_dBvEsBwfoofYbO5mgwrRMBQbBnZWo4DFHkCveR0yfF368LnuLkFDueCFyPaipNTcZ28G8eTwfmeNT5sVRPsmu0tbaXmxNvPwGSUmT7NVy0UJwreob_tEWBYLp1yEdANDW7X7bv1b7sO5p9KXS4Wm1Yiy_icY1eaqgwq9yaGLH66L4Y16tSj_lu8OoEfhzyj5e-wfm2iU2NZvJXv1Tlcosia6y4jofb7LxZy'
                }
              ].map((item) => (
                <div 
                  key={item.id}
                  onClick={() => setTransport(item.id as any)}
                  className={`cursor-pointer group p-4 rounded-2xl border-4 transition-all flex flex-col items-center ${transport === item.id ? 'border-[#006d3c] bg-[#7cfbab]/10 scale-102 shadow-md' : 'border-zinc-150 dark:border-zinc-800 hover:border-zinc-350 dark:hover:border-zinc-700 bg-zinc-50/50'}`}
                >
                  <div className="w-24 h-24 flex items-center justify-center shrink-0 mb-3 select-none">
                    <img src={item.img} alt={item.label} className="w-full h-full object-contain group-hover:scale-105 transition-transform" />
                  </div>
                  <span className="font-bold text-sm text-zinc-800 dark:text-zinc-200">{item.label}</span>
                  <span className="text-[10px] text-zinc-550 font-bold mt-1 bg-zinc-155 dark:bg-zinc-800 px-2 rounded-full">{item.pts}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Food Diet Options */}
        {step === 2 && (
          <div className="animate-fade-in text-left">
            <h3 className="font-display-lg text-headline-lg text-[#241a0d] dark:text-zinc-100 mb-2">What kind of food did you eat today?</h3>
            <p className="text-sm text-zinc-650 dark:text-zinc-400 max-w-lg mb-8 leading-relaxed">
              Agricultural production needs lots of pure lands. Choose your footprint multiplier!
            </p>

            <div className="flex flex-col gap-4">
              {[
                { id: 'Vegetarian', title: 'Plant-Based Vegetarian', info: 'Yummy fruits, green broccolis, nuts, oats, and dairy! Low environmental strain.', score: '+10 EP', emoji: '🥦' },
                { id: 'Mixed', title: 'Balanced Mixed Diet', info: 'Some meat products, mixed grains and organic apples. Moderate footprint.', score: '+25 EP', emoji: '🥪' },
                { id: 'MeatHeavy', title: 'Meat-Heavy Diet', info: 'Lots of red beef plates and custom steaks. High land requirements.', score: '+40 EP', emoji: '🥩' }
              ].map((opt) => (
                <div 
                  key={opt.id}
                  onClick={() => setFood(opt.id as any)}
                  className={`cursor-pointer p-5 rounded-2xl border-4 transition-all flex items-center gap-4 ${food === opt.id ? 'border-[#006d3c] bg-[#7cfbab]/10' : 'border-zinc-150 dark:border-zinc-800 hover:border-zinc-300'}`}
                >
                  <span className="text-4xl shrink-0 select-none">{opt.emoji}</span>
                  <div className="flex-grow">
                    <h4 className="font-bold text-sm text-zinc-800 dark:text-zinc-200">{opt.title}</h4>
                    <p className="text-xs text-zinc-500 mt-1">{opt.info}</p>
                  </div>
                  <span className="font-bold text-xs bg-[#7cfbab] font-semibold text-emerald-850 px-3.5 py-1.5 rounded-full select-none">{opt.score}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Electricity Usage levels */}
        {step === 3 && (
          <div className="animate-fade-in text-left">
            <h3 className="font-display-lg text-headline-lg text-[#241a0d] dark:text-zinc-100 mb-2">How much electricity did you use today?</h3>
            <p className="text-sm text-zinc-650 dark:text-zinc-400 max-w-lg mb-8 leading-relaxed">
              Power grid plants burn resources to keep computers running. Keep the Light Knights happy!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { id: 'Low', title: 'Low Power', info: 'Lights off during noon, computers idle. Pure energy helper.', pts: '+10 EP', label: '☀️ Eco Savior' },
                { id: 'Moderate', title: 'Moderate Power', info: 'Living room light left on, some TV plays. standard active kid.', pts: '+25 EP', label: '🔌 Baseline' },
                { id: 'High', title: 'High Power', info: 'Consoles on all day, kitchen lamps glowing continuously.', pts: '+50 EP', label: '⚡ Energy heavy' }
              ].map((item) => (
                <div 
                  key={item.id}
                  onClick={() => setElectricity(item.id as any)}
                  className={`cursor-pointer p-6 rounded-2xl border-4 transition-all flex flex-col justify-between ${electricity === item.id ? 'border-[#006d3c] bg-[#7cfbab]/10' : 'border-zinc-150 dark:border-zinc-800 hover:border-zinc-350 bg-zinc-50/50'}`}
                >
                  <div>
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{item.label}</span>
                    <h4 className="font-bold text-md text-zinc-800 dark:text-zinc-200 mt-2">{item.title}</h4>
                    <p className="text-xs text-zinc-500 mt-2 leading-relaxed">{item.info}</p>
                  </div>
                  <div className="border-t pt-4 mt-6 flex justify-between items-center select-none">
                    <span className="text-xs text-zinc-400 font-semibold">Today's EP:</span>
                    <span className="text-xs font-bold text-emerald-800 bg-[#7cfbab] px-2.5 py-1 rounded-full">{item.pts}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Recycling behavior habit */}
        {step === 4 && (
          <div className="animate-fade-in text-left">
            <h3 className="font-display-lg text-headline-lg text-[#241a0d] dark:text-zinc-100 mb-2">Did you recycle your trash today?</h3>
            <p className="text-sm text-zinc-650 dark:text-zinc-400 max-w-lg mb-8 leading-relaxed">
              Melting recycled glass saves precious minerals and keeps shore waves clear!
            </p>

            <div className="flex flex-col gap-4">
              {[
                { id: 'Always', title: 'Always Recycle', info: 'Sorted every single can, box, and soda bottle perfectly!', score: '+0 EP', emoji: '♻️' },
                { id: 'Sometimes', title: 'Sometimes Recycle', info: 'Recycled soda cans, but threw paper boxes into general trash bins.', score: '+10 EP', emoji: '🗑️' },
                { id: 'Never', title: 'Never Recycle', info: 'Threw plastic wrappers, sodas, and cardboard all into one loose pile.', score: '+20 EP', emoji: '❌' }
              ].map((opt) => (
                <div 
                  key={opt.id}
                  onClick={() => setRecycling(opt.id as any)}
                  className={`cursor-pointer p-5 rounded-2xl border-4 transition-all flex items-center gap-4 ${recycling === opt.id ? 'border-[#006d3c] bg-[#7cfbab]/10' : 'border-zinc-150 dark:border-zinc-800 hover:border-zinc-300'}`}
                >
                  <span className="text-4xl shrink-0 select-none">{opt.emoji}</span>
                  <div className="flex-grow">
                    <h4 className="font-bold text-sm text-zinc-800 dark:text-zinc-200">{opt.title}</h4>
                    <p className="text-xs text-zinc-500 mt-1">{opt.info}</p>
                  </div>
                  <span className="font-bold text-xs bg-[#7cfbab] text-emerald-850 px-3.5 py-1.5 rounded-full select-none">{opt.score}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Controller Actions */}
        <div className="mt-8 pt-4 border-t border-zinc-150 dark:border-zinc-800 flex justify-between gap-4">
          <button 
            disabled={step === 1}
            onClick={handlePrev}
            className="px-6 py-3 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 rounded-full font-bold text-xs uppercase hover:bg-zinc-50 disabled:opacity-50 flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          
          <button 
            onClick={handleNext}
            className="px-8 py-3.5 bg-[#006d3c] hover:bg-emerald-700 text-white rounded-full font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-md border-b-4 border-[#00522c] cursor-pointer"
          >
            {step === 4 ? "Sync Answers" : "Next Step"} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-zinc-900 border-4 border-emerald-600 rounded-3xl p-8 max-w-[500px] w-full text-center shadow-2xl relative overflow-hidden animate-bounce-short">
            
            <div className="w-20 h-20 bg-[#7cfbab]/40 text-[#006d3c] rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-12 h-12 stroke-[3]" />
            </div>

            <h3 className="font-headline-lg text-2xl font-black text-[#006d3c] dark:text-emerald-450 mb-2">Footprint Calculated!</h3>
            <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed mb-8">
              Synchronized! Your carbon footprint of <span className="font-bold text-black dark:text-white bg-[#7cfbab]/30 px-2 py-0.5 rounded">{calculateCarbonScore({ transport, food, electricity, recycling })} EP</span> has been mapped to your active companion.
            </p>

            <div className="flex flex-col gap-3">
              <button 
                onClick={() => {
                  setShowSuccessModal(false);
                  onGoToIsland();
                }}
                className="w-full py-4 bg-[#006d3c] hover:bg-emerald-700 text-white font-black text-xs rounded-full shadow-[0_4px_0_0_#00522c] uppercase tracking-wider cursor-pointer"
              >
                View My Island Growth Board
              </button>
              
              <button 
                onClick={() => {
                  setShowSuccessModal(false);
                  onClose();
                }}
                className="w-full py-3 bg-white dark:bg-zinc-950 border text-zinc-500 hover:text-rose-500 font-bold text-xs rounded-full uppercase tracking-wider cursor-pointer"
              >
                Close Window
              </button>
            </div>
            
            <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none select-none">
              <Sparkles className="text-amber-400 w-6 h-6 animate-pulse absolute top-4 right-4" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
