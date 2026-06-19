export interface UserInfo {
  uid: string;
  name: string;
  email: string;
  photoURL: string;
  createdAt: string;
  score: number;
  level: string; // Seed, Flowers, Trees, Forest, Paradise Island
  streak: number;
  rank: number;
}

export interface UserResponses {
  transport: 'Walking' | 'Bicycle' | 'Bus' | 'Train' | 'Car';
  food: 'Vegetarian' | 'Mixed' | 'MeatHeavy';
  electricity: 'Low' | 'Moderate' | 'High';
  recycling: 'Always' | 'Sometimes' | 'Never';
  calculatedScore?: number;
  updatedAt?: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  points: number;
  icon: string;
  category: 'transport' | 'food' | 'electricity' | 'recycling' | 'general';
  isCompleted?: boolean;
}

export interface UserMissionHistory {
  missionId: string;
  completedAt: string;
  pointsEarned: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  badge: string; // Happy Turtle, Butterfly Friend, Tree Guardian, Ocean Protector, Earth Hero
  icon: string;
  unlocked: boolean;
}
