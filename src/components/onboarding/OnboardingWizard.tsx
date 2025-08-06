'use client';

import { useOnboardingStore } from '@/stores/onboardingStore';
import { WelcomeStep } from './WelcomeStep';
import { GenderStep } from './GenderStep';
import { AgeStep } from './AgeStep';
import { HeightStep } from './HeightStep';
import { WeightStep } from './WeightStep';
import { TargetWeightStep } from './TargetWeightStep';
import { FitnessProgramStep } from './FitnessProgramStep';
import { BMIStep } from './BMIStep';
import { ProgressBar } from '@/components/ui/ProgressBar';

export function OnboardingWizard() {
  const { currentStep, totalSteps } = useOnboardingStore();

  const steps = [
    <WelcomeStep key="welcome" />,
    <GenderStep key="gender" />,
    <AgeStep key="age" />,
    <HeightStep key="height" />,
    <WeightStep key="weight" />,
    <TargetWeightStep key="target-weight" />,
    <FitnessProgramStep key="fitness-program" />,
    <BMIStep key="bmi" />,
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Progress Bar - Only show after welcome step */}
      {currentStep > 0 && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-200">
          <div className="max-w-md mx-auto px-4 py-3">
            <ProgressBar current={currentStep} total={totalSteps} />
            <p className="text-xs text-gray-600 mt-1 text-center">
              Step {currentStep} of {totalSteps}
            </p>
          </div>
        </div>
      )}

      {/* Step Content */}
      <div className={currentStep > 0 ? 'pt-16' : ''}>
        {steps[currentStep]}
      </div>
    </div>
  );
} 