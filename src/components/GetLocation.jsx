import { useState } from "react";
import DisplayCards from "./DisplayCards";

const GetLocation = () => {
  const [cafes, setCafes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [liked, setLiked] = useState({});
  const [showSaved, setShowSaved] = useState(false);

  const fetchCafes = async (lat, lng) => {
    setLoading(true);
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    const endpoint = "https://places.googleapis.com/v1/places:searchNearby";
    const body = {
      includedTypes: ["restaurant", "cafe"],
      maxResultCount: 10,
      locationRestriction: {
        circle: {
          center: {
            latitude: lat,
            longitude: lng,
          },
          radius: 1000.0,
        },
      },
    };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "*",
        },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (data.places) {
        setCafes(data.places);
      } else {
        alert("No cafes found.");
        setCafes([]);
      }
    } catch (e) {
      console.error("Error fetching Places API:", e);
      alert("Error fetching cafes.");
      setCafes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFindCafes = () => {
    setShowSaved(false);
    const cache = JSON.parse(localStorage.getItem("cachedLocation") || "{}");
    const now = Date.now();
    if (cache.timestamp && now - cache.timestamp < 10 * 60 * 1000) {
      fetchCafes(cache.lat, cache.lng);
    } else {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          localStorage.setItem(
            "cachedLocation",
            JSON.stringify({ lat, lng, timestamp: now })
          );
          fetchCafes(lat, lng);
        },
        () => {
          alert("Location access denied or unavailable.");
        }
      );
    }
  };

  const handleShowSaved = () => {
    setShowSaved(true);
  };

  // Filter cafes to only liked if showing saved
  const displayedCafes = showSaved
    ? cafes.filter(
        (cafe, idx) => liked[cafe.id || cafe.displayName?.text || idx]
      )
    : cafes;

  return (
    <>
      <button
        className="homepage-button"
        onClick={handleFindCafes}
        style={{ marginBottom: "2rem" }}
        disabled={loading}
      >
        Find Cafes Near Me
      </button>
      <button
        className="homepage-button"
        onClick={handleShowSaved}
        style={{ marginLeft: "1rem", marginBottom: "2rem" }}
        disabled={Object.keys(liked).length === 0}
      >
        Saved Places
      </button>
      {loading ? (
        <div className="get-location-loading">
          Getting location and cafes...
        </div>
      ) : (
        <div className="cards-container">
          <DisplayCards
            cafes={displayedCafes}
            liked={liked}
            setLiked={setLiked}
          />
        </div>
      )}
    </>
  );
};

export default GetLocation;
