import React from 'react';
import { PosterLayout } from './components/PosterLayout';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-0 md:p-8 overflow-hidden">
      <PosterLayout />
    </div>
  );
};

export default App;