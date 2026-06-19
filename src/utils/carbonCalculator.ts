import { UserResponses } from '../types';

export const TRANSPORT_POINTS = {
  Walking: 5,
  Bicycle: 10,
  Bus: 20,
  Train: 15,
  Car: 50
};

export const FOOD_POINTS = {
  Vegetarian: 10,
  Mixed: 25,
  MeatHeavy: 40
};

export const ELECTRICITY_POINTS = {
  Low: 10,
  Moderate: 25,
  High: 50
};

export const RECYCLING_POINTS = {
  Always: 0,
  Sometimes: 10,
  Never: 20
};

export function calculateCarbonScore(responses: UserResponses): number {
  const trans = TRANSPORT_POINTS[responses.transport] || 0;
  const food = FOOD_POINTS[responses.food] || 0;
  const elec = ELECTRICITY_POINTS[responses.electricity] || 0;
  const rec = RECYCLING_POINTS[responses.recycling] || 0;
  
  return trans + food + elec + rec;
}
