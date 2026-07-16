import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar";
import "../styles/Home.css";

const cars = [
  {
    id: 1,
    name: "BMW X5",
    type: "Luxury SUV",
    price: "₹5500/day",
    rating: "⭐⭐⭐⭐⭐",
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=700"
  },
  {
    id: 2,
    name: "Audi A6",
    type: "Luxury Sedan",
    price: "₹5000/day",
    rating: "⭐⭐⭐⭐⭐",
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700"
  },
  {
    id: 3,
    name: "Mercedes C-Class",
    type: "Luxury Sedan",
    price: "₹6500/day",
    rating: "⭐⭐⭐⭐⭐",
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=700"
  },
  {
    id: 4,
    name: "Hyundai Creta",
    type: "SUV",
    price: "₹2500/day",
    rating: "⭐⭐⭐⭐",
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=700"
  },
  {
    id: 5,
    name: "Mahindra Thar",
    type: "Off Road SUV",
    price: "₹3200/day",
    rating: "⭐⭐⭐⭐⭐",
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=700"
  },
  {
    id: 6,
    name: "Toyota Fortuner",
    type: "SUV",
    price: "₹4200/day",
    rating: "⭐⭐⭐⭐⭐",
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=700"
  },
  {
    id: 7,
    name: "Kia Seltos",
    type: "SUV",
    price: "₹2800/day",
    rating: "⭐⭐⭐⭐",
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=700"
  },
  {
    id: 8,
    name: "Honda City",
    type: "Sedan",
    price: "₹2200/day",
    rating: "⭐⭐⭐⭐",
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?w=700"
  },
  {
    id: 9,
    name: "Audi RS7",
    type: "Sports Sedan",
    price: "₹8500/day",
    rating: "⭐⭐⭐⭐⭐",
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=700"
  },
  {
    id: 10,
    name: "Tesla Model S",
    type: "Electric Luxury",
    price: "₹7500/day",
    rating: "⭐⭐⭐⭐⭐",
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=700"
  },
  {
    id: 11,
    name: "Range Rover Vogue",
    type: "Luxury SUV",
    price: "₹9500/day",
    rating: "⭐⭐⭐⭐⭐",
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=700"
  },
  {
    id: 12,
    name: "Ford Mustang",
    type: "Sports Coupe",
    price: "₹8000/day",
    rating: "⭐⭐⭐⭐⭐",
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1611245801317-062e7834279b?w=700"
  }
];

function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCars = cars.filter((car) =>
    car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    car.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="home">
      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <h1>Find Your Perfect Ride</h1>
          <p>Drive Your Journey With Confidence</p>
          <input
            type="text"
            placeholder="🔍 Search your favourite car..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </section>

      <section className="featured">
        <h2>🔥 Featured Cars</h2>

        <div className="cars">
          {filteredCars.length === 0 ? (
            <div className="no-cars-found">
              <h3>No cars available matching "{searchQuery}"</h3>
              <p>Please try searching for another model or browse our featured list.</p>
            </div>
          ) : (
            filteredCars.map((car) => (
              <div className="card" key={car.id}>
                <img src={car.image} alt={car.name} />
                <div className="card-body">
                  <h3>{car.name}</h3>
                  <p className="type">{car.type}</p>
                  <p className="rating">{car.rating}</p>
                  <p className="location">📍 {car.location}</p>
                  <p className="available">✅ Available</p>
                  <h4>{car.price}</h4>
                  <button
                    onClick={() =>
                      navigate("/booking", {
                        state: {
                          car: {
                            name: car.name,
                            price: Number(car.price.replace("₹", "").replace("/day", "")),
                            image: car.image
                          }
                        }
                      })
                    }
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="features">

        <h2>Why Choose RideHub?</h2>

        <div className="feature-grid">

          <div className="feature">
            🚗
            <h3>Premium Cars</h3>
            <p>Luxury and economy cars for every journey.</p>
          </div>

          <div className="feature">
            💰
            <h3>Affordable Prices</h3>
            <p>Best rental prices with no hidden charges.</p>
          </div>

          <div className="feature">
            ⏰
            <h3>24/7 Support</h3>
            <p>We are available anytime to help you.</p>
          </div>

          <div className="feature">
            ⚡
            <h3>Instant Booking</h3>
            <p>Book your favourite car within seconds.</p>
          </div>

        </div>

      </section>

      <footer className="footer">

        <h2>🚗 RideHub</h2>

        <p>Drive Your Journey With Confidence</p>

        <p>© 2026 RideHub. All Rights Reserved.</p>

      </footer>

    </div>

  );

}

export default Home;