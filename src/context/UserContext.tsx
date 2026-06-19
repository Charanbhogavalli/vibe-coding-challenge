import React, { createContext, useContext, useState, useEffect } from 'react';
import { Mission, Achievement } from '../types';
import { getUserMissions, completeUserMission, getAchievementsList } from '../firebase/firestore';
import { useAuth } from './AuthContext';

interface UserContextType {
  missions: Mission[];
  achievements: Achievement[];
  loadingData: boolean;
  completeMission: (mission: Mission) => Promise<void>;
  fetchMissions: () => Promise<void>;
}

const UserContext = createContext<UserContextType>({
  missions: [],
  achievements: [],
  loadingData: false,
  completeMission: async () => {},
  fetchMissions: async () => {}
});

export const UserDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, userInfo } = useAuth();
  const [missions, setMissions] = useState<Mission[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loadingData, setLoadingData] = useState<boolean>(false);

  const fetchMissions = async () => {
    if (!user) return;
    try {
      setLoadingData(true);
      const list = await getUserMissions(user.uid);
      setMissions(list);
    } catch (err) {
      console.error('Error fetching missions list:', err);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchMissions();
    } else {
      setMissions([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // Sync Achievements dynamically based on the user's score
  useEffect(() => {
    const currentScore = userInfo?.score || 45;
    setAchievements(getAchievementsList(currentScore));
  }, [userInfo]);

  const finishMission = async (mission: Mission) => {
    if (!user) return;
    try {
      await completeUserMission(user.uid, mission);
      // Refresh local state list
      await fetchMissions();
    } catch (err) {
      console.error('Error completing mission:', err);
    }
  };

  return (
    <UserContext.Provider value={{
      missions,
      achievements,
      loadingData,
      completeMission: finishMission,
      fetchMissions
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUserData = () => useContext(UserContext);
