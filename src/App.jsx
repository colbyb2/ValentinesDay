import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import './App.css';
import PasswordScreen from './components/PasswordScreen';
import Proposal from './components/Proposal';
import Celebration from './components/Celebration';
import DatePlanner from './components/DatePlanner';
import Summary from './components/Summary';

const STEPS = { PASSWORD: 0, PROPOSAL: 1, CELEBRATION: 2, PLANNER: 3, SUMMARY: 4 };

export default function App() {
  const [step, setStep] = useState(STEPS.PASSWORD);
  const [choices, setChoices] = useState({ food: null, movie: null });

  const handleUnlock = () => setStep(STEPS.PROPOSAL);
  const handleYes = () => setStep(STEPS.CELEBRATION);
  const handleCelebrationDone = () => setStep(STEPS.PLANNER);
  const handlePlanComplete = (food, movie) => {
    setChoices({ food, movie });
    setStep(STEPS.SUMMARY);
  };

  return (
    <div className="min-h-screen bg-valentine-blush font-body">
      <AnimatePresence mode="wait">
        {step === STEPS.PASSWORD && (
          <PasswordScreen key="password" onUnlock={handleUnlock} />
        )}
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
