'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { FitnessProgram } from '@/types';
import { ArrowLeft, ArrowRight, Target, Dumbbell, Zap, Heart, TrendingUp } from 'lucide-react';

export function FitnessProgramStep() {
  const { userProfile, updateProfile, nextStep, prevStep } = useOnboardingStore();
  const [selectedProgram, setSelectedProgram] = useState<FitnessProgram | null>(
    userProfile.fitnessProgram || null
  );

  const fitnessPrograms = [
    {
      id: 'weight_loss' as FitnessProgram,
      title: 'Weight Loss',
      description: 'Focus on fat burning and calorie deficit',
      icon: TrendingUp,
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200'
    },
    {
      id: 'muscle_gain' as FitnessProgram,
      title: 'Muscle Gain',
      description: 'Build strength and muscle mass',
      icon: Dumbbell,
      color: 'from-blue-500 to-purple-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      id: 'sports_strength' as FitnessProgram,
      title: 'Sports Strength',
      description: 'Enhance athletic performance',
      icon: Target,
      color: 'from-green-500 to-teal-500',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      id: 'conditioning' as FitnessProgram,
      title: 'Conditioning',
      description: 'Improve endurance and stamina',
      icon: Zap,
      color: 'from-orange-500 to-yellow-500',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    },
    {
      id: 'general_fitness' as FitnessProgram,
      title: 'General Fitness',
      description: 'Overall health and wellness',
      icon: Heart,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    }
  ];

  const handleNext = () => {
    if (selectedProgram) {
      updateProfile({ fitnessProgram: selectedProgram });
      nextStep();
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-md w-full mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            What's your fitness goal?
          </h1>
          <p className="text-gray-700 text-sm sm:text-base">
            Choose the program that best matches your objectives
          </p>
        </div>

        {/* Fitness Program Options */}
        <div className="space-y-3">
          {fitnessPrograms.map((program) => {
            const IconComponent = program.icon;
            const isSelected = selectedProgram === program.id;
            
            return (
              <button
                key={program.id}
                onClick={() => setSelectedProgram(program.id)}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-200 ${
                  isSelected
                    ? `${program.bgColor} ${program.borderColor} shadow-lg`
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${program.color} flex items-center justify-center flex-shrink-0`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                                          <h3 className="font-semibold text-gray-800">{program.title}</h3>
                      <p className="text-sm text-gray-700">{program.description}</p>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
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
            disabled={!selectedProgram}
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
