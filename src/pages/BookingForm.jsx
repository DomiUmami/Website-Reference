import "../styles/website.css"
import MyForm from '../components/form';
import Header from '../components/header';
import Footer from '../components/footer';

function BookingForm() {

  return (
      <div className='body'>
      <Header/>
      
       <div className='pat-main'>
        <div className="mccontainer">
        <div className="booking-form-container">

        <MyForm/>

        </div>
        </div>
        </div>


        <Footer/>
    </div>
  );
}

export default BookingForm;