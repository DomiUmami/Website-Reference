import "../../styles/website.css";
import Header from '../../components/header';
import Footer from '../../components/footer';
import { useEffect } from "react";

function Privacy() {
 useEffect(() => {
    document.title = "Privacy Policy | Rooted Intelligence";
  }, []);

  return (
    <div className='body'>
      <Header />
    <main className='pat-main'>
      <div className="mccontainer">
      <h1 className="pat-title">Privacy Policy</h1>
      
      <div className="pat-container-c">
      <p className="pat-text-b">This statement was last updated on December 2, 2025.</p>
      <p className="pat-text-b">Rooted Intelligence (“we,” “our,” or “us”) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website.</p>
      </div>
      
<div className="pat-container-b">

      <h2 className="pat-header">1. Information We Collect</h2>
      <p className="pat-text-w">We may collect:</p>
      <ul className="pat-text-w">
        <li >Personal information you voluntarily provide (e.g., name, email address, phone number) when you contact us, sign up for services, or submit a form.</li>
        <li>Usage data automatically collected through cookies or analytics tools (e.g., IP address, browser type, pages visited).</li>
      </ul>

      <h2 className="pat-header">2. How We Use Your Information</h2>
      <p className="pat-text-w">We use the information we collect to:</p>
      <ul className="pat-text-w">
        <li>Provide, operate, and improve our website and services</li>
        <li>Respond to inquiries and communicate with you</li>
        <li>Send updates, newsletters, or promotional materials (you may opt out at any time)</li>
        <li>Maintain website security and performance</li>
        <li>Comply with legal or regulatory requirements</li>
      </ul>

      <h2 className="pat-header">3. How We Share Your Information</h2>
      <p className="pat-text-w">We do not sell your personal information. We may share information with:</p>
      <ul className="pat-text-w">
        <li>Trusted service providers who support website hosting, analytics, or communication</li>
        <li>Authorities, if required by law</li>
      </ul>
        <p className="pat-text-w">All third parties are required to safeguard your information.</p>

      <h2 className="pat-header">4. Cookies and Tracking Technologies</h2>
      <p className="pat-text-w">We may use cookies or similar technologies to improve your browsing experience and analyze website usage. You can disable cookies in your browser settings, but some features may not function properly.</p>

      <h2 className="pat-header">5. Data Security</h2>
      <p className="pat-text-w">We take reasonable technical and organizational steps to protect your information from unauthorized access, loss, or misuse. However, no method of transmission or storage is 100% secure.</p>

      <h2 className="pat-header">6. Your Rights</h2>
      <p className="pat-text-w">Depending on your location, you may have rights to:</p>
      <ul className="pat-text-w">
        <li>Access, update, or delete your personal information</li>
        <li>Withdraw consent for communications</li>
        <li>Request details about how your data is used</li>
      </ul>
      <p className="pat-text-w">Contact us at info@rootedintelligence.ca to exercise these rights.</p>

      <h2 className="pat-header">7. Third-Party Links</h2>
      <p className="pat-text-w">Our website may contain links to external sites. We are not responsible for the privacy practices or content of those sites.</p>
      <h2 className="pat-header">8. Changes to This Policy</h2>
      <p className="pat-text-w">We may update this Privacy Policy from time to time. The “Last updated” date reflects the most recent changes.</p>
      <h2 className="pat-header">9. Contact Us</h2>
      <p className="pat-text-w">If you have any questions about this Privacy Policy, contact us at: info@rootedintelligence.ca</p>
      </div>
</div>
    </main>
      <Footer />
    </div>
  );
}

export default Privacy;