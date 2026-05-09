import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ExamRoom from './pages/ExamRoom';
import Result from './pages/Result';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <>
            <Navbar />
            <Home />
          </>
        } />
        <Route path="/exam/:id" element={<ExamRoom />} />
        <Route path="/result/:id" element={
          <>
            <Navbar />
            <Result />
          </>
        } />
      </Routes>
    </Router>
  );
}

export default App;
