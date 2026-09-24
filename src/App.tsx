import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import ChocolateSection from './components/ChocolateSection';
import { chocolates } from './data';
import { GRADIENTS, type ChocolateType } from './types';

export default function App() {
  const [currentTheme, setCurrentTheme] = useState<ChocolateType>('white');

  return (
    <>
      <div className="fixed inset-0 z-[-1]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTheme}
            className="absolute inset-0"
            style={{ background: GRADIENTS[currentTheme] }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
          />
        </AnimatePresence>
      </div>

      <Navbar theme={currentTheme} sections={chocolates} />

      <main>
        {chocolates.map((chocolate, index) => (
          <ChocolateSection
            key={chocolate.id}
            chocolate={chocolate}
            index={index}
            total={chocolates.length}
            setCurrentTheme={setCurrentTheme}
          />
        ))}
      </main>
    </>
  );
}
