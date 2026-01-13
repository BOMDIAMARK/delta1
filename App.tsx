import React from 'react';
import { Fold1_Journey } from './components/Folds/Fold1_Journey';
import { Fold2_Calendar } from './components/Folds/Fold2_Calendar';
import { Fold3_Structure } from './components/Folds/Fold3_Structure';
import { Fold4_Summary } from './components/Folds/Fold4_Summary';
import { Fold5_Mockup } from './components/Folds/Fold5_Mockup';
import { Fold6_FAQ } from './components/Folds/Fold6_FAQ';

function App() {
  return (
    <main className="bg-delta-black text-white min-h-screen selection:bg-delta-green selection:text-black">
      <Fold1_Journey />
      <Fold2_Calendar />
      <Fold3_Structure />
      <Fold4_Summary />
      <Fold5_Mockup />
      <Fold6_FAQ />
    </main>
  );
}

export default App;