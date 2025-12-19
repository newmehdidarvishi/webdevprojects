// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Import pages - you'll need to create these components
import Home from './components/pages/home/Home';
import Services from './components/pages/services/Services';
import ServiceDetail from './components/pages/servicedetails/ServiceDetails';
import Portfolio from './components/pages/portfolio/Portlolio';
import About from './components/pages/about/About';
import Contact from './components/pages/contact/Contact';
import Blog from './components/pages/blog/Blog';
import Process from './components/pages/process/Process';
import PrivacyPolicy from './components/pages/pricacy/Privacy';
import TermsOfUse from './components/pages/terms/Terms';
import ThankYou from './components/pages/thankyou/ThankYou';
import ProjectDetails from './components/pages/projectdetails/ProjectDetails';
import NotFound from './components/pages/notfound/NotFound';
function App() {
  return (
        <Router>

          <Routes>

            {/* Current working routes without layout */}
            <Route path="/" element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="services/:serviceSlug" element={<ServiceDetail />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="blog" element={<Blog />} />
            <Route path="/portfolio/:slug" element={<ProjectDetails />} /> {/* Changed from :id to :slug */}
            <Route path="process" element={<Process />} />
            <Route path="privacy" element={<PrivacyPolicy />} />
            <Route path="terms" element={<TermsOfUse />} />
            <Route path="thankyou" element={<ThankYou />} />
            <Route path="*" element={<NotFound />} />

          </Routes>
        </Router>
  );
}

export default App;