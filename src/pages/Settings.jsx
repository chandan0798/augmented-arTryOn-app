import React, { useState } from "react";

const Settings = () => {
  const [lighting, setLighting] = useState(50);
  const [reflection, setReflection] = useState(40);
  const [visualEffects, setVisualEffects] = useState(true);
  const [cameraInput, setCameraInput] = useState("Integrated Webcam");
  const [trackingQuality, setTrackingQuality] = useState(70);
  const [renderQuality, setRenderQuality] = useState(60);
  const [latency, setLatency] = useState(40);

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans">
      {/* Header */}
      <header className="flex justify-between items-center px-12 py-6 bg-white border-b">
        <h1 className="text-2xl font-semibold text-gray-700">Settings</h1>
        <nav className="space-x-6 text-gray-600">
          <a href="/" className="hover:text-blue-500">Home</a>
          <a href="/ar-try-on" className="hover:text-blue-500">AR Try-On</a>
          <a href="/frame-gallery" className="hover:text-blue-500">Gallery</a>
          <a href="/recommendations" className="hover:text-blue-500">Recommendations</a>
          <a href="/settings" className="text-blue-600 font-semibold border-b-2 border-blue-600">
            Settings
          </a>
        </nav>
      </header>

      {/* Main Content */}
      <main className="px-12 py-10">
        <h2 className="text-3xl font-semibold mb-10">Application Settings</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Visual Experience */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2 flex items-center">
              <span className="mr-2">✨</span> Visual Experience
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Adjust lighting, reflections, and visual effects for an immersive try-on.
            </p>

            <div className="mb-4">
              <label className="text-sm font-medium flex items-center justify-between mb-1">
                Lighting Intensity <span>💡</span>
              </label>
              <input
                type="range"
                value={lighting}
                onChange={(e) => setLighting(e.target.value)}
                className="w-full"
              />
            </div>

            <div className="mb-4">
              <label className="text-sm font-medium flex items-center justify-between mb-1">
                Reflection Intensity <span>🔆</span>
              </label>
              <input
                type="range"
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                className="w-full"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Visual Effects</label>
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={visualEffects}
                  onChange={() => setVisualEffects(!visualEffects)}
                />
                <div className={`w-10 h-5 rounded-full p-1 transition ${visualEffects ? "bg-blue-600" : "bg-gray-300"}`}>
                  <div
                    className={`bg-white w-4 h-4 rounded-full transition-transform ${
                      visualEffects ? "translate-x-5" : "translate-x-0"
                    }`}
                  ></div>
                </div>
              </label>
            </div>
          </div>

          {/* Device & Compatibility */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2 flex items-center">
              <span className="mr-2">📷</span> Device & Compatibility
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Configure camera input and optimize AR tracking for your device.
            </p>

            <div className="mb-5">
              <label className="text-sm font-medium block mb-2">Camera Input</label>
              <select
                value={cameraInput}
                onChange={(e) => setCameraInput(e.target.value)}
                className="border rounded-md px-3 py-2 w-full text-sm"
              >
                <option>Integrated Webcam</option>
                <option>External USB Camera</option>
                <option>Mobile Device Camera</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium flex items-center justify-between mb-1">
                AR Tracking Quality <span>🎯</span>
              </label>
              <input
                type="range"
                value={trackingQuality}
                onChange={(e) => setTrackingQuality(e.target.value)}
                className="w-full"
              />
            </div>
          </div>

          {/* Performance Optimization */}
          <div className="bg-white rounded-lg shadow p-6 md:col-span-2">
            <h3 className="text-lg font-semibold mb-2 flex items-center">
              <span className="mr-2">⚙️</span> Performance Optimization
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Fine-tune rendering quality and reduce latency for a smoother experience.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium flex items-center justify-between mb-1">
                  Rendering Quality <span>🎨</span>
                </label>
                <input
                  type="range"
                  value={renderQuality}
                  onChange={(e) => setRenderQuality(e.target.value)}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium flex items-center justify-between mb-1">
                  Latency Reduction <span>⚡</span>
                </label>
                <input
                  type="range"
                  value={latency}
                  onChange={(e) => setLatency(e.target.value)}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 py-8 px-12 text-gray-600 text-sm flex flex-col md:flex-row justify-between items-center border-t">
        <p>© 2025 AR Eyewear Try-On. All rights reserved.</p>

        <div className="flex flex-col md:flex-row md:space-x-10 mt-4 md:mt-0">
          <div>
            <h4 className="font-medium text-gray-700 mb-1">Quick Links</h4>
            <a href="#" className="hover:text-blue-500 mr-4">Privacy Policy</a>
            <a href="#" className="hover:text-blue-500 mr-4">Terms of Service</a>
            <a href="#" className="hover:text-blue-500">Contact Us</a>
          </div>

          <div className="mt-3 md:mt-0">
            <h4 className="font-medium text-gray-700 mb-1">Follow Us</h4>
            <a href="#" className="hover:text-blue-500 mr-3">Facebook</a>
            <a href="#" className="hover:text-blue-500 mr-3">Instagram</a>
            <a href="#" className="hover:text-blue-500">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Settings;
