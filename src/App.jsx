import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collection from './components/Collection';
import Features from './components/Features';
import Footer from './components/Footer';
import ThreeCanvas from './components/ThreeCanvas';
import CustomLoader from './components/CustomLoader';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      
      <div className="canvas-container disable-3d-touch">
        <ThreeCanvas />
      </div>
      
      <main className="content-overlay">
        <Hero />
        <Collection />
        <Features />
        <Footer />
      </main>

      <CustomLoader />
    </div>
  );
}

export default App;
