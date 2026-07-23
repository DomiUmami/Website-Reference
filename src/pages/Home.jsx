import "../styles/website.css";
import Header from '../components/header';
import Footer from '../components/footer';
import { Link } from "react-router-dom";
import { useEffect } from "react";

import LatestPostCard from "../components/LatestPostCard";

function Home() {
 useEffect(() => {
    document.title = "Home | Rooted Intelligence";
  }, []);

  return (
    <div className='body'>
      <Header />
      <div className="banner"></div>
    <main className='main'>
      <div className="mccontainer">
        <div className="mainright">
          <h2 className="blurb-text">"Smarter Insights for Local Impact"</h2>
        </div>
          <div className="img"></div>


      <div className="bookingcontainer">
        <Link to="/booking" className="booking bookingbtn">
          
          <div className="bookingtext">
            Free Consultation
          </div>
            Book Now
        </Link>
      </div>  

      <div className="section-divider"/>
        <LatestPostCard/>

      </div>
    </main>
      <Footer />
    </div>
  );
}

export default Home;

