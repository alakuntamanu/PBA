import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Shield, Activity, AlertTriangle, BarChart3, CheckCircle } from 'lucide-react';

interface TutorialProps {
  onComplete: () => void;
}

const tutorialSteps = [
  {
    title: 'Welcome to FraudGuard',
    icon: Shield,
    content: 'Your intelligent fraud detection system for banking transactions. This tutorial will guide you through the key features.',
    image: '🛡️'
  },
  {
    title: 'Real-Time Monitoring',
    icon: Activity,
    content: 'Watch live transaction streams as they happen. The system automatically processes each transaction and applies fraud detection rules.',
    image: '📊'
  },
  {
    title: 'Fraud Detection Rules',
    icon: AlertTriangle,
    content: 'Our system uses 9 intelligent rules including:\n\n• Location Mismatch\n• Multiple Failed Logins\n• Sudden High Value\n• High Velocity\n• Abnormal Transfer Patterns\n\nEach rule has a risk score that helps prioritize alerts.',
    image: '🚨'
  },
  {
    title: 'Alert Management',
    icon: AlertTriangle,
    content: 'Suspicious transactions are flagged with risk levels:\n\n🔴 CRITICAL (90+): Immediate action required\n🟠 HIGH (75-89): High priority review\n🟡 MEDIUM (60-74): Monitor closely\n🔵 LOW (<60): Low priority',
    image: '⚠️'
  },
  {
    title: 'Analytics Dashboard',
    icon: BarChart3,
    content: 'Track fraud patterns with visual analytics:\n\n• Risk level distribution\n• Transaction types\n• Fraud rules triggered\n• Transaction timeline\n\nUse these insights to improve detection.',
    image: '📈'
  },
  {
    title: 'Real Banking Scenarios',
    icon: CheckCircle,
    content: 'See how the system detects fraud like real banks (SBI/HDFC):\n\n• User normally transacts ₹5,000 in Hyderabad\n• Sudden ₹2,50,000 from Delhi\n• Multiple failed login attempts\n\n→ System blocks transaction & alerts team',
    image: '✅'
  }
];

export default function Tutorial({ onComplete }: TutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const step = tutorialSteps[currentStep];
  const Icon = step.icon;
  const isLastStep = currentStep === tutorialSteps.length - 1;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-lg shadow-2xl max-w-2xl w-full border border-gray-700 relative">
        {/* Close Button */}
        <button
          onClick={handleSkip}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Content */}
        <div className="p-8">
          {/* Step Indicator */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-2">
              {tutorialSteps.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all ${
                    index === currentStep
                      ? 'w-8 bg-blue-500'
                      : index < currentStep
                      ? 'w-2 bg-blue-700'
                      : 'w-2 bg-gray-700'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-400">
              {currentStep + 1} of {tutorialSteps.length}
            </span>
          </div>

          {/* Icon & Image */}
          <div className="flex items-center justify-center mb-6">
            <div className="w-24 h-24 bg-blue-500/20 rounded-full flex items-center justify-center">
              <span className="text-5xl">{step.image}</span>
            </div>
          </div>

          {/* Title */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <Icon className="w-6 h-6 text-blue-500" />
            <h2 className="text-2xl font-bold text-white">{step.title}</h2>
          </div>

          {/* Content */}
          <div className="text-gray-300 text-center mb-8 whitespace-pre-line leading-relaxed">
            {step.content}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>

            <button
              onClick={handleSkip}
              className="text-sm text-gray-500 hover:text-gray-400 transition-colors"
            >
              Skip Tutorial
            </button>

            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              {isLastStep ? (
                <>
                  Get Started
                  <CheckCircle className="w-5 h-5" />
                </>
              ) : (
                <>
                  Next
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
