import React from "react";

function MatchResults({ matches }) {
  if (matches.length === 0) return null;

  return (
    <div>
      <h2>Matched Ride Groups</h2>
      {matches.map((group, index) => (
        <div key={index} className="match-group">
          <h3>Group {index + 1}</h3>
          {group.map((ride, i) => (
            <p key={i}>{ride.name} ({ride.pickup} → {ride.drop})</p>
          ))}
        </div>
      ))}
    </div>
  );
}

export default MatchResults;
