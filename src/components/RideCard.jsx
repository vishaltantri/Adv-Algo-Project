import React from "react";

function RideCard({ ride, index, matches, onSelect }) {

  const getStatus = () => {
    for (let g of matches) {
      if (g.includes(ride)) {
        return g.length > 1 ? "Shared Ride" : "Solo";
      }
    }
    return "Not Matched";
  };

  return (
    <div
      className="ride-card"
      onClick={onSelect}
      style={{ cursor: "pointer" }}
    >
      <p><strong>Ride {index + 1}</strong></p>
      <p>Distance: {ride.distance.toFixed(2)} km</p>
      <p>Fare: ₹ {ride.fare.toFixed(0)}</p>
      <p>Status: {getStatus()}</p>
    </div>
  );
}

export default RideCard;
