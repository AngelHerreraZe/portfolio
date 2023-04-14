import React, { useState } from 'react';
import AppNavBar from './components/AppNavBar'
import Main from './components/Main'
import Skills from './components/Skills'
import Experience from './components/Experience';
import About from './components/About'
import UtilityBar from './components/UtilityBar';

function App() {
  return (
    <div className="main-body">
      <AppNavBar />
      <Main />
      <About />
      <Skills />
      <Experience />
      <UtilityBar />
    </div>
  )
}

export default App