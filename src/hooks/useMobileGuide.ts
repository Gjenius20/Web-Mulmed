import { useState } from 'react';
import { MOBILE_CHECKLIST, MOBILE_TUTORIAL_STEPS } from '../data/mobileGuide';

export function useMobileGuide() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const activeStep = MOBILE_TUTORIAL_STEPS[activeStepIndex] ?? MOBILE_TUTORIAL_STEPS[0];

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetChecklist = () => {
    setCheckedIds([]);
  };

  return {
    steps: MOBILE_TUTORIAL_STEPS,
    activeStepIndex,
    setActiveStepIndex,
    activeStep,
    checklist: MOBILE_CHECKLIST,
    checkedIds,
    completedCount: checkedIds.length,
    toggleCheck,
    resetChecklist
  };
}
