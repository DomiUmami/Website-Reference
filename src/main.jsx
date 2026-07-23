import React, { useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Route, Switch, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from "framer-motion";

import { Analytics } from '@vercel/analytics/react';

import ScrollToTop from './components/ScrollToTop';
import "./styles/website.css"

import Home from './pages/Home';
import Services from './pages/Services';
import AboutUs from './pages/AboutUs';
import Privacy from './pages/pat/PrivacyPolicy';
import Accessibility from './pages/pat/Accessibility';
import Terms from './pages/pat/Terms';
import LandAcknowledgement from './pages/pat/LandAcknowlegement';
import BookingForm from './pages/BookingForm';
import BookingSuccess from './pages/BookingSuccess';
import BlogPage from './pages/BlogPage';
import Archive from './pages/NewsletterArchive';

import BlogPost from './components/BlogPost';
import Newsletter from './components/Newsletter';

import NewsletterEmbed from './components/NewsletterSignupEmbed';

function AnimatedRoutes() {

  const location = useLocation();
  const firstLoad = useRef(true);

  const pageVariants = {
    initial: { x: "100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 }
  };

  const transition = {
    duration: 0.4,
    ease: "easeInOut"
  };

  const PageWrapper = ({ children }) => (
    <motion.div
      variants={pageVariants}
      initial={"initial"}
      animate="animate"
      exit="exit"
      transition={transition}
      className="page"
    >
      {children}
    </motion.div>
  );

  return (
    <>
    <AnimatePresence mode="wait">
      <Switch location={location} key={location.pathname}>
        <Route exact path="/" render={() => <PageWrapper><Home/></PageWrapper>} />
        <Route exact path="/services" render={() => <PageWrapper><Services/></PageWrapper>} />
        <Route exact path="/about-us" render={() => <PageWrapper><AboutUs/></PageWrapper>} />
        <Route exact path="/blog" render={() => <PageWrapper><BlogPage/></PageWrapper>} />
        <Route exact path="/blog/:slug" render={() => <PageWrapper><BlogPost/></PageWrapper>} />
        <Route exact path="/privacy-policy" render={() => <PageWrapper><Privacy/></PageWrapper>} />
        <Route exact path="/accessibility-statement" render={() => <PageWrapper><Accessibility/></PageWrapper>} />
        <Route exact path="/terms-and-conditions" render={() => <PageWrapper><Terms/></PageWrapper>} />
        <Route exact path="/land-acknowledgement" render={() => <PageWrapper><LandAcknowledgement/></PageWrapper>} />
        <Route exact path="/booking" render={() => <PageWrapper><BookingForm/></PageWrapper>} />
        <Route exact path="/booking-success" render={() => <PageWrapper><BookingSuccess/></PageWrapper>} />
        <Route exact path="/newsletter-archived" render={() => <PageWrapper><Archive/></PageWrapper>} />
        <Route exact path="/archived/:slug" render={() => <PageWrapper><Newsletter/></PageWrapper>} />
      </Switch>
    </AnimatePresence>
      <NewsletterEmbed/>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <Router>
      <ScrollToTop/>
      <AnimatedRoutes/>
    </Router>
    <Analytics/>
  </React.StrictMode>
);