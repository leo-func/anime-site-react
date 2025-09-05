import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // Importa componentes do React Router
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'           
import './App.css'

// Importa as páginas do app
import Home from './pages/Home'
import AnimePage from './pages/AnimePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />                     {/* Rota para a página inicial */}
        <Route path="/anime/:title" element={<AnimePage />} />   {/* Rota dinâmica para a página de anime */}
      </Routes>
    </Router>
  );
}

export default App 
