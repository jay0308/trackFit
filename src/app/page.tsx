'use client';

import { useOnboardingStore } from '@/stores/onboardingStore';
import { OnboardingWizard } from '@/components/onboarding/OnboardingWizard';
import { HomeScreen } from '@/components/HomeScreen';

export default function Home() {
  const { isCompleted } = useOnboardingStore();

  return (
    <div className="min-h-screen bg-gray-50">
      {!isCompleted ? (
        <OnboardingWizard />
      ) : (
        <HomeScreen />
      )}
    </div>
  );
}
