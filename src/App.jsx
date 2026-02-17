import Nav from "./Components/Nav/Nav";
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Services from "./Components/Services/Services";
import Skills from "./Components/Skills/Skills";
import Project from "./Components/Projects/Project";
import Contact from "./Components/Contact/Contact";
import Footer from "./Components/Footer/Footer";

function App() {
  return (
    <>
      <Home />
      <About />
      {/* <Services /> */}
      <Skills />
      <Project />
      <Contact />
      <Nav />
      <Footer />
    </>
  );
}

export default App;
