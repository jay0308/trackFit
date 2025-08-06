'use client';

import { Button } from '@/components/ui/Button';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { colors } from '@/utils/colors';

export function WelcomeStep() {
  const { nextStep } = useOnboardingStore();

  return (
    <div className="min-h-screen flex flex-col justify-center p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-blue-50 to-orange-50">
      <div className="max-w-md w-full mx-auto space-y-8">
        {/* Logo/Icon */}
        <div className="mx-auto h-16 w-16 sm:h-20 sm:w-20 bg-gradient-to-r from-blue-500 to-orange-500 rounded-full flex items-center justify-center">
          <span className="text-xl sm:text-2xl font-bold text-white">TF</span>
        </div>

        {/* Welcome Text */}
        <div className="space-y-4 text-center">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Welcome to TrackFit
          </h1>
          <p className={`text-base sm:text-lg ${colors.text.secondary} leading-relaxed`}>
            Where Every Step Counts Towards Your Fitness Goals
          </p>
          <p className={`text-sm ${colors.text.tertiary}`}>
            Let's create your personalized fitness journey in just a few steps
          </p>
        </div>

        {/* Features */}
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="h-2 w-2 bg-green-500 rounded-full flex-shrink-0"></div>
            <span className={`text-sm ${colors.text.secondary}`}>Personalized workout plans</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="h-2 w-2 bg-green-500 rounded-full flex-shrink-0"></div>
            <span className={`text-sm ${colors.text.secondary}`}>Smart nutrition guidance</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="h-2 w-2 bg-green-500 rounded-full flex-shrink-0"></div>
            <span className={`text-sm ${colors.text.secondary}`}>Progress tracking & analytics</span>
          </div>
        </div>

        {/* Start Button */}
        <Button
          onClick={nextStep}
          size="lg"
          className="w-full mt-8"
        >
          Get Started
        </Button>
      </div>
    </div>
  );
} 