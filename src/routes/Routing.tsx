import { Route, Routes } from 'react-router-dom';
import Home from '../pages/Home';
import Works from '../pages/Works';
import About from '../pages/About';
import Contact from '../pages/Contact';
import ArtworkPage from '../pages/ArtworkPage';
import PortraitArtClassesForm from '../pages/PortraitArtClass';
import RegistrationSuccess from '../layouts/RegistrationSuccess';

function Routing() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work" element={<Works />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/work/:slug" element={<ArtworkPage />} />
      <Route path="/portrait-art-classes" element={<PortraitArtClassesForm />} />
      <Route path="/art-class/registration-success" element={<RegistrationSuccess/>}/>
    </Routes>
  )
}

export default Routing;