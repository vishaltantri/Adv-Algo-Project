import React from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  useMapEvents
} from "react-leaflet";

function ClickHandler({
  pickup,
  drop,
  setPickup,
  setDrop,
  selectionMode
}) {
  useMapEvents({
    click(e) {
      if (selectionMode === "pickup") {
        setPickup(e.latlng);
      } else if (selectionMode === "drop") {
        setDrop(e.latlng);
      }
    }
  });

  return (
    <>
      {pickup && <Marker position={pickup} />}
      {drop && <Marker position={drop} />}
      {pickup && drop && (
        <Polyline positions={[pickup, drop]} />
      )}
    </>
  );
}

function MapSelector(props) {
  return (
    <MapContainer
      center={[12.9698, 79.1559]}
      zoom={13}
      style={{ height: "400px", width: "100%", margin: "20px 0" }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ClickHandler {...props} />
    </MapContainer>
  );
}

export default MapSelector;
