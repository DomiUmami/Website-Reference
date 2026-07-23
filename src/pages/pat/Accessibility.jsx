import "../../styles/website.css";
import Header from '../../components/header';
import Footer from '../../components/footer';
import { useEffect } from "react";

function Accessibility() {
 useEffect(() => {
    document.title = "Accessibility Statement | Rooted Intelligence";
  }, []);

  return (
    <div className='body'>
      <Header />
    <main className='pat-main'>
      <div className="mccontainer">
      <h1 className="pat-title"> Accessibility Statement </h1>
      <div className="pat-container-c">
      <p className="pat-text-b">This statement was last updated on November 13, 2025.</p>
      <p className="pat-text-b">We at Rooted Intelligence are working to make our site https://rootedintelligence.ca accessible to people with disabilities.</p>
      </div>
      
<div className="pat-container-b">

      <h2 className="pat-header">What web accessibility is</h2>
      <p className="pat-text-w">An accessible site allows visitors with disabilities to browse the site with the same or a similar level of ease and enjoyment as other visitors. This can be achieved with the capabilities of the system on which the site is operating, and through assistive technologies.</p>
      <p className="pat-text-w">We have adapted this site in accordance with WCAG 2.2 guidelines, and have made the site accessible to the level of AA. This site's contents have been adapted to work with assistive technologies, such as screen readers and keyboard use. As part of this effort, we have also:</p>
      <h2 className="pat-header">Accessibility adjustments on this site</h2>
      <ul className="pat-text-w">
        <li>Used the Accessibility Wizard to find and fix potential accessibility issues</li>
        <li>Set the language of the site </li>
        <li>Set the content order of the site’s pages</li>
        <li>Defined clear heading structures on all of the site’s pages</li>
        <li>Added alternative text to images</li>
        <li>Implemented color combinations that meet the required color contrast</li>
        <li>Reduced the use of motion on the site</li>
        <li>Ensured all videos, audio, and files on the site are accessible</li>
      </ul>
      <h2 className="pat-header">Requests, issues, and suggestions</h2>
      <p className="pat-text-w">If you find an accessibility issue on the site, or if you require further assistance, please contact us at info@rootedintelligence.ca</p>
      </div>
 </div>
    </main>
      <Footer />
    </div>
  );
}

export default Accessibility;