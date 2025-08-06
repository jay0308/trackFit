import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { OnboardingState, OnboardingActions, UserProfile } from '@/types';

interface OnboardingStore extends OnboardingState, OnboardingActions {}

export const useOnboardingStore = create<OnboardingStore>()(
  persist(
    (set, get) => ({
      currentStep: 0,
      totalSteps: 8, // Welcome, Gender, Age, Height, Weight, Target Weight, Fitness Program, BMI
      userProfile: {},
      isCompleted: false,

      nextStep: () => {
        const { currentStep, totalSteps } = get();
        if (currentStep < totalSteps - 1) {
          set({ currentStep: currentStep + 1 });
        }
      },

      prevStep: () => {
        const { currentStep } = get();
        if (currentStep > 0) {
          set({ currentStep: currentStep - 1 });
        }
      },

      updateProfile: (data: Partial<UserProfile>) => {
        set((state) => ({
          userProfile: { ...state.userProfile, ...data }
        }));
      },

      completeOnboarding: () => {
        set({ isCompleted: true });
      },

      resetOnboarding: () => {
        set({ currentStep: 0, userProfile: {}, isCompleted: false });
      },
    }),
    {
      name: 'trackfit-onboarding',
    }
  )
); 