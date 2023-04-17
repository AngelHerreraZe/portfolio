import Main from './components/Main';
import Experience from './components/Experience';
import About from './components/About';
import Work from './components/Work';
import Footer from './components/Footer';
import Contact from './components/Contact';
import UtilityBar from './components/UtilityBar';

function App() {
  return (
    <div className="main-body">
      <Main />
      <About />
      <Experience />
      <Work />
      <Contact />
      <Footer />
      <UtilityBar/>
    </div>
  )
}

export default App