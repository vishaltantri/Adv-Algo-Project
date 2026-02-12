import React, { useState } from "react";
import Navbar from "./components/Navbar";
import RideForm from "./components/RideForm";
import RideCard from "./components/RideCard";
import MapView from "./components/MapView";
import "./App.css";

function App() {
  const [rides, setRides] = useState([]);
  const [matches, setMatches] = useState([]);
  const [selectedRide, setSelectedRide] = useState(null);

  // ---------------- Geometry Utilities ----------------

  const dot = (a, b) => a.x * b.x + a.y * b.y;

  const magnitude = (v) => Math.sqrt(v.x * v.x + v.y * v.y);

  const directionVector = (ride) => ({
    x: ride.drop.lat - ride.pickup.lat,
    y: ride.drop.lng - ride.pickup.lng
  });

  const angleSimilarity = (rideA, rideB) => {
    const v1 = directionVector(rideA);
    const v2 = directionVector(rideB);

    const cosTheta =
      dot(v1, v2) / (magnitude(v1) * magnitude(v2));

    return cosTheta > 0.8; // similar direction
  };

  const pointToSegmentDistance = (A, B, P) => {
    const AB = { x: B.lat - A.lat, y: B.lng - A.lng };
    const AP = { x: P.lat - A.lat, y: P.lng - A.lng };

    const ab2 = AB.x * AB.x + AB.y * AB.y;
    const ap_ab = AP.x * AB.x + AP.y * AB.y;

    const t = ap_ab / ab2;

    if (t < 0 || t > 1) return Infinity;

    const closest = {
      x: A.lat + AB.x * t,
      y: A.lng + AB.y * t
    };

    const dx = P.lat - closest.x;
    const dy = P.lng - closest.y;

    return Math.sqrt(dx * dx + dy * dy) * 111; // approx km
  };

  const pickupNearRoute = (rideA, rideB) => {
    const distance = pointToSegmentDistance(
      rideA.pickup,
      rideA.drop,
      rideB.pickup
    );
    return distance < 2; // 2 km tolerance
  };

  // ---------------- Ride Logic ----------------

  const addRide = (ride) => {
    setRides([...rides, ride]);
  };

  const matchRides = () => {
    const groups = [];
    const used = new Array(rides.length).fill(false);

    for (let i = 0; i < rides.length; i++) {
      if (used[i]) continue;

      const group = [rides[i]];
      used[i] = true;

      for (let j = i + 1; j < rides.length; j++) {
        if (used[j]) continue;
        if (group.length >= 3) break;

        const directionOk = angleSimilarity(rides[i], rides[j]);
        const nearRoute = pickupNearRoute(rides[i], rides[j]);

        if (directionOk && nearRoute) {
          group.push(rides[j]);
          used[j] = true;
        }
      }

      groups.push(group);
    }

    setMatches(groups);
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <RideForm addRide={addRide} />

        <button className="secondary-btn" onClick={matchRides}>
          Run Optimization
        </button>

        <div className="section-card">
          <h2>All Rides</h2>
          {rides.map((ride, index) => (
            <RideCard
              key={index}
              ride={ride}
              index={index}
              matches={matches}
              onSelect={() => setSelectedRide(index)}
            />
          ))}
        </div>

        <div className="section-card">
          <h2>Visualization</h2>
          <MapView
            rides={rides}
            matches={matches}
            selectedRide={selectedRide}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
