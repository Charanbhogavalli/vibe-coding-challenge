import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserResponses } from '../types';
import { calculateCarbonScore } from '../utils/carbonCalculator';
import { saveUserResponses, getUserResponses } from '../firebase/firestore';
import { explainCarbonScore, GeminiExplanation } from '../services/gemini';
import { useAuth } from './AuthContext';

interface PlanetContextType {
  responses: UserResponses | null;
  carbonScore: number;
  earthState: 'Paradise' | 'Normal' | 'Sad';
  earthMessage: string;
  funFacts: string[];
  tips: string[];
  loadingGemini: boolean;
  submitResponses: (newResponses: UserResponses) => Promise<void>;
  loadSavedResponses: () => Promise<void>;
}

const PlanetContext = createContext<PlanetContextType>({
  responses: null,
  carbonScore: 45, // starting default normal score
  earthState: 'Normal',
  earthMessage: 'Analyzing your island climate...',
  funFacts: [],
  tips: [],
  loadingGemini: false,
  submitResponses: async () => {},
  loadSavedResponses: async () => {}
});

export const PlanetProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, userInfo } = useAuth();
  const [responses, setResponses] = useState<UserResponses | null>(null);
  const [carbonScore, setCarbonScore] = useState<number>(45);
  const [earthState, setEarthState] = useState<'Paradise' | 'Normal' | 'Sad'>('Normal');
  const [earthMessage, setEarthMessage] = useState<string>('Your green habits are keeping Earth happy. Complete quests to clear up the skies!');
  const [funFacts, setFunFacts] = useState<string[]>([]);
  const [tips, setTips] = useState<string[]>([]);
  const [loadingGemini, setLoadingGemini] = useState<boolean>(false);

  // Update EarthState whenever carbonScore updates
  useEffect(() => {
    if (carbonScore <= 40) {
      setEarthState('Paradise');
    } else if (carbonScore <= 80) {
      setEarthState('Normal');
    } else {
      setEarthState('Sad');
    }
  }, [carbonScore]);

  const loadSavedResponses = async () => {
    if (!user) return;
    try {
      setLoadingGemini(true);
      const saved = await getUserResponses(user.uid);
      if (saved) {
        setResponses(saved);
        const score = calculateCarbonScore(saved);
        setCarbonScore(score);
        
        // Fetch advice from Gemini automatically or use default offline fallback
        const advice = await explainCarbonScore({ ...saved, score });
        setEarthMessage(advice.earthMessage);
        setFunFacts(advice.funFacts);
        setTips(advice.tips);
      } else {
        // First login default responses setting
        const defaultResponses: UserResponses = {
          transport: 'Bicycle',
          food: 'Vegetarian',
          electricity: 'Moderate',
          recycling: 'Sometimes'
        };
        setResponses(defaultResponses);
        const score = calculateCarbonScore(defaultResponses);
        setCarbonScore(score);
        
        const advice = await explainCarbonScore({ ...defaultResponses, score });
        setEarthMessage(advice.earthMessage);
        setFunFacts(advice.funFacts);
        setTips(advice.tips);
      }
    } catch (err) {
      console.error('Error loading responses:', err);
    } finally {
      setLoadingGemini(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadSavedResponses();
    } else {
      // Offline preview mode defaults
      setResponses(null);
      setCarbonScore(45);
      setEarthState('Normal');
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const submitResponses = async (newResponses: UserResponses) => {
    const score = calculateCarbonScore(newResponses);
    setResponses(newResponses);
    setCarbonScore(score);

    if (user) {
      try {
        setLoadingGemini(true);
        // Save to Firestore
        await saveUserResponses(user.uid, newResponses, score);
        
        // Fetch explanation from Gemini
        const advice = await explainCarbonScore({ ...newResponses, score });
        setEarthMessage(advice.earthMessage);
        setFunFacts(advice.funFacts);
        setTips(advice.tips);
      } catch (err) {
        console.error('Error saving answers and invoking Gemini:', err);
      } finally {
        setLoadingGemini(false);
      }
    } else {
      // Just offline preview mode
      setLoadingGemini(true);
      const advice = await explainCarbonScore({ ...newResponses, score });
      setEarthMessage(advice.earthMessage);
      setFunFacts(advice.funFacts);
      setTips(advice.tips);
      setLoadingGemini(false);
    }
  };

  return (
    <PlanetContext.Provider value={{
      responses,
      carbonScore,
      earthState,
      earthMessage,
      funFacts,
      tips,
      loadingGemini,
      submitResponses,
      loadSavedResponses
    }}>
      {children}
    </PlanetContext.Provider>
  );
};

export const usePlanet = () => useContext(PlanetContext);
