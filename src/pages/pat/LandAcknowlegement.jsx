import "../../styles/website.css";
import Header from '../../components/header';
import Footer from '../../components/footer';
import { useEffect } from "react";

function LandAcknowledgement() {
 useEffect(() => {
    document.title = "Land Acknowledgment | Rooted Intelligence";
  }, []);

  return (
    <div className='body'>
      <Header />
    <main className='pat-main'>
      <div className="mccontainer">
      <h1 className="pat-title"> Land Acknowlegment </h1>
      <div className="pat-container-c">
      </div>
      
      <p className="section-divider"></p>

<div className="pat-container-b">
      </div>
</div>
    </main>
      <Footer />
    </div>
  );
}

export default LandAcknowledgement;