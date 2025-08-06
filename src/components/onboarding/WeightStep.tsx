'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { UnitSystem } from '@/types';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function WeightStep() {
  const { userProfile, updateProfile, nextStep, prevStep } = useOnboardingStore();
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lbs'>(
    userProfile.weight?.unit || (userProfile.unitSystem === 'metric' ? 'kg' : 'lbs')
  );
  const [weight, setWeight] = useState(userProfile.weight?.value?.toString() || '');
  const [error, setError] = useState('');

  const handleNext = () => {
    const weightNum = parseFloat(weight);
    if (!weight || weightNum <= 0) {
      setError('Please enter a valid weight');
      return;
    }
    setError('');
    updateProfile({ 
      weight: { value: weightNum, unit: weightUnit }
    });
    nextStep();
  };

  return (
    <div className="min-h-screen flex flex-col justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-md w-full mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            What's your current weight?
          </h1>
          <p className="text-gray-700 text-sm sm:text-base">
            This helps us calculate your BMI and create your nutrition plan
          </p>
        </div>

        {/* Weight Unit Selection */}
        <div className="flex space-x-2">
          <button
            onClick={() => setWeightUnit('kg')}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
              weightUnit === 'kg'
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-white text-gray-600'
            }`}
          >
            Kilograms (kg)
          </button>
          <button
            onClick={() => setWeightUnit('lbs')}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
              weightUnit === 'lbs'
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-white text-gray-600'
            }`}
          >
            Pounds (lbs)
          </button>
        </div>

        {/* Weight Input */}
        <div className="space-y-4">
          <Input
            type="number"
            placeholder={`Weight in ${weightUnit}`}
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            error={error}
            className="text-center text-2xl font-semibold"
            step="0.1"
          />
          <p className="text-xs text-gray-600 text-center">
            {weightUnit === 'kg' ? 'Example: 70.5 kg' : 'Example: 155.2 lbs'}
          </p>
        </div>

        {/* Navigation */}
        <div className="flex space-x-4 pt-4">
          <Button
            onClick={prevStep}
            variant="outline"
            className="flex-1 flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Button>
          <Button
            onClick={handleNext}
            disabled={!weight}
            className="flex-1 flex items-center justify-center space-x-2"
          >
            <span>Next</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
} 