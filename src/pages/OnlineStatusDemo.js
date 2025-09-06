import React from "react";
import useOnlineStatus from "../hooks/useOnlineStatus";

export default function OnlineStatusDemo() {
  const isOnline = useOnlineStatus();

  return (
    <section>
      <h2>useOnlineStatus Demo</h2>
      <p>Status: {isOnline ? "Online" : "Offline"}</p>
    </section>
  );
}
