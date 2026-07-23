import "../styles/website.css";
import Header from '../components/header';
import Footer from '../components/footer';
import { useEffect } from "react";

function AboutUs() {
 useEffect(() => {
    document.title = "About Us | Rooted Intelligence";
  }, []);


  return (
    <div className='body'>
      <Header />
      <div className="banner"></div>
    <main className='main'>
      <div className="mccontainer">
        <div className="about-container">
          <div className="about">
        <h1 className="about-title">
        Our Story
        </h1>
        <h2 className="about-text">
          Rooted Intelligence was founded on the belief that data should serve our communities. Too often, information sits locked away in systems that confuse more than they clarify, leaving people to make decisions without the tools they deserve. We started Rooted Intelligence to change that. By blending deep technical experience with a grounded understanding of local needs, we help organizations turn their data into something more. Our work is about more than technology; it’s about giving local organizations the tools to imagine a better future together.
        </h2>
        <h1 className="vision-title">
        Our Vision
        </h1>
        <p className="vision-text">
          We imagine a community strengthened by informed decision-making, transparent digital practices, and technology that truly serves people. Our vision is to help build a local ecosystem where ethical data governance, meaningful analytics, and collaborative innovation become the foundation for long-term growth, resilience, and community well-being.
        </p>
<div className="about">
        <div className="img"></div>
        <p className="blurb-text">"Empowering communities and organizations with sustainable data solutions."</p>
</div>
        </div>
          </div>
          
      </div>
        
    </main>
      <Footer />
    </div>
  );
}

export default AboutUs;