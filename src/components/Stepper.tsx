import React from 'react';

interface Step {
  label: string;
  isActive: boolean;
}

interface StepperProps {
  steps: Step[];
}

const Stepper: React.FC<StepperProps> = ({ steps }) => {
  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <div
          key={index}
          className={`flex-1 text-center ${step.isActive ? 'text-blue-500' : 'text-gray-400'}`}
        >
          <span className="block w-8 h-8 mx-auto mb-2 rounded-full border-2 border-current">
            {index + 1}
          </span>
          <span>{step.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Stepper;