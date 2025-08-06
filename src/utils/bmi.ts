import { BMICategory } from '@/types';

export function calculateBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

export function getBMICategory(bmi: number): BMICategory {
  if (bmi < 18.5) return 'underweight';
  if (bmi < 25) return 'normal';
  if (bmi < 30) return 'overweight';
  return 'obese';
}

export function getBMIDescription(category: BMICategory): string {
  switch (category) {
    case 'underweight':
      return 'Your BMI indicates you are underweight. Focus on building healthy weight through proper nutrition and strength training.';
    case 'normal':
      return 'Great! Your BMI is in the healthy range. Maintain this with regular exercise and balanced nutrition.';
    case 'overweight':
      return 'Your BMI suggests you are overweight. Focus on creating a calorie deficit through diet and exercise.';
    case 'obese':
      return 'Your BMI indicates obesity. Consider consulting a healthcare professional for a personalized plan.';
  }
}

export function convertWeight(weight: number, fromUnit: 'kg' | 'lbs'): number {
  if (fromUnit === 'lbs') {
    return weight * 0.453592; // lbs to kg
  }
  return weight; // already in kg
}

export function convertHeight(height: number, fromUnit: 'cm' | 'ft'): number {
  if (fromUnit === 'ft') {
    return height * 30.48; // ft to cm
  }
  return height; // already in cm
} 