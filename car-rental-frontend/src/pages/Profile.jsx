import "../styles/Profile.css";
import { useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/UserContext";
import { FaArrowLeft } from "react-icons/fa";

function Profile(){
    const navigate = useNavigate();
    const { user } = useContext(UserContext);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            navigate("/");
            return;
        }

        const fetchBookings = async () => {
            try {
                const response = await fetch(`http://localhost:8080/bookings/user/${user.id}`);
                if (response.ok) {
                    const data = await response.json();
                    setBookings(data);
                } else {
                    console.error("Failed to fetch bookings");
                }
            } catch (err) {
                console.error("Error fetching bookings:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, [user, navigate]);

    if (!user) {
        return null;
    }

    return (
        <div className="profile-container" style={{ position: "relative" }}>
            <button
                className="back-arrow-btn"
                onClick={() => navigate("/home")}
                title="Back to Home"
            >
                <FaArrowLeft />
            </button>
            <div className="profile-box">
                <div className="profile-header">
                    <h1>👤 My Profile</h1>
                    <p>Name : {user.name}</p>
                    <p>Email : {user.email}</p>
                    <p>Phone : {user.phone}</p>
                </div>

                <h2 className="history-title">
                    Booking History
                </h2>

                {loading ? (
                    <p className="loading-text">Loading bookings...</p>
                ) : bookings.length === 0 ? (
                    <p className="no-bookings">No bookings found. Start booking your ride!</p>
                ) : (
                    bookings.map((booking) => (
                        <div className="booking-card" key={booking.id}>
                            <h3>🚗 {booking.carName}</h3>
                            <p>Date : {booking.pickupDate} to {booking.returnDate}</p>
                            <p>Location : {booking.pickupLocation} to {booking.returnLocation}</p>
                            <p>Amount : ₹{booking.totalAmount}</p>
                            <p className="status">
                                {booking.status === "Completed" ? "✅ Completed" : "🟢 Upcoming"}
                            </p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Profile;