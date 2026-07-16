import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import "../styles/Contact.css";

function Contact(){
    const navigate = useNavigate();

    const sendMessage=(e)=>{

        e.preventDefault();

        alert("Message Sent Successfully ✅");

    }

    return(

        <div className="contact-container" style={{ position: "relative" }}>

            <button
                className="back-arrow-btn"
                onClick={() => navigate("/home")}
                title="Back to Home"
            >
                <FaArrowLeft />
            </button>

            <div className="contact-box">

                <div className="left">

                    <h1>📞 Contact RideHub</h1>

                    <p>

                        📧 <b>Email</b><br/>

                        rushitha.nallamothu18@gmail.com

                    </p>

                    <p>

                        📱 <b>Phone</b><br/>

                        7842870497

                    </p>

                    <p>

                        📍 <b>Location</b><br/>

                        Kondapur, Hyderabad

                    </p>

                    <p>

                        🚗 We are available 24/7 to help you book your perfect ride.

                    </p>

                </div>

                <div className="right">

                    <form onSubmit={sendMessage}>

                        <input
                        type="text"
                        placeholder="Your Name"
                        required
                        />

                        <input
                        type="email"
                        placeholder="Your Email"
                        required
                        />

                        <textarea
                        placeholder="Write Your Message..."
                        required
                        ></textarea>

                        <button>

                            Send Message

                        </button>

                    </form>

                </div>

            </div>

        </div>

    )

}

export default Contact;