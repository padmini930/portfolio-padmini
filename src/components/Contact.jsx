import { FaEnvelope, FaPhoneAlt,FaPaperPlane   }  from "react-icons/fa";
import Footer from "./Footer";


const Contact = () => {
  return (
    <>
    <section className="contact" id="contact">
      
      <h1 className="contact-title">Get In Touch</h1>

      <div className="contact-container">

        {/* LEFT SIDE - FIND ME */}
        <div className="contact-left">
          <h2>Find Me ↓</h2>

          <p>
            <FaEnvelope className="contact-icon" />
            pdmnrtrnk@gmail.com
          </p>

          <p>
            <FaPhoneAlt className="contact-icon" />
            +91 1231431430
          </p>
        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="contact-right">
          <form className="contact-form">

            <input type="text" placeholder="Name" required />
            <input type="email" placeholder="Email" required />

            <textarea placeholder="Message" rows="6" required></textarea>

            <button type="submit" className="send-btn">
               Send <FaPaperPlane className="send-icon" />
            </button>

          </form>
        </div>

      </div>
    </section>

<Footer/>
  </>
  );
};

export default Contact;