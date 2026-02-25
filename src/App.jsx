import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Offers from './pages/Offers';
import OfferSmall from './pages/OfferSmall';
import OfferPerformance from './pages/OfferPerformance';
import OfferMulti from './pages/OfferMulti';
import Projects from './pages/Projects';
import ProjectDogHouse from './pages/ProjectDogHouse';
import ProjectPigstone from './pages/ProjectPigstone';
import ProjectBigMeat from './pages/ProjectBigMeat';
import ProjectPlaza from './pages/ProjectPlaza';
import Contact from './pages/Contact';
import Terms from './pages/Terms';
import ProjectBuilder from './pages/ProjectBuilder';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/offers" element={<Offers />} />
                    <Route path="/our-offers/small-restaurant-and-cafe" element={<OfferSmall />} />
                    <Route path="/our-offers/performance-restaurants" element={<OfferPerformance />} />
                    <Route path="/our-offers/multi-location-restaurants" element={<OfferMulti />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/projects/the-dog-house-bali" element={<ProjectDogHouse />} />
                    <Route path="/projects/pigstone-taphouse" element={<ProjectPigstone />} />
                    <Route path="/projects/the-big-meat-bali" element={<ProjectBigMeat />} />
                    <Route path="/projects/plaza-de-vogel" element={<ProjectPlaza />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/builder" element={<ProjectBuilder />} />
                    <Route path="/terms" element={<Terms />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
