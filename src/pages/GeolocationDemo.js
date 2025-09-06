import React from "react";
import useGeolocation from "../hooks/useGeolocation";

export default function GeolocationDemo() {
  const { latitude, longitude } = useGeolocation();

  return (
    <section>
      <h2>useGeolocation Demo</h2>
      <p>Latitude: {latitude || "Unknown"}</p>
      <p>Longitude: {longitude || "Unknown"}</p>
    </section>
  );
}
