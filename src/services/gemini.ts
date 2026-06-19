import { UserResponses } from '../types';

export interface GeminiExplanation {
  earthMessage: string;
  funFacts: string[];
  tips: string[];
}

export async function explainCarbonScore(
  profile: UserResponses & { score: number }
): Promise<GeminiExplanation> {
  try {
    const res = await fetch('/api/gemini/explain', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(profile)
    });
    
    if (!res.ok) {
      throw new Error(`Failed to fetch from Gemini server: ${res.statusText}`);
    }
    
    return await res.json() as GeminiExplanation;
  } catch (err) {
    console.error('Error fetching Gemini carbon explanation:', err);
    // Return high-quality offline fallback
    const score = profile.score;
    const isParadise = score <= 40;
    const isNormal = score > 40 && score <= 80;
    
    return {
      earthMessage: isParadise 
        ? `Wow! Your choices make my oceans wave with joy and my trees throw flower-petal parties! Because you pedaled your bicycle and recycled always, my air feels clean and sweet.`
        : isNormal 
        ? `You are doing a neat job! My rivers are humming a happy tune, but we can make my flowers smile even wider if we reduce our red car trips and eat more yummy green vegetables!`
        : `Oh! My skies feel a bit dusty and my oceans are wearing a tiny frown today. But don't worry, my little hero, we can team up! Doing quick showers and turning off unused lamps will make me shine again!`,
      funFacts: [
        "Did you know that trees can share sugars and secret whispers with each other through tiny networks of mushrooms in the soil? It is like their own natural internet!",
        "Walking and bicycling do not have puffing tailpipes, which means my cute butterfly and bumblebee friends can dance in super fresh, clean air!",
        "Paper and plastic can be melted down and re-shaped into cool new toys, boxes, and notebooks when you toss them into the recycle bin!"
      ],
      tips: [
        "Be a Light Knight! Turn off the bedroom lights when you leave, so they do not drain my sleepy energy grids.",
        "Write a cool story or draw a friendly face with chalk on your recycling bin to make dropping soda cans fun!",
        "Play the Water Race! Use a fun sand timer to see if you can wash and rinse during a 4-minute shower song."
      ]
    };
  }
}
