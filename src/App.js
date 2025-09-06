import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CounterDemo from "./pages/CounterDemo";
import ToggleDemo from "./pages/ToggleDemo";
import LocalStorageDemo from "./pages/LocalStorageDemo";
import FetchDemo from "./pages/FetchDemo";
import InputDemo from "./pages/InputDemo";
import DebounceDemo from "./pages/DebounceDemo";
import PreviousDemo from "./pages/PreviousDemo";
import HoverDemo from "./pages/HoverDemo";
import TitleDemo from "./pages/TitleDemo";
import TimeoutDemo from "./pages/TimeoutDemo";
import ClipboardDemo from "./pages/ClipboardDemo";
import MediaQueryDemo from "./pages/MediaQueryDemo";
import OnlineStatusDemo from "./pages/OnlineStatusDemo";
import GeolocationDemo from "./pages/GeolocationDemo";
import ThemeDemo from "./pages/ThemeDemo";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/counter" element={<CounterDemo />} />
        <Route path="/toggle" element={<ToggleDemo />} />
        <Route path="/localstorage" element={<LocalStorageDemo />} />
        <Route path="/fetch" element={<FetchDemo />} />
        <Route path="/input" element={<InputDemo />} />
        <Route path="/debounce" element={<DebounceDemo />} />
        <Route path="/previous" element={<PreviousDemo />} />
        <Route path="/hover" element={<HoverDemo />} />
        <Route path="/title" element={<TitleDemo />} />
        <Route path="/timeout" element={<TimeoutDemo />} />
        <Route path="/clipboard" element={<ClipboardDemo />} />
        <Route path="/mediaquery" element={<MediaQueryDemo />} />
        <Route path="/onlinestatus" element={<OnlineStatusDemo />} />
        <Route path="/geolocation" element={<GeolocationDemo />} />
        <Route path="/theme" element={<ThemeDemo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
