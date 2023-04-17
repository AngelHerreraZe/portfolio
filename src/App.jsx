import Main from './components/Main';
import Skills from './components/Skills';
import Experience from './components/Experience';
import About from './components/About';
import Work from './components/Work';
import Footer from './components/Footer';
import Contact from './components/Contact';
import UtilityBar from './components/UtilityBar';
import { useEffect, useRef, useState } from 'react';

function App() {

  const [currentComponent, setCurrentComponent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const component1 = document.getElementById('home');
      const component2 = document.getElementById('about');
      const component3 = document.getElementById('skills');
      const component4 = document.getElementById('experience');
      const component5 = document.getElementById('work');
      const component6 = document.getElementById('contact');

      const component1Top = component1.getBoundingClientRect().top;
      const component2Top = component2.getBoundingClientRect().top;
      const component3Top = component3.getBoundingClientRect().top;
      const component4Top = component4.getBoundingClientRect().top;
      const component5Top = component5.getBoundingClientRect().top;
      const component6Top = component6.getBoundingClientRect().top;

      const scrollPosition = window.scrollY;

      if (scrollPosition < component2Top) {
        setCurrentComponent(1);
      } else if (scrollPosition >= component2Top && scrollPosition < component3Top) {
        setCurrentComponent(2);
      } else if (scrollPosition >= component3Top && scrollPosition < component4Top) {
        setCurrentComponent(3);
      } else if (scrollPosition >= component4Top && scrollPosition < component5Top){
        setCurrentComponent(4);
      } else if (scrollPosition >= component5Top && scrollPosition < component6Top){
        setCurrentComponent(5)
      } else {
        setCurrentComponent(6)
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  console.log(currentComponent);

  return (
    <div className="main-body">
      <Main/>
      <UtilityBar />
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