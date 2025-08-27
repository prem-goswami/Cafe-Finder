import React from "react";
import "./AppStyles.css";

const DisplayCards = ({ cafes, liked, setLiked }) => {
  if (!cafes || cafes.length === 0) {
    return <div className="display-cards">No cafes found.</div>;
  }
  return (
    <div className="display-cards">
      <h2>Nearby Cafes</h2>
      <ul>
        {cafes.map((cafe, idx) => {
          const imageUrl =
            cafe.photos && cafe.photos.length > 0
              ? `https://places.googleapis.com/v1/${
                  cafe.photos[0].name
                }/media?key=${
                  import.meta.env.VITE_GOOGLE_MAPS_API_KEY
                }&maxWidthPx=400`
              : "https://via.placeholder.com/300x200?text=No+Image";
          const isOpen = cafe.currentOpeningHours?.openNow;
          const cafeKey = cafe.id || cafe.displayName?.text || idx;
          return (
            <li key={cafeKey} style={{ position: "relative" }}>
              <img src={imageUrl} alt={cafe.displayName?.text || "Cafe"} />
              <div className="card-text">
                <strong>{cafe.displayName?.text || cafe.name}</strong>
                {cafe.formattedAddress && <div>{cafe.formattedAddress}</div>}
                {cafe.rating && <div>Rating: {cafe.rating}</div>}
                {cafe.currentOpeningHours?.openNow !== undefined && (
                  <div>
                    Status:{" "}
                    <span
                      className={
                        isOpen ? "cafe-status-open" : "cafe-status-closed"
                      }
                    >
                      {isOpen ? "Open Now" : "Closed"}
                    </span>
                  </div>
                )}
                {/* Heart icon at bottom right */}
                <span
                  className="heart-icon"
                  title={liked[cafeKey] ? "Saved" : "Save"}
                  style={{
                    color: liked[cafeKey] ? "#ef4444" : "#d1d5db",
                  }}
                  onClick={() =>
                    setLiked({ ...liked, [cafeKey]: !liked[cafeKey] })
                  }
                >
                  {liked[cafeKey] ? "\u2764" : "\u2661"}
                </span>
                {/* Google Maps navigation arrow SVG */}
                {cafe.location && (
                  <span
                    className="direction-icon"
                    title="Get Directions"
                    onClick={() => {
                      const lat = cafe.location.latitude;
                      const lng = cafe.location.longitude;
                      window.open(
                        `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
                        "_blank"
                      );
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polygon
                        points="12 2 22 21 12 17 2 21 12 2"
                        fill="#2563eb"
                      />
                    </svg>
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default DisplayCards;
