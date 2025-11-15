import { useEffect } from 'react';
import './App.css'
import Navbar from './components/navbar'
import Hero from'./components/hero'
import About from './components/about'
import Skills from './components/skills'
import Projects from './components/projects'
import Contact from './components/contact'
import Footer from './components/footer'
import Experience from './components/experience'
import { useToast, Toast, setGlobalToast, initializeApp } from './components/function'

function App() {
  const { isVisible, message, showToast } = useToast();

  useEffect(() => {
    setGlobalToast(showToast);
    initializeApp();
  }, [showToast]);

  return (
    <div className='App'>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
      <Toast isVisible={isVisible} message={message} />
    </div>
  )
}

export default App
