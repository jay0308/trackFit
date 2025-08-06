'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { UnitSystem } from '@/types';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function HeightStep() {
  const { userProfile, updateProfile, nextStep, prevStep } = useOnboardingStore();
  const [unitSystem, setUnitSystem] = useState<UnitSystem>(
    userProfile.unitSystem || 'metric'
  );
  const [height, setHeight] = useState(userProfile.height?.value?.toString() || '');
  const [error, setError] = useState('');

  const handleNext = () => {
    const heightNum = parseFloat(height);
    if (!height || heightNum <= 0) {
      setError('Please enter a valid height');
      return;
    }
    setError('');
    updateProfile({ 
      height: { value: heightNum, unit: unitSystem === 'metric' ? 'cm' : 'ft' },
      unitSystem 
    });
    nextStep();
  };

  return (
    <div className="min-h-screen flex flex-col justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-md w-full mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            What's your height?
          </h1>
          <p className="text-gray-700 text-sm sm:text-base">
            This helps us calculate your BMI and calorie needs
          </p>
        </div>

        {/* Unit Selection */}
        <div className="flex space-x-2">
          <button
            onClick={() => setUnitSystem('metric')}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
              unitSystem === 'metric'
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-white text-gray-600'
            }`}
          >
            Metric (cm)
          </button>
          <button
            onClick={() => setUnitSystem('imperial')}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
              unitSystem === 'imperial'
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-white text-gray-600'
            }`}
          >
            Imperial (ft)
          </button>
        </div>

        {/* Height Input */}
        <div className="space-y-4">
          <Input
            type="number"
            placeholder={unitSystem === 'metric' ? 'Height in cm' : 'Height in feet'}
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            error={error}
            className="text-center text-2xl font-semibold"
            step={unitSystem === 'metric' ? '1' : '0.1'}
          />
          <p className="text-xs text-gray-600 text-center">
            {unitSystem === 'metric' ? 'Example: 175 cm' : 'Example: 5.8 ft'}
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
            disabled={!height}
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