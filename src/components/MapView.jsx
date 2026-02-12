import React from "react";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";

function MapView({ rides, matches, selectedRide }) {

  if (selectedRide === null) {
    return <p>Select a ride to visualize</p>;
  }

  let group = [];
  for (let g of matches) {
    if (g.includes(rides[selectedRide])) {
      group = g;
      break;
    }
  }

  return (
    <MapContainer
      center={rides[selectedRide].pickup}
      zoom={13}
      style={{ height: "400px", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {group.map((ride, idx) => (
        <React.Fragment key={idx}>
          <Marker position={ride.pickup} />
          <Marker position={ride.drop} />
          <Polyline
            positions={[ride.pickup, ride.drop]}
            pathOptions={{
              color: idx === 0 ? "blue" : idx === 1 ? "green" : "red"
            }}
          />
        </React.Fragment>
      ))}
    </MapContainer>
  );
}

export default MapView;
