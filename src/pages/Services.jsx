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
        <h1 className="maintitle"> Lorem Ipsum </h1>

            <div className="card-container">
            <div className="card-content">
        <h2 className="content-title-container">
                Lorem
        </h2>
                <div className="content-name">Lorem Ipsum</div>
                <div className="content-desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vel neque nec tellus finibus sagittis. Cras vitae velit vitae ante sollicitudin vulputate. Ut sed mauris tellus. Ut vestibulum luctus orci id aliquam.</div>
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