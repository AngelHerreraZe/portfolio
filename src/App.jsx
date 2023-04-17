import Main from './components/Main';
import Skills from './components/Skills';
import Experience from './components/Experience';
import About from './components/About';
import Work from './components/Work';
import Footer from './components/Footer';
import Contact from './components/Contact';

function App() {
  return (
    <div className="main-body">
      <Main />
      <About />
      <Skills />
      <Experience />
      <Work />
      <Contact />
      <Footer />
    </div>
  )
}

export default App