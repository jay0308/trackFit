export type Gender = 'male' | 'female';

export type UnitSystem = 'metric' | 'imperial';

export type BMICategory = 'underweight' | 'normal' | 'overweight' | 'obese';

export type FitnessProgram = 'weight_loss' | 'muscle_gain' | 'sports_strength' | 'conditioning' | 'general_fitness';

export type WeightGoalIntensity = 'mild' | 'moderate' | 'aggressive';

export interface UserProfile {
  gender: Gender;
  age: number;
  height: {
    value: number;
    unit: 'cm' | 'ft';
  };
  weight: {
    value: number;
    unit: 'kg' | 'lbs';
  };
  targetWeight: {
    value: number;
    unit: 'kg' | 'lbs';
  };
  unitSystem: UnitSystem;
  fitnessProgram?: FitnessProgram;
  weightGoalIntensity?: WeightGoalIntensity;
  targetCalories?: number;
  estimatedTimeline?: number; // in weeks
  bmi?: number;
  bmiCategory?: BMICategory;
  bmr?: number;
  tdee?: number;
}

export interface OnboardingState {
  currentStep: number;
  totalSteps: number;
  userProfile: Partial<UserProfile>;
  isCompleted: boolean;
}

export interface OnboardingActions {
  nextStep: () => void;
  prevStep: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
} 