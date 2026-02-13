import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import './App.css';
import Proposal from './components/Proposal';
import Celebration from './components/Celebration';
import DatePlanner from './components/DatePlanner';
import Summary from './components/Summary';

const STEPS = { PROPOSAL: 0, CELEBRATION: 1, PLANNER: 2, SUMMARY: 3 };

export default function App() {
  const [step, setStep] = useState(STEPS.PROPOSAL);
  const [choices, setChoices] = useState({ food: null, movie: null });

  const handleYes = () => setStep(STEPS.CELEBRATION);
  const handleCelebrationDone = () => setStep(STEPS.PLANNER);
  const handlePlanComplete = (food, movie) => {
    setChoices({ food, movie });
    setStep(STEPS.SUMMARY);
  };

  return (
    <div className="min-h-screen bg-valentine-blush font-body">
      <AnimatePresence mode="wait">
        {step === STEPS.PROPOSAL && (
          <Proposal key="proposal" onYes={handleYes} />
        )}
        {step === STEPS.CELEBRATION && (
          <Celebration key="celebration" onDone={handleCelebrationDone} />
        )}
        {step === STEPS.PLANNER && (
          <DatePlanner key="planner" onComplete={handlePlanComplete} />
        )}
        {step === STEPS.SUMMARY && (
          <Summary key="summary" choices={choices} />
        )}
      </AnimatePresence>
    </div>
  );
}
