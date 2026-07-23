import "../../styles/website.css";
import Header from '../../components/header';
import Footer from '../../components/footer';
import { useEffect } from "react";


function Terms() {
  useEffect(() => {
    document.title = "Terms and Conditions | Rooted Intelligence";
  }, []);

  return (
    <div className='body'>
      <Header />
      <main className='pat-main'>
        <div className="mccontainer">
        <h1 className="pat-title">Terms & Conditions</h1>

        <div className="pat-container-c">
          <p className="pat-text-b">
            This statement was last updated on December 3, 2025.
          </p>
        </div>

        <div className="pat-container-b">

          <p className="pat-text-w">
            Welcome to the Rooted Intelligence website (“Site”). By accessing or
            using this Site, you agree to the following Terms & Conditions.
          </p>

          <h2 className="pat-header">1. Use of the Site</h2>
          <p className="pat-text-w">
            You agree to use this Site only for lawful purposes and in a way that
            does not harm, restrict, or interfere with others’ use of the Site.
          </p>

          <h2 className="pat-header">2. Intellectual Property</h2>
          <p className="pat-text-w">
            All content on this Site, including text, images, graphics, logos,
            and materials, is owned by Rooted Intelligence or used with permission.
            You may not reproduce, distribute, or modify any content without
            our written consent.
          </p>

          <h2 className="pat-header">3. No Professional Advice</h2>
          <p className="pat-text-w">
            Content on this Site is provided for general informational purposes
            only and should not be interpreted as legal, financial, or professional advice.
          </p>

          <h2 className="pat-header">4. Third-Party Links</h2>
          <p className="pat-text-w">
            This Site may include links to third-party websites. We are not
            responsible for their content, policies, or practices.
          </p>

          <h2 className="pat-header">5. Disclaimer of Warranties</h2>
          <p className="pat-text-w">
            The Site is provided “as is” and “as available.” We make no guarantees
            regarding accuracy, availability, or reliability of the Site or its content.
          </p>

          <h2 className="pat-header">6. Limitation of Liability</h2>
          <p className="pat-text-w">
            To the fullest extent permitted by law, Rooted Intelligence is not
            liable for any direct, indirect, incidental, or consequential damages
            arising from your use of the Site.
          </p>

          <h2 className="pat-header">7. Changes to the Terms</h2>
          <p className="pat-text-w">
            We may update these Terms & Conditions at any time. Continued use
            of the Site means you accept any updated terms.
          </p>

          <h2 className="pat-header">8. Governing Law</h2>
          <p className="pat-text-w">
            These Terms & Conditions are governed by the laws of Ontario, Canada.
          </p>

          <h2 className="pat-header">9. Contact Us</h2>
          <p className="pat-text-w">
            If you have questions about these Terms & Conditions, contact us at
            info@rootedintelligence.ca
          </p>

        </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Terms;