import { Check } from "lucide-react";

import "./Stepper.css";

function Stepper({ steps, currentStep }) {
  return (
    <div className="stepper">
      {steps.map((step, index) => {
        const stepNumber = index + 1;

        const isFinished = currentStep > steps.length;
        const isCompleted = isFinished || stepNumber < currentStep;
        const isCurrent = !isFinished && stepNumber === currentStep;

        const Icon = step.icon;

        return (
          <div
            key={step.title}
            className={`stepper__item ${
              isCompleted ? "stepper__item--completed" : ""
            }`}
          >
            <div
              className={`stepper__circle
                ${isCompleted ? "stepper__circle--completed" : ""}
                ${isCurrent ? "stepper__circle--current" : ""}
              `}
            >
              {isCompleted ? <Check size={18} /> : <Icon size={16} />}
            </div>

            <span
              className={`stepper__label ${
                isCompleted ? "stepper__label--completed" : ""
              }`}
            >
              {step.title}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default Stepper;
