import "../styles/website.css";
import Header from '../components/header';
import Footer from '../components/footer';
import { useEffect } from "react";
import { Link } from 'react-router-dom'
;
function Services() {
   useEffect(() => {
      document.title = "Services | Rooted Intelligence";
    }, []);

  return (
    <div className='body'>
      <Header />
      <div className="banner"></div>
    <main className='main'>
      <div className="mccontainer">
        <div className="content-container">
        <h1 className="maintitle"> Our Services </h1>

            <div className="card-container">
            <div className="card-content">
        <h2 className="content-title-container">
                Consulting
        </h2>
                <div className="content-name">Custom Development and Consulting</div>
                <div className="content-desc">At Rooted Intelligence, we want to empower the Windsor-Essex community by transforming data into actionable insights. Provide the details of your project and we will give you a quote that fits your budget.</div>
              <Link to="/booking" className="booking bookingbtn">
              Book Now
              </Link>
      </div>    
      </div>
      </div>
      
      </div>
  
    </main>
      <Footer />
    </div>
  );
}

export default Services;