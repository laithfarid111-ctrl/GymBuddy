import React, { useState, useEffect } from "react";

const API_KEY = "at_k3QQJznDHoRvESYgfr3l1qsq8DGDj";

const Location = () => {
  const [geoData, setGeoData] = useState(null);

  const [error, setError] = useState(null);

  useEffect(() => {
    const getLocation = async () => {
      try {
        const res = await fetch(
          `https://geo.ipify.org/api/v2/country?apiKey=${API_KEY}`,
        );

        if (!res.ok) {
          throw new Error(`Server error: ${res.status}`);
        }

        const data = await res.json();

        setGeoData(data);
      } catch (err) {
        console.error("Location error:", err);

        setError("Could not load location. Please try again.");
      }
    };

    getLocation();
  }, []);

  return (
    <div className="location">
      {error && <p style={{ color: "red" }}>{error}</p>}

      {geoData ? (
        <div>
          <p>IP Address: {geoData.ip}</p>
          <p>Country: {geoData.location.country}</p>
          <p>Region: {geoData.location.region}</p>
        </div>
      ) : (
        !error && <p>Loading location...</p>
      )}
    </div>
  );
};

export default Location;
