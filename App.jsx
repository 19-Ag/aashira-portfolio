import { Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Writing from './components/Writing';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Helmet>
        <title>Aashira Garg | Creative Technologist & Developer</title>
        <meta name="description" content="Portfolio of Aashira Garg - SQA, Web Developer, and Content Writer." />
        <meta name="keywords" content="Aashira Garg, portfolio, web developer, SQA, content writer" />
        <link rel="icon" href="/favicon.ico" />
      </Helmet>

      <div className="relative overflow-x-hidden">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Writing />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

export default App;