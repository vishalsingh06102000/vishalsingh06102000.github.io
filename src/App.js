import React from 'react';
import Nav from './components/nav/Nav';
import Header from './components/header/Header';
import About from './components/about/About';
import Experience from './components/experience/Experience';
import Portfolio from './components/portfolio/Portfolio';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';
import Cursor from './components/ui/Cursor';
import ScrollProgress from './components/ui/ScrollProgress';
import useReveal from './hooks/useReveal';
import useTheme from './hooks/useTheme';

const App = () => {
  const { theme, toggle } = useTheme();
  useReveal();

  return (
    <>
      <ScrollProgress />
      <Cursor />
      <Nav theme={theme} toggleTheme={toggle} />
      <main>
        <Header />
        <About />
        <Experience />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
