import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Shared Layout Components
import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Homepage Sections
import Herosection from "./components/Herosection";
import About from "./components/About";
import BestOffer from "./components/BestOffer";
import WorkProcess from "./components/WorkProcess";
import Confused from "./components/Confused";
import EnergyProgress from "./components/EnergyProgress";
import CallToAction from "./components/CallToAction";
import WhyChooseUs from "./components/WhyChooseUs";
import StatsSection from "./components/StatsSection";
import CustomerReviews from "./components/CustomerReviews";
import RecentBlogs from "./components/RecentBlogs";
import VendorLogin from "./components/VendorLogin";
import Login from "./components/Login";



// Category Pages
import RadianceSolarKit from "./components/RadianceSolarKit";
import SolarModule from "./components/SolarModule";
import SolarInverter from "./components/SolarInverter";
import LithiumIonBattery from "./components/LithiumIonBattery";

// Other Pages
import AboutPage from "./components/About";
import ServicesPage from "./components/Services";
import Project from "./components/Project";
import ContactPage from "./components/Contact";
import ProductDetail from "./components/ProductDetail";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import CatInverterDetails from "./components/CatInverterDetails";
import Checkout from "./components/Checkout";
import BestDetails from "./components/BestDetails";
import RegisterVendor from "./components/RegisterVendor";
import RegisterUser from "./components/RegisterUser";

function App() {
  return (
    <>
      <TopBar />
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Herosection />
              <About />
              <BestOffer />
              <WorkProcess />
              <EnergyProgress />
              <CallToAction />
              <Confused />
              <WhyChooseUs />
              <StatsSection />
              <CustomerReviews />
              <RecentBlogs />
              <Footer />
            </>
          }
        />

        {/* Alternate Home Path */}
        <Route
          path="/home"
          element={
            <>
              <Herosection />
              <About />
              <BestOffer />
              <WorkProcess />
              <EnergyProgress />
              <CallToAction />
              <Confused />
              <WhyChooseUs />
              <StatsSection />
              <CustomerReviews />
              <RecentBlogs />
              <Footer />
            </>
          }
        />

        {/* Static Pages */}
        <Route path="/about" element={<><AboutPage /><Footer /></>} />
        <Route path="/aboutus" element={<><AboutPage /><Footer /></>} />
        <Route path="/services" element={<><ServicesPage /><Footer /></>} />
        <Route path="/project" element={<><Project /><Footer /></>} />
        <Route path="/collections" element={<><Project /><Footer /></>} />
        <Route path="/contact" element={<><ContactPage /><Footer /></>} />

        {/* Registration Pages */}
        <Route path="/register-vendor" element={<RegisterVendor />} />
        <Route path="/register-user" element={<RegisterUser />} />
        <Route path="/vendor/login" element={<VendorLogin />} />
          <Route path="/login" element={<Login />} />




        {/* Cart & Wishlist */}
        <Route path="/cart" element={<><Cart /><Footer /></>} />
        <Route path="/checkout" element={<><Checkout /><Footer /></>} />
        <Route path="/wishlist" element={<><Wishlist /><Footer /></>} />

        {/* Product Details */}
        <Route path="/product/:id" element={<><ProductDetail /><Footer /></>} />
        <Route path="/bestdetails/:id" element={<><BestDetails /><Footer /></>} />
        <Route path="/catinverter/:id" element={<><CatInverterDetails /><Footer /></>} />

        {/* Categories */}
        <Route path="/category/radiance-solar-kit" element={<><RadianceSolarKit /><Footer /></>} />
        <Route path="/category/solar-module" element={<><SolarModule /><Footer /></>} />
        <Route path="/category/solar-inverter" element={<><SolarInverter /><Footer /></>} />
        <Route path="/category/lithium-ion-battery" element={<><LithiumIonBattery /><Footer /></>} />

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
