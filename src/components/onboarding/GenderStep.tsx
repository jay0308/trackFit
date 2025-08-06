'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { Gender } from '@/types';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function GenderStep() {
  const { userProfile, updateProfile, nextStep, prevStep } = useOnboardingStore();
  const [selectedGender, setSelectedGender] = useState<Gender | null>(
    userProfile.gender || null
  );

  const handleNext = () => {
    if (selectedGender) {
      updateProfile({ gender: selectedGender });
      nextStep();
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-md w-full mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            What's your gender?
          </h1>
          <p className="text-gray-700 text-sm sm:text-base">
            This helps us calculate your personalized nutrition and fitness plan
          </p>
        </div>

        {/* Gender Options */}
        <div className="space-y-4">
          <button
            onClick={() => setSelectedGender('male')}
            className={`w-full p-6 rounded-xl border-2 transition-all duration-200 ${
              selectedGender === 'male'
                ? 'border-blue-500 bg-blue-50 shadow-lg'
                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
            }`}
          >
            <div className="flex items-center justify-center space-x-3">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                selectedGender === 'male' ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
              }`}>
                {selectedGender === 'male' && (
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                )}
              </div>
              <span className="text-lg font-medium text-gray-800">Male</span>
            </div>
          </button>

          <button
            onClick={() => setSelectedGender('female')}
            className={`w-full p-6 rounded-xl border-2 transition-all duration-200 ${
              selectedGender === 'female'
                ? 'border-blue-500 bg-blue-50 shadow-lg'
                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
            }`}
          >
            <div className="flex items-center justify-center space-x-3">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                selectedGender === 'female' ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
              }`}>
                {selectedGender === 'female' && (
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                )}
              </div>
              <span className="text-lg font-medium text-gray-800">Female</span>
            </div>
          </button>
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
            disabled={!selectedGender}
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