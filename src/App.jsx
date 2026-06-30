import React from 'react';
import Navbar from './components/NavBar';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="main-content">
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;