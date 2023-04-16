import Main from './components/Main';
import Skills from './components/Skills';
import Experience from './components/Experience';
import About from './components/About';
import Work from './components/Work';

function App() {
  return (
    <div className="main-body">
      <Main />
      <About />
      <Skills />
      <Experience />
      <Work />
    </div>
  )
}

export default App