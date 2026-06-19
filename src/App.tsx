/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PlanetProvider, usePlanet } from './context/PlanetContext';
import { UserDataProvider } from './context/UserContext';
import { MyCanvasBackground } from './components/MyCanvasBackground';
import { TopNavBar } from './components/TopNavBar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { MyIsland } from './pages/MyIsland';
import { Missions } from './pages/Missions';
import { Collection } from './pages/Collection';
import { AuthPage } from './pages/AuthPage';
import { Questionnaire } from './pages/Questionnaire';
import { SettingsModal } from './components/SettingsModal';
import { Sparkles, HelpCircle } from 'lucide-react';

function AppContent() {
  const { user, userInfo, loading } = useAuth();
  const { submitResponses } = usePlanet();
  const [currentPage, setPage] = useState<string>('home');
  const [showSettings, setShowSettings] = useState<boolean>(false);

  if (loading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#fff8f4] gap-4">
        <MyCanvasBackground opacity="opacity-70" />
        <div className="w-14 h-14 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="font-bold text-[#006d3c] animate-pulse text-sm uppercase tracking-widest">Growing Your Virtual Island...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-zinc-900 frosted-bg dark:bg-sky-950 dark:text-zinc-50 flex flex-col justify-between transition-colors duration-300">
      {/* Sky Canvas Background */}
      <MyCanvasBackground opacity="opacity-35" />

      {/* Header element */}
      <TopNavBar 
        currentPage={currentPage} 
        setPage={setPage} 
        openSettings={() => setShowSettings(true)} 
      />

      {/* Main Container spacing matching Navbar overlay */}
      <main className="w-full pt-28 flex-grow">
        {currentPage === 'home' && (
          <Home 
            onStartJourney={() => setPage('questionnaire')} 
            setPage={setPage} 
          />
        )}
        
        {currentPage === 'island' && (
          <MyIsland setPage={setPage} />
        )}
        
        {currentPage === 'missions' && (
          <Missions />
        )}
        
        {currentPage === 'collection' && (
          <Collection />
        )}
        
        {currentPage === 'auth' && (
          <AuthPage onSuccess={() => setPage('home')} />
        )}
        
        {currentPage === 'questionnaire' && (
          <Questionnaire 
            onSubmit={async (ans) => {
              await submitResponses(ans);
            }} 
            onClose={() => setPage('home')} 
            onGoToIsland={() => setPage('island')} 
          />
        )}
      </main>

      {/* settings panel overlay */}
      {showSettings && (
        <SettingsModal onClose={() => setShowSettings(false)} />
      )}

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <PlanetProvider>
        <UserDataProvider>
          <AppContent />
        </UserDataProvider>
      </PlanetProvider>
    </AuthProvider>
  );
}
