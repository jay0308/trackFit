'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function AgeStep() {
  const { userProfile, updateProfile, nextStep, prevStep } = useOnboardingStore();
  const [age, setAge] = useState(userProfile.age?.toString() || '');
  const [error, setError] = useState('');

  const handleNext = () => {
    const ageNum = parseInt(age);
    if (!age || ageNum < 13 || ageNum > 70) {
      setError('Please enter a valid age between 13 and 70');
      return;
    }
    setError('');
    updateProfile({ age: ageNum });
    nextStep();
  };

  return (
    <div className="min-h-screen flex flex-col justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-md w-full mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            How old are you?
          </h1>
          <p className="text-gray-700 text-sm sm:text-base">
            This helps us tailor your fitness plan to your age group
          </p>
        </div>

        {/* Age Input */}
        <div className="space-y-4">
          <Input
            type="number"
            placeholder="Enter your age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            error={error}
            className="text-center text-2xl font-semibold"
            min="13"
            max="70"
          />
          <p className="text-xs text-gray-600 text-center">
            Age range: 13 - 70 years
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
            disabled={!age}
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