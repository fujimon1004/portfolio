import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import useScrollReveal from './hooks/useScrollReveal';

function App() {
  useScrollReveal();

  return (
    <div className="app">
      <Navbar />
      <main>
        <div id="home">
          <Hero />
        </div>
        <div className="reveal">
          <Projects />
        </div>
        <div className="reveal">
          <About />
        </div>
        <div className="reveal">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
