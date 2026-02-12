import React, { useState, useEffect } from "react";
import MapSelector from "./MapSelector";

function RideForm({ addRide }) {
  const [pickup, setPickup] = useState(null);
  const [drop, setDrop] = useState(null);
  const [selectionMode, setSelectionMode] = useState(null);
  const [distance, setDistance] = useState(0);
  const [fare, setFare] = useState(0);

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  useEffect(() => {
    if (pickup && drop) {
      const dist = calculateDistance(
        pickup.lat,
        pickup.lng,
        drop.lat,
        drop.lng
      );

      setDistance(dist);
      setFare(30 + dist * 12);
    }
  }, [pickup, drop]);

  const handleSubmit = () => {
    if (!pickup || !drop) {
      alert("Select pickup and drop");
      return;
    }

    addRide({ pickup, drop, distance, fare });

    setPickup(null);
    setDrop(null);
    setDistance(0);
    setFare(0);
    setSelectionMode(null);
  };

  return (
    <div className="section-card">
      <h2>Request Ride</h2>

      <button
        className="primary-btn"
        onClick={() => setSelectionMode("pickup")}
        style={{ marginRight: "10px" }}
      >
        Select Pickup
      </button>

      <button
        className="secondary-btn"
        onClick={() => setSelectionMode("drop")}
      >
        Select Drop
      </button>

      <MapSelector
        pickup={pickup}
        drop={drop}
        setPickup={setPickup}
        setDrop={setDrop}
        selectionMode={selectionMode}
      />

      {distance > 0 && (
        <div>
          <p>Distance: {distance.toFixed(2)} km</p>
          <p>Fare: ₹ {fare.toFixed(0)}</p>
        </div>
      )}

      <button className="primary-btn" onClick={handleSubmit}>
        Request Ride
      </button>
    </div>
  );
}

export default RideForm;
