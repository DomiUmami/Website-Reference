import "../styles/website.css";
import Header from "../components/header";
import Footer from "../components/footer";
import { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";

function BookingSuccess() {
  const history = useHistory();

  const [count, setCount] = useState(10); // ⏱ starting countdown (10 sec)

  useEffect(() => {
    document.title = "Success | Rooted Intelligence";
  }, []);

  useEffect(() => {
    // countdown interval
    const interval = setInterval(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    // redirect timer
    const timer = setTimeout(() => {
      history.push("/");
    }, 10000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [history]);

  return (
    <div className="body">
      

      <main className="main">
        <div className="mccontainer">

        <div className="about-container">

          <h1 className="pat-title">Message Sent!</h1>

          <div className="booking-success">
            <p className="pat-text-w">
              Thanks for reaching out. We’ll get back to you soon.
            </p>

            <p className="pat-text-w countdown-text">
              Redirecting in <strong>{count}</strong> seconds...
            </p>

            <button
              className="redirect-btn"
              onClick={() => history.push("/")}
              >
              Go Home Now
            </button>
          </div>

              </div>
        </div>
      </main>

    
    </div>
  );
}

export default BookingSuccess;