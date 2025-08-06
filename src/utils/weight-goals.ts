import { WeightGoalIntensity, FitnessProgram } from '@/types';

export function calculateTargetCalories(
  tdee: number,
  currentWeight: number,
  targetWeight: number,
  intensity: WeightGoalIntensity,
  fitnessProgram: FitnessProgram
): number {
  const weightDifference = Math.abs(targetWeight - currentWeight);
  const isWeightLoss = targetWeight < currentWeight;
  
  // Base calorie deficit/surplus based on intensity
  let calorieAdjustment = 0;
  switch (intensity) {
    case 'mild':
      calorieAdjustment = isWeightLoss ? -300 : 200;
      break;
    case 'moderate':
      calorieAdjustment = isWeightLoss ? -500 : 300;
      break;
    case 'aggressive':
      calorieAdjustment = isWeightLoss ? -750 : 500;
      break;
  }

  // Adjust based on fitness program
  let programMultiplier = 1;
  switch (fitnessProgram) {
    case 'weight_loss':
      programMultiplier = isWeightLoss ? 0.95 : 1.05; // Slightly more aggressive for weight loss
      break;
    case 'muscle_gain':
      programMultiplier = isWeightLoss ? 0.98 : 1.1; // Higher surplus for muscle gain
      break;
    case 'sports_strength':
      programMultiplier = 1.02; // Slight increase for performance
      break;
    case 'conditioning':
      programMultiplier = 0.98; // Slight decrease for endurance
      break;
    case 'general_fitness':
      programMultiplier = 1; // No adjustment
      break;
  }

  return Math.round((tdee + calorieAdjustment) * programMultiplier);
}

export function calculateTimeline(
  currentWeight: number,
  targetWeight: number,
  intensity: WeightGoalIntensity
): number {
  const weightDifference = Math.abs(targetWeight - currentWeight);
  
  // Weekly weight change based on intensity
  let weeklyChange = 0;
  switch (intensity) {
    case 'mild':
      weeklyChange = 0.25; // 0.25 kg/lbs per week
      break;
    case 'moderate':
      weeklyChange = 0.5; // 0.5 kg/lbs per week
      break;
    case 'aggressive':
      weeklyChange = 0.75; // 0.75 kg/lbs per week
      break;
  }

  const weeks = Math.ceil(weightDifference / weeklyChange);
  return Math.max(4, Math.min(52, weeks)); // Between 4 weeks and 1 year
}

export function getIntensityDescription(intensity: WeightGoalIntensity): string {
  switch (intensity) {
    case 'mild':
      return 'Slow and steady approach, easier to maintain';
    case 'moderate':
      return 'Balanced approach, recommended for most people';
    case 'aggressive':
      return 'Fast results, requires strict adherence';
  }
}

export function getRecommendedIntensity(
  currentWeight: number,
  targetWeight: number,
  fitnessProgram: FitnessProgram
): WeightGoalIntensity {
  const weightDifference = Math.abs(targetWeight - currentWeight);
  
  // For small weight changes, recommend mild
  if (weightDifference <= 5) {
    return 'mild';
  }
  
  // For large weight changes, recommend moderate
  if (weightDifference > 15) {
    return 'moderate';
  }
  
  // For muscle gain, prefer moderate
  if (fitnessProgram === 'muscle_gain') {
    return 'moderate';
  }
  
  // For weight loss, prefer moderate
  if (fitnessProgram === 'weight_loss') {
    return 'moderate';
  }
  
  // Default to moderate
  return 'moderate';
}

export function formatTimeline(weeks: number): string {
  if (weeks < 8) {
    return `${weeks} weeks`;
  } else if (weeks < 52) {
    const months = Math.ceil(weeks / 4);
    return `${months} months`;
  } else {
    const years = Math.ceil(weeks / 52);
    return `${years} year${years > 1 ? 's' : ''}`;
  }
}
