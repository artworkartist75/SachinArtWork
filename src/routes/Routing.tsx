import { Route, Routes } from 'react-router-dom';
import Home from '../pages/Home';
import Works from '../pages/Works';
import About from '../pages/About';
import Contact from '../pages/Contact';
import ArtworkPage from '../pages/ArtworkPage';
import PortraitArtClassesForm from '../pages/PortraitArtClass';
import RegistrationSuccess from '../layouts/RegistrationSuccess';
import Pricing from '../pages/Pricing';
import TermsAndConditions from '../pages/TermsAndConditions';
import AuthPage from '../pages/auth/authPage';
import Classes from '../pages/Classes';
import ProtectedRoute from './ProtectedRoute';

function Routing() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work" element={<Works />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
      <Route path="/work/:slug" element={<ArtworkPage />} />
      <Route path="/portrait-art-classes" element={<PortraitArtClassesForm />} />
      <Route path="/art-class/registration-success" element={<RegistrationSuccess/>}/>
      <Route path="/auth" element={<AuthPage />} />
      <Route
        path="/classes"
        element={
          <ProtectedRoute>
            <Classes />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default Routing;