import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Lab from './components/Lab/Lab';
import Certifications from './components/Certifications/Certifications';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <About />

        <Lab />

        <Certifications />

        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
