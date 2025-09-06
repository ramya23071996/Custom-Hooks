import { useState, useEffect } from "react";
export default function useGeolocation() {
  const [location, setLocation] = useState({});
  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      pos => setLocation(pos.coords)
    );
  }, []);
  return location;
}
