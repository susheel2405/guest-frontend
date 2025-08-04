// src/App.tsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainScreen from './components/MainScreen';

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<MainScreen />} />
    </Routes>
  );
};

export default App;
