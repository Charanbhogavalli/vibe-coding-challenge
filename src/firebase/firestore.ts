import { 
  doc, 
  collection, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  query, 
  where,
  addDoc,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './firebaseConfig';
import { UserInfo, UserResponses, Mission, UserMissionHistory, Achievement } from '../types';
import { handleFirestoreError, OperationType } from './errorUtils';

// Seeding standard missions if they are missing
const DEFAULT_MISSIONS: Mission[] = [
  {
    id: 'm1',
    title: 'Reusable Hero',
    description: 'Carry and use a reusable water bottle or shopping bag today.',
    points: 50,
    icon: 'shopping_bag',
    category: 'recycling'
  },
  {
    id: 'm2',
    title: 'Nature Stroll',
    description: 'Walk or bicycle to your local park or grocery store instead of driving.',
    points: 50,
    icon: 'directions_walk',
    category: 'transport'
  },
  {
    id: 'm3',
    title: 'Quick Shower',
    description: 'Limit your shower to under 5 minutes to conserve water resources.',
    points: 30,
    icon: 'water_drop',
    category: 'electricity'
  },
  {
    id: 'm4',
    title: 'Veggie Delight',
    description: 'Eat a fully plant-based meal today to reduce agricultural impact.',
    points: 40,
    icon: 'eco',
    category: 'food'
  }
];

export async function seedMissionsIfEmpty(): Promise<Mission[]> {
  const path = 'missions';
  let snap;
  try {
    const missionsCol = collection(db, 'missions');
    snap = await getDocs(missionsCol);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
    return DEFAULT_MISSIONS;
  }

  if (snap.empty) {
    console.log('Seeding missions to Firestore...');
    for (const m of DEFAULT_MISSIONS) {
      try {
        await setDoc(doc(db, 'missions', m.id), m);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `missions/${m.id}`);
      }
    }
    return DEFAULT_MISSIONS;
  } else {
    const list: Mission[] = [];
    snap.forEach(d => {
      list.push(d.data() as Mission);
    });
    return list;
  }
}

// Fetch all available missions along with their completion status for a given user
export async function getUserMissions(uid: string): Promise<Mission[]> {
  const missions = await seedMissionsIfEmpty();
  const historyColPath = `users/${uid}/missionCompletions`;
  try {
    const historyCol = collection(db, 'users', uid, 'missionCompletions');
    const historySnap = await getDocs(historyCol);
    
    const completedIds = new Set<string>();
    historySnap.forEach(d => {
      completedIds.add(d.id);
    });
    
    return missions.map(m => ({
      ...m,
      isCompleted: completedIds.has(m.id)
    }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, historyColPath);
    return missions;
  }
}

// Complete a daily mission
export async function completeUserMission(uid: string, mission: Mission) {
  const userPath = `users/${uid}`;
  const completionPath = `users/${uid}/missionCompletions/${mission.id}`;
  
  const userRef = doc(db, 'users', uid);
  const completionRef = doc(db, 'users', uid, 'missionCompletions', mission.id);
  
  // Save completion history
  try {
    await setDoc(completionRef, {
      missionId: mission.id,
      completedAt: new Date().toISOString(),
      pointsEarned: mission.points
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, completionPath);
  }
  
  // Fetch current user and update score
  let userSnap;
  try {
    userSnap = await getDoc(userRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, userPath);
    return;
  }

  if (userSnap.exists()) {
    const userData = userSnap.data() as UserInfo;
    const currentScore = userData.score || 0;
    const newScore = currentScore + mission.points;
    
    // Recalculate level based on score
    // Seed, Flowers, Trees, Forest, Paradise Island
    let level = 'Seed';
    if (newScore > 200) level = 'Paradise Island';
    else if (newScore > 130) level = 'Forest';
    else if (newScore > 80) level = 'Trees';
    else if (newScore > 40) level = 'Flowers';
    
    try {
      await updateDoc(userRef, {
        score: newScore,
        level: level
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, userPath);
    }
  }
}

// Save Questionnaire Responses
export async function saveUserResponses(uid: string, responses: UserResponses, calculatedScore: number) {
  const responsePath = `users/${uid}/responses/carbon_answers`;
  const userPath = `users/${uid}`;
  
  const responseRef = doc(db, 'users', uid, 'responses', 'carbon_answers');
  try {
    await setDoc(responseRef, {
      ...responses,
      calculatedScore,
      updatedAt: new Date().toISOString()
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, responsePath);
  }

  // Also update user profile with latest score and level
  const userRef = doc(db, 'users', uid);
  
  let level = 'Seed';
  // Let's decide levels: score starts with something or can grow 
  if (calculatedScore < 40) level = 'Paradise Island';
  else if (calculatedScore < 60) level = 'Forest';
  else if (calculatedScore < 80) level = 'Trees';
  else if (calculatedScore < 100) level = 'Flowers';
  else level = 'Seed'; // Sad state is low progression level

  try {
    await updateDoc(userRef, {
      score: calculatedScore,
      level: level
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, userPath);
  }
}

// Get user responses
export async function getUserResponses(uid: string): Promise<UserResponses | null> {
  const responsePath = `users/${uid}/responses/carbon_answers`;
  const responseRef = doc(db, 'users', uid, 'responses', 'carbon_answers');
  try {
    const snap = await getDoc(responseRef);
    if (snap.exists()) {
      return snap.data() as UserResponses;
    }
    return null;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, responsePath);
    return null;
  }
}

// Get standard achievements mapping
export function getAchievementsList(userScore: number = 0): Achievement[] {
  // Let's define achievements
  const rawList = [
    {
      id: 'a1',
      name: 'Happy Turtle',
      description: 'Choose walking or bicycling to clear the local shores.',
      badge: 'Happy Turtle',
      icon: 'turtle',
      threshold: 10
    },
    {
      id: 'a2',
      name: 'Butterfly Friend',
      description: 'Keep water clean and watch custom lavender blooms grow.',
      badge: 'Butterfly Friend',
      icon: 'emoji_nature',
      threshold: 30
    },
    {
      id: 'a3',
      name: 'Tree Guardian',
      description: 'Complete 3 missions and plant native cedar groves.',
      badge: 'Tree Guardian',
      icon: 'potted_plant',
      threshold: 60
    },
    {
      id: 'a4',
      name: 'Ocean Protector',
      description: 'Reduce plastic bag trash to minimum to clear the coral reef.',
      badge: 'Ocean Protector',
      icon: 'water',
      threshold: 100
    },
    {
      id: 'a5',
      name: 'Earth Hero',
      description: 'Reach maximum tier level on your thriving personal island!',
      badge: 'Earth Hero',
      icon: 'public',
      threshold: 150
    }
  ];

  return rawList.map(a => ({
    id: a.id,
    name: a.name,
    description: a.description,
    badge: a.badge,
    icon: a.icon,
    unlocked: userScore >= a.threshold
  }));
}
