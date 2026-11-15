import React from 'react'
import { Routes, Route } from 'react-router'

import HomePage from './pages/HomePage'
import HomePage3 from './pages/HomePage3'
import CreatePage from './pages/CreatePage'
import JotDetailPage from './pages/JotDetailPage'

import './index.css'

const App = () => {
  return (    
    <div >
      <div className="relative h-full w-full">
        <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_30%,#2E202D_100%)]"/>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/jot/:id" element={<JotDetailPage />} />
        </Routes>
      </div>
    </div>    
  )
};

export default App