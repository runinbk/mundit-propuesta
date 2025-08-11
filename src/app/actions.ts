'use server';

import { improveSearchExperience as improveSearchExperienceFlow, type ImproveSearchExperienceInput } from '@/ai/flows/improve-search-experience';

export async function improveSearchExperience(input: ImproveSearchExperienceInput) {
  try {
    const result = await improveSearchExperienceFlow(input);
    return result;
  } catch (error) {
    console.error("Error in improveSearchExperience action:", error);
    // In a real app, you might want to return a more structured error object
    return null;
  }
}
