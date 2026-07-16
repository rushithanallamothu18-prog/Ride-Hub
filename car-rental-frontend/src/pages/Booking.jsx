import { useLocation, useNavigate } from "react-router-dom";
import { useState, useContext, useEffect } from "react";
import { UserContext } from "../context/UserContext";
import { FaArrowLeft } from "react-icons/fa";
import "../App.css";

function Booking() {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useContext(UserContext);

    const car = location.state?.car || {
        name: "BMW X5",
        price: 5500,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600"
    };

    // Redirect to login if not logged in
    useEffect(() => {
        if (!user) {
            alert("Please login first to book a car.");
            navigate("/");
        }
    }, [user, navigate]);

    const [fullName, setFullName] = useState(user?.name || "");
    const [email, setEmail] = useState(user?.email || "");
    const [phone, setPhone] = useState(user?.phone || "");
    
    const [pickup, setPickup] = useState("");
    const [drop, setDrop] = useState("");
    const [pickupDate, setPickupDate] = useState("");
    const [returnDate, setReturnDate] = useState("");

    let totalDays = 0;
    let totalAmount = 0;

    if (pickupDate && returnDate) {
        const start = new Date(pickupDate);
        const end = new Date(returnDate);

        totalDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
        if (totalDays < 1) totalDays = 1;
        totalAmount = totalDays * car.price;
    }

    const handleBooking = async () => {
        if (!fullName || !email || !phone || !pickup || !drop || !pickupDate || !returnDate) {
            alert("Please fill all details.");
            return;
        }

        if (!user) {
            alert("Please login to complete your booking.");
            navigate("/");
            return;
        }

        const bookingData = {
            carName: car.name,
            carImage: car.image,
            carPrice: car.price,
            fullName,
            email,
            phone,
            pickupLocation: pickup,
            returnLocation: drop,
            pickupDate,
            returnDate,
            totalDays,
            totalAmount,
            status: "Upcoming",
            user: { id: user.id }
        };

        try {
            const response = await fetch("http://localhost:8080/bookings/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(bookingData),
            });

            if (response.ok) {
                alert("Booking Confirmed Successfully!");
                navigate("/profile");
            } else {
                alert("Booking failed. Please try again.");
            }
        } catch (error) {
            console.error("Error confirming booking:", error);
            alert("Cannot connect to the backend server!");
        }
    };

    return (
        <div className="booking-container" style={{ position: "relative" }}>
            <button
                className="back-arrow-btn"
                onClick={() => navigate("/home")}
                title="Back to Home"
            >
                <FaArrowLeft />
            </button>
            <div className="booking-box">
                <h1>RideHub</h1>
                <h2>Book Your Car</h2>

                <img
                    src={car.image}
                    alt={car.name}
                    className="booking-image"
                />

                <h3>{car.name}</h3>
                <p>₹{car.price} / Day</p>

                <input
                    type="text"
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="tel"
                    placeholder="Mobile Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Pickup Location"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Return Location"
                    value={drop}
                    onChange={(e) => setDrop(e.target.value)}
                    required
                />

                <label>Pickup Date</label>
                <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    required
                />

                <label>Return Date</label>
                <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    required
                />

                <div className="summary">
                    <p>Total Days : {totalDays}</p>
                    <p>Total Amount : ₹{totalAmount}</p>
                </div>

                <button onClick={handleBooking}>
                    Confirm Booking
                </button>
            </div>
        </div>
    );
}

export default Booking;