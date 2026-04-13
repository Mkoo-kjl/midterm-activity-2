import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './index.css'
import './App.css'
import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar";

import Home from "./pages/Home"
import About from "./pages/About"

import Prelim from "./pages/Prelim/Prelim";
import PrelimAct1 from "./pages/Prelim/Act1";
import PrelimAct2 from "./pages/Prelim/Act2";
import PrelimAct3 from "./pages/Prelim/Act3";

import Midterm from "./pages/Midterm/Midterm";
import MidtermAct1 from "./pages/Midterm/Act1";





function App() {


  return (
    <>
      <div className="container">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          <Route path="/prelim" element={<Prelim />}>
            <Route path="act1" element={<PrelimAct1 />} />
            <Route path="act2" element={<PrelimAct2 />} />
            <Route path="act3" element={<PrelimAct3 />} />
          </Route>

          <Route path="/midterm" element={<Midterm />}>
            <Route path="act1" element={<MidtermAct1 />} />
          </Route>
        
        </Routes>
      </div>
    </>
  )
}

export default App
