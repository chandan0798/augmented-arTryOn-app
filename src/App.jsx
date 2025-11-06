import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ARTryOn from "./pages/ARTryOn";
import FrameGallery from "./pages/FrameGallery";
import Recommendations from "./pages/Recommendations";
import Settings from "./pages/Settings";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/ar-try-on" element={<ARTryOn />} />
      <Route path="/frame-gallery" element={<FrameGallery />} />
      <Route path="/recommendations" element={<Recommendations />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

export default App;
