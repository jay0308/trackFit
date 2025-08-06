'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function TargetWeightStep() {
  const { userProfile, updateProfile, nextStep, prevStep } = useOnboardingStore();
  const [targetWeightUnit, setTargetWeightUnit] = useState<'kg' | 'lbs'>(
    userProfile.targetWeight?.unit || (userProfile.unitSystem === 'metric' ? 'kg' : 'lbs')
  );
  const [targetWeight, setTargetWeight] = useState(userProfile.targetWeight?.value?.toString() || '');
  const [error, setError] = useState('');

  const handleNext = () => {
    const targetWeightNum = parseFloat(targetWeight);
    if (!targetWeight || targetWeightNum <= 0) {
      setError('Please enter a valid target weight');
      return;
    }
    setError('');
    updateProfile({ targetWeight: { value: targetWeightNum, unit: targetWeightUnit } });
    nextStep();
  };

  return (
    <div className="min-h-screen flex flex-col justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-md w-full mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            What's your target weight?
          </h1>
          <p className="text-gray-700 text-sm sm:text-base">
            This helps us create a realistic weight loss/gain plan
          </p>
        </div>

        {/* Target Weight Unit Selection */}
        <div className="flex space-x-2">
          <button
            onClick={() => setTargetWeightUnit('kg')}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
              targetWeightUnit === 'kg'
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-white text-gray-600'
            }`}
          >
            Kilograms (kg)
          </button>
          <button
            onClick={() => setTargetWeightUnit('lbs')}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
              targetWeightUnit === 'lbs'
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-white text-gray-600'
            }`}
          >
            Pounds (lbs)
          </button>
        </div>

        {/* Target Weight Input */}
        <div className="space-y-4">
          <Input
            type="number"
            placeholder={`Target weight in ${targetWeightUnit}`}
            value={targetWeight}
            onChange={(e) => setTargetWeight(e.target.value)}
            error={error}
            className="text-center text-2xl font-semibold"
            step="0.1"
          />
          <p className="text-xs text-gray-600 text-center">
            {targetWeightUnit === 'kg' ? 'Example: 65.0 kg' : 'Example: 143.3 lbs'}
          </p>
        </div>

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
            disabled={!targetWeight}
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
