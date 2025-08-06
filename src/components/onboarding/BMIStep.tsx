'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { calculateBMI, getBMICategory, getBMIDescription, convertWeight, convertHeight } from '@/utils/bmi';
import { calculateBMR, calculateTDEE } from '@/utils/bmr';
import { 
  calculateTargetCalories, 
  calculateTimeline, 
  getIntensityDescription, 
  getRecommendedIntensity,
  formatTimeline 
} from '@/utils/weight-goals';
import { WeightGoalIntensity } from '@/types';
import { CheckCircle, Target, Clock, TrendingUp, Star } from 'lucide-react';

export function BMIStep() {
  const { userProfile, updateProfile, completeOnboarding } = useOnboardingStore();
  const [isCalculating, setIsCalculating] = useState(true);
  const [selectedIntensity, setSelectedIntensity] = useState<WeightGoalIntensity | null>(null);
  const [targetCalories, setTargetCalories] = useState<number>(0);
  const [estimatedTimeline, setEstimatedTimeline] = useState<number>(0);
  const [intensityCalories, setIntensityCalories] = useState<Record<WeightGoalIntensity, number>>({
    mild: 0,
    moderate: 0,
    aggressive: 0
  });
  const [intensityTimelines, setIntensityTimelines] = useState<Record<WeightGoalIntensity, number>>({
    mild: 0,
    moderate: 0,
    aggressive: 0
  });

  useEffect(() => {
    if (userProfile.height && userProfile.weight) {
      // Convert to metric for calculations
      const heightCm = userProfile.height.unit === 'ft' 
        ? convertHeight(userProfile.height.value, 'ft') 
        : userProfile.height.value;
      
      const weightKg = userProfile.weight.unit === 'lbs' 
        ? convertWeight(userProfile.weight.value, 'lbs') 
        : userProfile.weight.value;

      const targetWeightKg = userProfile.targetWeight?.unit === 'lbs' 
        ? convertWeight(userProfile.targetWeight.value, 'lbs') 
        : userProfile.targetWeight?.value || weightKg;

      const bmi = calculateBMI(weightKg, heightCm);
      const bmiCategory = getBMICategory(bmi);
      const bmr = calculateBMR(weightKg, heightCm, userProfile.age!, userProfile.gender!);
      const tdee = calculateTDEE(bmr);

      // Don't pre-select intensity - let user choose

      // Calculate calories and timelines for all intensities
      if (userProfile.fitnessProgram) {
        const calories: Record<WeightGoalIntensity, number> = {
          mild: calculateTargetCalories(tdee, weightKg, targetWeightKg, 'mild', userProfile.fitnessProgram),
          moderate: calculateTargetCalories(tdee, weightKg, targetWeightKg, 'moderate', userProfile.fitnessProgram),
          aggressive: calculateTargetCalories(tdee, weightKg, targetWeightKg, 'aggressive', userProfile.fitnessProgram)
        };
        
        const timelines: Record<WeightGoalIntensity, number> = {
          mild: calculateTimeline(weightKg, targetWeightKg, 'mild'),
          moderate: calculateTimeline(weightKg, targetWeightKg, 'moderate'),
          aggressive: calculateTimeline(weightKg, targetWeightKg, 'aggressive')
        };

        setIntensityCalories(calories);
        setIntensityTimelines(timelines);
      }

      updateProfile({ bmi, bmiCategory, bmr, tdee });
      setIsCalculating(false);
    }
  }, [userProfile.height, userProfile.weight, userProfile.age, userProfile.gender, updateProfile, selectedIntensity]);

  const handleIntensitySelect = (intensity: WeightGoalIntensity) => {
    setSelectedIntensity(intensity);
    setTargetCalories(intensityCalories[intensity]);
    setEstimatedTimeline(intensityTimelines[intensity]);
  };

  const handleComplete = () => {
    if (selectedIntensity && targetCalories && estimatedTimeline) {
      updateProfile({ 
        weightGoalIntensity: selectedIntensity,
        targetCalories,
        estimatedTimeline
      });
    }
    completeOnboarding();
  };

  if (isCalculating) {
    return (
      <div className="min-h-screen flex flex-col justify-center p-4 sm:p-6 lg:p-8">
        <div className="max-w-md w-full mx-auto text-center space-y-6">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <h2 className="text-xl font-semibold text-gray-900">Calculating your profile...</h2>
          <p className="text-gray-600">Please wait while we process your information</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-md w-full mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Your Profile is Ready!
          </h1>
          <p className="text-gray-700 text-sm sm:text-base">
            Here's what we calculated for you
          </p>
        </div>

        {/* BMI Results */}
        <div className="bg-white rounded-xl p-6 shadow-lg space-y-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Your BMI</h3>
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {userProfile.bmi?.toFixed(1)}
            </div>
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
              userProfile.bmiCategory === 'normal' ? 'bg-green-100 text-green-800' :
              userProfile.bmiCategory === 'overweight' ? 'bg-yellow-100 text-yellow-800' :
              userProfile.bmiCategory === 'obese' ? 'bg-red-100 text-red-800' :
              'bg-blue-100 text-blue-800'
            }`}>
              {userProfile.bmiCategory ? userProfile.bmiCategory.charAt(0).toUpperCase() + userProfile.bmiCategory.slice(1) : 'Calculating...'}
            </div>
          </div>

          <p className="text-sm text-gray-700 text-center">
            {userProfile.bmiCategory ? getBMIDescription(userProfile.bmiCategory) : 'Calculating...'}
          </p>
        </div>

        {/* Daily Calorie Needs - To Maintain Current Weight */}
        <div className="bg-white rounded-xl p-6 shadow-lg space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 text-center">Daily Calorie Needs</h3>
          <p className="text-sm text-gray-700 text-center mb-4">
            Calories needed to maintain your current weight
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{Math.round(userProfile.bmr!)}</div>
              <div className="text-xs text-gray-500">BMR (calories)</div>
              <div className="text-xs text-gray-400">Basal Metabolic Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{Math.round(userProfile.tdee!)}</div>
              <div className="text-xs text-gray-500">TDEE (calories)</div>
              <div className="text-xs text-gray-400">Total Daily Energy Expenditure</div>
            </div>
          </div>
          <div className="bg-blue-50 rounded-lg p-3 text-center">
            <p className="text-sm font-medium text-blue-800">
              To maintain your current weight, consume <span className="font-bold">{Math.round(userProfile.tdee!)} calories</span> per day
            </p>
          </div>
        </div>

        {/* Fitness Program Info */}
        <div className="bg-white rounded-xl p-6 shadow-lg space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 text-center">Your Fitness Program</h3>
          <div className="text-center">
            <div className="text-xl font-bold text-blue-600 mb-2">
              {userProfile.fitnessProgram === 'weight_loss' && 'Weight Loss'}
              {userProfile.fitnessProgram === 'muscle_gain' && 'Muscle Gain'}
              {userProfile.fitnessProgram === 'sports_strength' && 'Sports Strength'}
              {userProfile.fitnessProgram === 'conditioning' && 'Conditioning'}
              {userProfile.fitnessProgram === 'general_fitness' && 'General Fitness'}
            </div>
            <p className="text-sm text-gray-600">
              {userProfile.fitnessProgram === 'weight_loss' && 'Focus on fat burning and calorie deficit'}
              {userProfile.fitnessProgram === 'muscle_gain' && 'Build strength and muscle mass'}
              {userProfile.fitnessProgram === 'sports_strength' && 'Enhance athletic performance'}
              {userProfile.fitnessProgram === 'conditioning' && 'Improve endurance and stamina'}
              {userProfile.fitnessProgram === 'general_fitness' && 'Overall health and wellness'}
            </p>
          </div>
        </div>

        {/* Weight Goal Intensity Selection */}
        <div className="bg-white rounded-xl p-6 shadow-lg space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 text-center">Choose Your Goal Approach</h3>
          <p className="text-sm text-gray-700 text-center">
            Select how quickly you want to achieve your target weight
          </p>
          
          <div className="space-y-3">
            {(['mild', 'moderate', 'aggressive'] as WeightGoalIntensity[]).map((intensity) => {
              const isSelected = selectedIntensity === intensity;
              const isRecommended = intensity === 'moderate';
              const calories = intensityCalories[intensity];
              const timeline = intensityTimelines[intensity];
              
              return (
                <button
                  key={intensity}
                  onClick={() => handleIntensitySelect(intensity)}
                  className={`w-full p-4 rounded-xl border-2 transition-all duration-200 ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50 shadow-lg'
                      : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 flex-1">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        intensity === 'mild' ? 'bg-green-100' :
                        intensity === 'moderate' ? 'bg-blue-100' :
                        'bg-orange-100'
                      }`}>
                        {intensity === 'mild' && <TrendingUp className="w-5 h-5 text-green-600" />}
                        {intensity === 'moderate' && <Target className="w-5 h-5 text-blue-600" />}
                        {intensity === 'aggressive' && <Clock className="w-5 h-5 text-orange-600" />}
                      </div>
                      <div className="text-left flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-semibold text-gray-900 capitalize">{intensity}</h4>
                          {isRecommended && (
                            <div className="flex items-center space-x-1 bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                              <Star className="w-3 h-3" />
                              <span>Recommended</span>
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-gray-700 mb-2">{getIntensityDescription(intensity)}</p>
                        
                        {/* Calorie and Timeline Info */}
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div className="bg-gray-50 rounded-lg p-2">
                            <div className="font-semibold text-green-600">{Math.round(calories)}</div>
                            <div className="text-gray-500">target calories</div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-2">
                            <div className="font-semibold text-purple-600">{formatTimeline(timeline)}</div>
                            <div className="text-gray-500">timeline</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ml-3 ${
                      isSelected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                    }`}>
                      {isSelected && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Target Calories and Timeline */}
        {selectedIntensity && targetCalories > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-lg space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 text-center">Your Personalized Plan</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-lg font-bold text-orange-600">{Math.round(userProfile.tdee!)}</div>
                <div className="text-xs text-gray-500">Current TDEE</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-green-600">{targetCalories}</div>
                <div className="text-xs text-gray-500">Target Calories</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-purple-600">{formatTimeline(estimatedTimeline)}</div>
                <div className="text-xs text-gray-500">Timeline</div>
              </div>
            </div>
            <div className="text-center">
              <div className={`text-sm font-medium ${
                targetCalories < userProfile.tdee! ? 'text-green-600' : 'text-blue-600'
              }`}>
                {targetCalories < userProfile.tdee! 
                  ? `Calorie deficit: ${Math.round(userProfile.tdee! - targetCalories)} calories/day`
                  : `Calorie surplus: ${Math.round(targetCalories - userProfile.tdee!)} calories/day`
                }
              </div>
            </div>
            <p className="text-xs text-gray-600 text-center">
              Based on your {selectedIntensity} approach and {userProfile.fitnessProgram?.replace('_', ' ') || 'fitness'} goals
            </p>
          </div>
        )}



        {/* Complete Button */}
        <Button
          onClick={handleComplete}
          disabled={!selectedIntensity}
          size="lg"
          className="w-full"
        >
          Start My Fitness Journey
        </Button>
      </div>
    </div>
  );
}
