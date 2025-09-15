import React, { useState } from "react";
import room1 from "./assets/room1.jpg";
import room2 from "./assets/room2.jpg";
import room3 from "./assets/room3.jpg";
import "./App.css";

const rooms = [
  { id: 1, name: "Vintage suite", price: 8000, image: room1 },
  { id: 2, name: "Royal vintage Suite", price: 15000, image: room2 },
  { id: 3, name: "Deluxe Room", price: 10000, image: room3 },
];

function HotelBookingSystem() {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
    payment: "online", // default
    onlineOption: "", // gpay/card/bank
    cardNumber: "",
    upiId: "",
  });
  const [showModal, setShowModal] = useState(false);

  const handleRoomSelect = (room) => {
    setSelectedRoom(room);
    setShowModal(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateTotalCost = () => {
    if (!formData.checkIn || !formData.checkOut) return 0;
    const checkInDate = new Date(formData.checkIn);
    const checkOutDate = new Date(formData.checkOut);
    const nights = (checkOutDate - checkInDate) / (1000 * 60 * 60 * 24);
    return nights > 0 ? nights * selectedRoom.price * formData.guests : 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const totalCost = calculateTotalCost();

    if (totalCost <= 0) {
      alert("⚠️ Please select valid dates!");
      return;
    }

    setShowModal(false);
    alert(
      `✅ Booking Confirmed!\n\nDear ${formData.name},\nYour booking for ${selectedRoom.name} has been successfully confirmed.\nTotal Cost: ₹${totalCost.toLocaleString()}\nPayment Method: ${formData.payment.toUpperCase()}${formData.payment === "online" ? ` (${formData.onlineOption})` : ""}\n\nBooking confirmation will be sent to your email shortly.`
    );
  };

  return (
    <div className="booking-container">
      <h1>Hotel Booking System</h1>
      <div className="room-list">
        {rooms.map((room) => (
          <div key={room.id} className="room-card">
            <img src={room.image} alt={room.name} />
            <h2>{room.name}</h2>
            <p>Price: ₹{room.price} / night</p>
            <button onClick={() => handleRoomSelect(room)}>Book Now</button>
          </div>
        ))}
      </div>

      {showModal && selectedRoom && (
        <div className="modal" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Booking: {selectedRoom.name}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label>Check-in Date:</label>
              <input
                type="date"
                name="checkIn"
                value={formData.checkIn}
                onChange={handleChange}
                required
              />

              <label>Check-out Date:</label>
              <input
                type="date"
                name="checkOut"
                value={formData.checkOut}
                onChange={handleChange}
                required
              />

              <label>No. of Guests:</label>
              <input
                type="number"
                name="guests"
                value={formData.guests}
                min="1"
                onChange={handleChange}
                required
              />

              {/* Payment Dropdown */}
              <label>Payment Method:</label>
              <select
                name="payment"
                value={formData.payment}
                onChange={handleChange}
                required
              >
                <option value="online">Online</option>
                <option value="offline">Offline (Pay at Hotel)</option>
              </select>

              {/* Online Options */}
              {formData.payment === "online" && (
                <>
                  <label>Online Payment Option:</label>
                  <select
                    name="onlineOption"
                    value={formData.onlineOption}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Option</option>
                    <option value="Card">Credit/Debit Card</option>
                    <option value="UPI">UPI (GPay/PhonePe/Paytm)</option>
                  </select>

                  {formData.onlineOption === "Card" && (
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="Card Number"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      required
                    />
                  )}
                  {formData.onlineOption === "UPI" && (
                    <input
                      type="text"
                      name="upiId"
                      placeholder="UPI ID (example@upi)"
                      value={formData.upiId}
                      onChange={handleChange}
                      required
                    />
                  )}
                </>
              )}

              <h3>Total Cost: ₹{calculateTotalCost().toLocaleString()}</h3>
              <button type="submit">Confirm Booking</button>
              <button type="button" onClick={() => setShowModal(false)}>
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default HotelBookingSystem;
