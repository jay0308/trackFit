'use client';

import { useOnboardingStore } from '@/stores/onboardingStore';

export function HomeScreen() {
  const { userProfile } = useOnboardingStore();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto p-4">
        <div className="bg-white rounded-xl p-6 shadow-lg space-y-4">
          <h1 className="text-2xl font-bold text-gray-900 text-center">
            Welcome back!
          </h1>
          <p className="text-gray-700 text-center">
            Your fitness journey continues here
          </p>
          <div className="text-center">
            <p className="text-sm text-gray-600">
              BMI: {userProfile.bmi?.toFixed(1) || '22.5'} ({userProfile.bmiCategory || 'Normal'})
            </p>
            <p className="text-sm text-gray-600">
              Daily calories: {Math.round(userProfile.tdee || 2000)} kcal
            </p>
            <p className="text-sm text-gray-600">
              Program: {
                userProfile.fitnessProgram === 'weight_loss' ? 'Weight Loss' :
                userProfile.fitnessProgram === 'muscle_gain' ? 'Muscle Gain' :
                userProfile.fitnessProgram === 'sports_strength' ? 'Sports Strength' :
                userProfile.fitnessProgram === 'conditioning' ? 'Conditioning' :
                userProfile.fitnessProgram === 'general_fitness' ? 'General Fitness' :
                'Not selected'
              }
            </p>
            <p className="text-sm text-gray-600">
              Target Calories: {userProfile.targetCalories || 'Not set'} kcal
            </p>
            <p className="text-sm text-gray-600">
              Timeline: {userProfile.estimatedTimeline ? `${userProfile.estimatedTimeline} weeks` : 'Not set'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
